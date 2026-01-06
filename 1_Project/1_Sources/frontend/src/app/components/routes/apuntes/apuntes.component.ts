import { Component, OnInit } from '@angular/core';

import { DocumentService } from 'src/app/services/websockets/document.service';
import { FileService } from 'src/app/services/websockets/file.service';
import { MessageService } from 'primeng/api';

import { DocumentModel } from 'src/app/models/document.model';

@Component({
  selector: 'app-apuntes',
  templateUrl: './apuntes.component.html',
  styleUrls: ['./apuntes.component.css']
})
export class ApuntesComponent implements OnInit {
  public documents: DocumentModel[];
  public files: any[];

  private observables = new Array();

  constructor(
    private documentService: DocumentService,
    private fileService: FileService,
    private messageService: MessageService,
  ) {
    this.documents = []
  }

  ngOnInit(): void {
    this._getDocuments();
    this._getDownload();

    this.getDocuments();
  }

  ngOnDestroy() {
    for (const ob of this.observables) {
      if (ob !== undefined && ob !== null) {
        ob.unsubscribe();
      }
    }
  }

  getDocuments(): void {
    this.documentService.getDocuments();
  }

  _getDocuments(): any {
    const ob = this.documentService._getDocuments().subscribe(async (response: any) => {
      const data = await response.data;

      this.documents = data;

      if (this.documents && this.documents.length > 0) {
        this.documents = this.documents.filter(doc => doc.classdoc === "APUNTES");
      }

    });
    this.observables.push(ob);
  }

  downloadDocument(identifier: string, name: string, course: string) {
    this.fileService.downFile(identifier, name, true, course);
  }

  _getDownload(): any {
    const ob = this.fileService._downFile().subscribe(async (response: any) => {
      if (response.message) {
        this.messageService.add({ severity: 'success', summary: 'Alta', detail: response.message, life: 2000 });
      }

      const { file, name } = response;

      if (file && name) {
        // Decodificar Base64 a Blob
        const binary = atob(file);
        const array = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          array[i] = binary.charCodeAt(i);
        }

        const blob = new Blob([array], { type: 'application/octet-stream' }); // Tipo de archivo genérico
        const url = window.URL.createObjectURL(blob);

        // Crear un enlace de descarga
        const a = document.createElement('a');
        a.href = url;
        a.download = name;
        a.click();

        // Limpiar URL
        window.URL.revokeObjectURL(url);
      } else {
        console.error('Archivo no recibido correctamente');
      }

    });
    this.observables.push(ob);
  }

}
