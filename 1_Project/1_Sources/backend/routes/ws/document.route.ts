import { Socket } from 'socket.io';

import { DocumentController } from '../../controllers/ws/document.controller';

export const DocumentRoutes = (socket: Socket) => {
    const documentController = new DocumentController();        
    
    socket.on('document/getDocuments', (req: Request) => { documentController.getDocuments(req, socket)});
    socket.on('document/editDocument', (req: Request) => { documentController.editDocument(req, socket)});
}
