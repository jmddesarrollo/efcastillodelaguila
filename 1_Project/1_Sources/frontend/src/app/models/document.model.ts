export class DocumentModel {
    constructor(
        public id: number,
        public title: string,
        public description: string,
        public name: string,
        public typedoc: string,
        public course: string,
        public period: string,
        public classdoc: string,
        public timestamp: string,
        public active: boolean      
    ) {}
}
