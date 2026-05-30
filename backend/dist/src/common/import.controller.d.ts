import { ImportService } from './import.service';
export declare class ImportController {
    private readonly importService;
    constructor(importService: ImportService);
    uploadCsv(file: any): Promise<any>;
}
