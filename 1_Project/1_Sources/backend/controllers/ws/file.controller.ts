import { Socket } from "socket.io";

import ControlException from "../../utils/controlException";
import { DocumentService } from "../../services/document";
import FileService from "../../services/file";

import AuthorizedMiddleware from "../../server/middlewares/authorized.middleware";

const env = process.env.JMD_NODE_ENV || "development";
const config = require("../../config/config")[env];

const sequelize = require('../../models').sequelize;

export default class FileController {
  private folderFiles: string;
  private extValidate: string[];
  private documentService = new DocumentService();
  private fileService: any;
  private AuthorizedMiddleware: any;

  private permissionType: string;
  private mode: string;

  constructor() {
    this.folderFiles = config.folderFiles;
    this.permissionType = config.permission_files_manager;
    this.mode = "reading";
    this.extValidate = ["pdf", "doc", "docx", "xls", "xlsx", "txt"];

    this.fileService = new FileService(this.folderFiles, this.extValidate);
    this.AuthorizedMiddleware = new AuthorizedMiddleware();
  }

  /**
   * Subida de archivos
   */
  public async uploadFiles(req: any, socket: Socket) {
    const files: any = req.files;    

    // Iniciar transacción
    let t = await sequelize.transaction();

    try {
      this.mode = "writing";

      const tokenDecoded = this.AuthorizedMiddleware.checkToken(req.token, socket);
      await this.AuthorizedMiddleware.isAllowed(tokenDecoded, this.permissionType, this.mode, socket);

      for (const file of files) {
        if (!file) throw new ControlException('No se han encontrado archivo de subida', 500);

        // Dar de alta Documento
        const document = {
          name: file.name,
          active: false
        }

        const documentDB: any = await this.documentService.addDocument(document, t);

        console.log('Subida de archivo');
        console.log(documentDB.id);
        // Subida de archivo
        this.fileService.uploadFile(file, documentDB.id);
      }

      t.commit();

      socket.emit("file/upload", { files, message: "El archivo ha subido correctamente" });
    } catch (error) {
      t.rollback();

      if (error instanceof ControlException) {
        socket.emit("error_message", { message: error.message, code: error.code });
      } else {
        socket.emit("error_message", { message: "Error no controlado" });
      }
    }
  }

  /**
   * Descargar archivos de licencias
   */
  public async downloadFile(req: any, socket: Socket) {
    const identifier: number = req.identifier;
    let name: string = req.name;
    const productName: string = req.productName;

    try {
      let nameComplete = `${name}`;
      let path: string = identifier.toString();

      const file = this.fileService.downloadFile(path, `${name}`);

      const fileBuffer = Buffer.from(file); // Asegurarte de que es un Buffer si no lo es

      this.fileService.writeLog(productName, `Descarga de archivo ${name} con identificador ${identifier})`);

      socket.emit("file/download", { file: fileBuffer.toString('base64'), name: nameComplete, message: "El archivo se ha descargado correctamente" });
    } catch (error) {
      if (error instanceof ControlException) {
        socket.emit("error_message", { message: error.message, code: error.code });
      } else {
        socket.emit("error_message", { message: "Error no controlado" });
      }
    }
  }

  /**
   * Eliminación de archivos
   */
  public async delFiles(req: any, socket: Socket) {
    const identifier: number = req.identifier;

    try {
      this.mode = "writing";

      const tokenDecoded = this.AuthorizedMiddleware.checkToken(req.token, socket);
      await this.AuthorizedMiddleware.isAllowed(tokenDecoded, this.permissionType, this.mode, socket);

      // Elimina todos los archivos y la carpeta
      this.fileService.delFiles(identifier);
      // Eliminar archivo zip y carpeta
      this.fileService.delFiles(`zip/${identifier}`);

      socket.emit("file/delete", { identifier, message: "El archivo ha sido eliminado correctamente" });
    } catch (error) {
      if (error instanceof ControlException) {
        socket.emit("error_message", { message: error.message, code: error.code });
      } else {
        socket.emit("error_message", { message: "Error no controlado" });
      }
    }
  }
}
