import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';

import { DocumentService } from 'src/app/services/websockets/document.service';
import { RoleHasPermission } from 'src/app/models/roleHasPermission.model';
import { MyPermissionShareService } from 'src/app/services/share/my-permission.service';
import { RoleService } from 'src/app/services/websockets/role.service';
import { TitleShareService } from 'src/app/services/share/title.service';
import { WRPermissionShareService } from 'src/app/services/share/wr-permission';
import { WebsocketService } from 'src/app/services/websocket.service';
import { MessageService } from 'primeng/api';

import { DocumentModel } from 'src/app/models/document.model';

import { GLOBAL } from '../../../services/global';

@Component({
  selector: 'app-files-list',
  templateUrl: './files-list.component.html',
  styleUrl: './files-list.component.css'
})
export class FilesListComponent implements OnInit, OnDestroy {
  public title: string;
  private wrPermission: string;

  public documents: DocumentModel[];
  public document: DocumentModel;
  public permissionViewId: number;
  public permissionWriting: boolean;
  public permission: RoleHasPermission;
  public loadingPermission: boolean;
  public periodOptions: any[];
  public courseOptions: any[];
  public classdocOptions: any[];

  public visibleDialog: boolean = false;

  public scrollHeight: string;
  public innerHeight: number;

  private observables = new Array();

  constructor(
    // private confirmationService: ConfirmationService,
    private documentService: DocumentService,
    private myPermissionShareService: MyPermissionShareService,
    private roleService: RoleService,
    private titleShareService: TitleShareService,
    private router: Router,
    private messageService: MessageService,
    private wrPermissionShareService: WRPermissionShareService,
    private websocketService: WebsocketService
  ) {
    this.title = 'Gestión de documentos';
    this.wrPermission = '';

    this.documents =  [];
    this.document = new DocumentModel(0, '', '', '', '', '', '', '', '', true);
    this.periodOptions = [
      { label: 'SD', value: 'SD' },
      { label: '1TRI', value: '1TRI' },
      { label: '2TRI', value: '2TRI' },
      { label: '3TRI', value: '3TRI' },
      { label: 'SEP', value: 'SEP' }
    ];
    this.courseOptions = [
      { label: 'SD', value: 'SD' },
      { label: '1ESO', value: '1ESO' },
      { label: '2ESO', value: '2ESO' },
      { label: '3ESO', value: '3ESO' },
      { label: '4ESO', value: '4ESO' },
      { label: '1BACH', value: '1BACH' }
    ];
    this.classdocOptions = [
      { label: 'SD', value: 'SD' },
      { label: 'APUNTES', value: 'APUNTES' },
      { label: 'EXENTOS', value: 'EXENTOS' },
      { label: 'PTI', value: 'PTI' },
      { label: 'CCP', value: 'CCP' }
    ];

    this.permissionViewId = GLOBAL.permission_files_manager;
    this.permissionWriting = false;
    this.permission = null;
    this.loadingPermission = false;

    this.visibleDialog = false;

    this.onResize();
  }

  ngOnInit(): void {
    this.changeTitle();

    if (this.websocketService.sessionOn) {
      this._changeMyPermissions();
    }

    this._getListDocuments();
    this.getListDocuments();

    this._editDocument();
  }

  ngOnDestroy() {
    for (const ob of this.observables) {
      if (ob !== undefined && ob !== null) {
        ob.unsubscribe();
      }
    }
  }

  changeTitle(): void {
    this.titleShareService.changeTitle(this.title);
  }

  changeWRPermission(): void {
    this.wrPermissionShareService.changeWRPermission(this.wrPermission);
  }

  // Consultar todo el listado de documentos
  getListDocuments(): void {
    this.documentService.getDocuments();
  }

  saveDocument(): void {
    this.documentService.editDocument(this.document);
  }

  showDialog(document: DocumentModel): void {
    this.document = {...document};
    this.visibleDialog = true;
}

  /**
 * Observables
 */
  _getListDocuments(): any {
    const ob = this.documentService._getDocuments().subscribe(async (response: any) => {
      const data = await response.data;

      this.documents = data;
    });
    this.observables.push(ob);
  }

  _editDocument(): any {
    const ob = this.documentService._editDocument().subscribe(async (response: any) => {
      if (response.message) {
        this.messageService.add({ severity: 'success', summary: 'Alta', detail: response.message, life: 2000 });
      }

      const documentResponse = response.data;

      const idx = this.documents.findIndex(doc => doc.id === documentResponse.id);
      
      if (idx >= 0) {

        this.documents[idx] = documentResponse;

        this.documents = [...this.documents];
      } 

      this.visibleDialog = false;
    });
    this.observables.push(ob);
  }

  _changeMyPermissions(): void {
    const ob = this.myPermissionShareService.currentMyPermissions.subscribe((myPermissions: RoleHasPermission[]) => {
      this.permission = myPermissions.find(mp => mp.permissions_id === this.permissionViewId);

      this.permissionWriting = false;

      // Se da un tiempo de 2s por si se producen cambios rápidos antes de echar al usuario,
      // además el permiso al inicio de la vista llega 'undefined' y echa al usuario, aunque al regresar datos del backend tenga realmente permisos
      if (!this.loadingPermission) {
        this.loadingPermission = true;
        setTimeout(() => {
          if (!this.permission) {
            this.messageService.add({ severity: 'warn', summary: 'Permiso', detail: 'El usuario no tiene permisos para acceder a "' + this.title + '"', life: 4000 });
            this.router.navigate(['/my-profile']);
            return false;
          }

          this.loadingPermission = false;
        }, 2000);
      }


      if (this.permission) {
        if (this.permission.writing) {
          this.permissionWriting = true;
          this.wrPermission = 'W';
          this.changeWRPermission();
        } else {
          if (this.permission.reading) {
            this.wrPermission = 'R';
            this.changeWRPermission();
          }
        }
      }
    });

    this.observables.push(ob);
  }

  onResize() {
    this.scrollHeight = '73vh';

    this.innerHeight = window.innerHeight;

    if (this.innerHeight < 768) { this.scrollHeight = '60vh'; }
  }
}
