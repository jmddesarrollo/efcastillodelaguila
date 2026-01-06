import { Injectable } from '@angular/core';
import { WebsocketService } from '../websocket.service';
import { Observable } from 'rxjs';

import { DocumentModel } from '../../models/document.model';

@Injectable()
export class DocumentService {
    constructor(private wsService: WebsocketService) {
    }

    getDocuments(): void {      
      this.wsService.emit('document/getDocuments', {});
    }
    _getDocuments(): Observable<DocumentModel[]> {
        return this.wsService.listen('document/getDocuments');
    }  
    
    editDocument(document: DocumentModel): void {
      this.wsService.emit('document/editDocument', { document });
    }
    _editDocument(): Observable<DocumentModel> {
        return this.wsService.listen('document/editDocument');
    }
}
