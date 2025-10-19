export interface IntegrationStatus {
  connected: boolean;
  details?: {
    repo?: string;
    branch?: string;
    user?: string;
    [key: string]: any;
  };
}

export interface IntegrationProvider {
  id: string;
  name: string;
  icon: string;
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  status(): Promise<IntegrationStatus>;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  private: boolean;
  default_branch: string;
}

export interface GitHubBranch {
  name: string;
  commit: {
    sha: string;
    url: string;
  };
}

export interface GitHubCommitRequest {
  repo: string;
  branch: string;
  files: Array<{
    path: string;
    content: string;
  }>;
  message: string;
}

export interface GitHubPRRequest {
  repo: string;
  title: string;
  body: string;
  head: string;
  base: string;
}
