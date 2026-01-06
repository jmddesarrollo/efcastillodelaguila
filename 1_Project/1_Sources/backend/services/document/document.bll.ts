import ControlException from '../../utils/controlException';

import DocumentDAL from './document.dal';

export default class DocumentService {
    private documentDAL = new DocumentDAL();

    constructor() { }

    /**
     * Consulta de todos los documentos
     */
    public async getDocuments() {
        const documents = await this.documentDAL.getDocuments();

        return documents;
    }

    /**
     * Consulta de un documento
     */
    public async getDocument(id: number) {
        const document = await this.documentDAL.getDocument(id);

        return document;
    }

    /**
     * Alta de un documento
     */
    public async addDocument(document: any, t: any) {
        const documentDb = await this.documentDAL.addDocument(document, t);

        return documentDb;
    }

    /**
     * Edición de un documento
     */
    public async editDocument(document: any, t: any) {
        const documentDB = await this.getDocument(document.id);

        if (!documentDB) throw new ControlException('El documento no ha sido encontrado', 412);

        documentDB.title = document.title;
        documentDB.description = document.description;
        documentDB.typedoc = document.typedoc;
        documentDB.course = document.course;
        documentDB.period = document.period;
        documentDB.classdoc = document.classdoc;
        documentDB.active = document.active;

        const documentSave = await this.documentDAL.editDocument(documentDB, t);

        return documentSave;
    }

}
