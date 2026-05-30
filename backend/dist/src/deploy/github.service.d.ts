export declare class GithubService {
    private readonly logger;
    exportProject(projectId: string, metadata: any): Promise<{
        success: boolean;
        url: string;
    }>;
}
