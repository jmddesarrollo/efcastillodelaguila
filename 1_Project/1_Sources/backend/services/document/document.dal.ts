import ControlException from '../../utils/controlException';

const db = require("../../models");

const Documents = db.documents;

const { Op } = require("sequelize");

export default class DocumentDAL {

    constructor() { }

    /**
     * Consulta de todos los documentos
     */
    public getDocuments() {
        const documents = Documents.findAll({ raw: true, order: [['id', 'ASC']] })
            .catch((error: any) => { console.log(error); throw new ControlException('Ha ocurrido un error al buscar los documentos', 500); });

        return documents;
    }

    /**
     * Consulta de un documento
     */    
    public getDocument(id: number) {
        const document = Documents.findOne({where: {id} })
                        .catch(() => { throw new ControlException('Ha ocurrido un error al buscar el documento', 500); });
        return document;
    }    

    /**
     * Alta de un documento
     */
    public addDocument(document: any, t: any) {
        try {
            const documentDb = Documents.create(document, { transaction: t });
            return documentDb;
        } catch (err: any) {
            if (err && err.errors[0]) {
                if (err.errors[0].message) {
                    throw new ControlException(err.errors[0].message, 500);
                }
            }
            throw new ControlException('Ha ocurrido un error al crear el documento: ' + document.name, 500);
        }
    }

    /**
     * Editar un documento
     */
    public editDocument(document: any, t: any) {
        try {
            const documentDb = document.save({ transaction: t });
            return documentDb;
        } catch (err: any) {
            if (err && err.errors[0]) {
                if (err.errors[0].message) {
                    throw new ControlException(err.errors[0].message, 500);
                }
            }
            throw new ControlException('Ha ocurrido un error al editar el documento: ' + document.name, 500);
        }
    }   
}