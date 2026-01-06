import { Socket } from 'socket.io';

import ControlException from '../../utils/controlException';

import { DocumentService } from '../../services/document';

const env = process.env.JMD_NODE_ENV || 'development';
const config = require('../../config/config')[env];

const sequelize = require('../../models').sequelize;

import AuthorizedMiddleware from '../../server/middlewares/authorized.middleware';

export class DocumentController {
    private documentService = new DocumentService();

    private AuthorizedMiddleware = new AuthorizedMiddleware();

    private permissionType: string;
    private mode: string;    

    constructor(){ 
        this.permissionType = config.permission_files_manager;
        this.mode = 'reading';               
    }

    /**
     * Consultar todos los documentos
     */        
    public async getDocuments(req: any, socket: Socket ) {
        try {
            this.mode = 'reading';

            const data = await this.documentService.getDocuments();
            
            socket.emit("document/getDocuments", { data, message: 'Los documentos se han consultado correctamente' });
        } catch(error) {
            if (error instanceof ControlException) {
                socket.emit("error_message", { message: error.message, code: error.code });
            } else {
                socket.emit("error_message", { message: "Error no controlado" });
            }
        }
    } 
    
    /**
     * Editar un documento
     */        
    public async editDocument(req: any, socket: Socket) {
        const document = req.document;

        // Iniciar transacción
        let t = await sequelize.transaction(); 

        try {
            this.mode = 'writing';

            const tokenDecoded = this.AuthorizedMiddleware.checkToken(req.token, socket);
            await this.AuthorizedMiddleware.isAllowed(tokenDecoded, this.permissionType, this.mode, socket);

            const docmentPrev = await this.documentService.getDocument(document.id);

            const data     = await this.documentService.editDocument(document, t);
    
            t.commit();
    
            socket.emit("document/editDocument", { data, docmentPrev, message: 'El documento se ha editado correctamente' });
            socket.broadcast.emit('document/editDocument', { data });

            if (!data.active) {
                socket.broadcast.emit('document/disabledDocument', { data, message: 'El documento ha sido deshabilitado' });
            }
        } catch(error) {
            t.rollback();

            if (error instanceof ControlException) {
                socket.emit("error_message", { message: error.message, code: error.code });
            } else {
                socket.emit("error_message", { message: "Error no controlado" });
            }
        }
    }    

}
