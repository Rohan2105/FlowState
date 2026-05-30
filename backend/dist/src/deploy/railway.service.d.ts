export declare class RailwayService {
    private readonly logger;
    deploy(projectId: string): Promise<{
        success: boolean;
        url: string;
    }>;
}
