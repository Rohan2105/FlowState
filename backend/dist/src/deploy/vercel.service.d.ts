export declare class VercelService {
    private readonly logger;
    deploy(projectId: string): Promise<{
        success: boolean;
        url: string;
    }>;
}
