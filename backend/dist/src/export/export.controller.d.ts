import { GithubService } from './github.service';
export declare class ExportController {
    private readonly githubService;
    constructor(githubService: GithubService);
    exportToGithub(repoName: string, schema: any, githubToken?: string): Promise<{
        success: boolean;
        url: string;
    } | {
        error: string;
    }>;
}
