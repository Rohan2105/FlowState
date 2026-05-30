export declare class GithubService {
    private octokit;
    private readonly logger;
    constructor();
    exportToGithub(repoName: string, appSchema: any, githubToken?: string): Promise<{
        success: boolean;
        url: string;
    }>;
}
