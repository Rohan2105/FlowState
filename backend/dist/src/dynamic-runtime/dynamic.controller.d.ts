import { DynamicService } from './dynamic.service';
export declare class DynamicController {
    private readonly dynamicService;
    constructor(dynamicService: DynamicService);
    findMany(projectId: string, model: string, query: any): Promise<any[]>;
    findOne(projectId: string, model: string, id: string): Promise<any>;
    create(projectId: string, model: string, body: any): Promise<any>;
    update(projectId: string, model: string, id: string, body: any): Promise<any>;
    remove(projectId: string, model: string, id: string): Promise<any>;
}
