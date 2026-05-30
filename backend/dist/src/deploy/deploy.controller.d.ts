import { VercelService } from './vercel.service';
import { RailwayService } from './railway.service';
import { GithubService } from './github.service';
import { MetadataService } from '../metadata/metadata.service';
export declare class DeployController {
    private readonly vercelService;
    private readonly railwayService;
    private readonly githubService;
    private readonly metadataService;
    constructor(vercelService: VercelService, railwayService: RailwayService, githubService: GithubService, metadataService: MetadataService);
    deployGithub(projectId: string): Promise<{
        success: boolean;
        url: string;
    }>;
    deployVercel(projectId: string): Promise<{
        success: boolean;
        url: string;
    }>;
    deployRailway(projectId: string): Promise<{
        success: boolean;
        url: string;
    }>;
}
