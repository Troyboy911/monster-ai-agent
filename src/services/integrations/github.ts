import { BaseIntegrationProvider } from './base';
import { IntegrationStatus, GitHubRepo, GitHubBranch, GitHubCommitRequest, GitHubPRRequest } from '@/types/integration';

const GITHUB_TOKEN_KEY = 'github_token';
const GITHUB_CONFIG_KEY = 'github_config';

interface GitHubConfig {
  repo?: string;
  branch?: string;
  user?: string;
}

export class GitHubIntegration extends BaseIntegrationProvider {
  id = 'github';
  name = 'GitHub';
  icon = 'github';

  private getToken(): string | null {
    return localStorage.getItem(GITHUB_TOKEN_KEY);
  }

  private setToken(token: string): void {
    localStorage.setItem(GITHUB_TOKEN_KEY, token);
  }

  private getConfig(): GitHubConfig {
    const config = localStorage.getItem(GITHUB_CONFIG_KEY);
    return config ? JSON.parse(config) : {};
  }

  private setConfig(config: GitHubConfig): void {
    localStorage.setItem(GITHUB_CONFIG_KEY, JSON.stringify(config));
  }

  async connect(): Promise<void> {
    // In production, this would initiate OAuth PKCE flow
    // For now, we'll prompt for a personal access token
    const token = prompt(
      'Enter your GitHub Personal Access Token:\n\n' +
      '1. Go to github.com/settings/tokens\n' +
      '2. Generate new token (classic)\n' +
      '3. Select scopes: repo, workflow\n' +
      '4. Copy and paste token here'
    );

    if (!token) throw new Error('No token provided');

    // Validate token by fetching user info
    const response = await fetch('https://api.github.com/user', {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
      },
    });

    if (!response.ok) {
      throw new Error('Invalid GitHub token');
    }

    const user = await response.json();
    this.setToken(token);
    this.setConfig({ user: user.login });
  }

  async disconnect(): Promise<void> {
    localStorage.removeItem(GITHUB_TOKEN_KEY);
    localStorage.removeItem(GITHUB_CONFIG_KEY);
  }

  async status(): Promise<IntegrationStatus> {
    const token = this.getToken();
    if (!token) {
      return { connected: false };
    }

    const config = this.getConfig();
    return {
      connected: true,
      details: config,
    };
  }

  async listRepos(): Promise<GitHubRepo[]> {
    const token = this.getToken();
    if (!token) throw new Error('Not connected to GitHub');

    const response = await fetch('https://api.github.com/user/repos?sort=updated&per_page=100', {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
      },
    });

    if (!response.ok) throw new Error('Failed to fetch repositories');
    return response.json();
  }

  async listBranches(repo: string): Promise<GitHubBranch[]> {
    const token = this.getToken();
    if (!token) throw new Error('Not connected to GitHub');

    const response = await fetch(`https://api.github.com/repos/${repo}/branches`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
      },
    });

    if (!response.ok) throw new Error('Failed to fetch branches');
    return response.json();
  }

  async createBranch(repo: string, branchName: string, fromBranch: string = 'main'): Promise<void> {
    const token = this.getToken();
    if (!token) throw new Error('Not connected to GitHub');

    // Get ref of the base branch
    const refResponse = await fetch(`https://api.github.com/repos/${repo}/git/refs/heads/${fromBranch}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
      },
    });

    if (!refResponse.ok) throw new Error(`Failed to get ${fromBranch} branch`);
    const refData = await refResponse.json();

    // Create new branch
    const createResponse = await fetch(`https://api.github.com/repos/${repo}/git/refs`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ref: `refs/heads/${branchName}`,
        sha: refData.object.sha,
      }),
    });

    if (!createResponse.ok) throw new Error('Failed to create branch');
  }

  async commitFiles(request: GitHubCommitRequest): Promise<void> {
    const token = this.getToken();
    if (!token) throw new Error('Not connected to GitHub');

    // Get the current commit SHA
    const refResponse = await fetch(
      `https://api.github.com/repos/${request.repo}/git/refs/heads/${request.branch}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github.v3+json',
        },
      }
    );

    if (!refResponse.ok) throw new Error('Failed to get branch ref');
    const refData = await refResponse.json();
    const currentCommitSha = refData.object.sha;

    // Get current commit to get tree
    const commitResponse = await fetch(
      `https://api.github.com/repos/${request.repo}/git/commits/${currentCommitSha}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github.v3+json',
        },
      }
    );

    if (!commitResponse.ok) throw new Error('Failed to get commit');
    const commitData = await commitResponse.json();

    // Create blobs for each file
    const blobs = await Promise.all(
      request.files.map(async (file) => {
        const blobResponse = await fetch(`https://api.github.com/repos/${request.repo}/git/blobs`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/vnd.github.v3+json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            content: file.content,
            encoding: 'utf-8',
          }),
        });

        if (!blobResponse.ok) throw new Error(`Failed to create blob for ${file.path}`);
        const blobData = await blobResponse.json();
        return { path: file.path, sha: blobData.sha };
      })
    );

    // Create tree
    const treeResponse = await fetch(`https://api.github.com/repos/${request.repo}/git/trees`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        base_tree: commitData.tree.sha,
        tree: blobs.map((blob) => ({
          path: blob.path,
          mode: '100644',
          type: 'blob',
          sha: blob.sha,
        })),
      }),
    });

    if (!treeResponse.ok) throw new Error('Failed to create tree');
    const treeData = await treeResponse.json();

    // Create commit
    const newCommitResponse = await fetch(`https://api.github.com/repos/${request.repo}/git/commits`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: request.message,
        tree: treeData.sha,
        parents: [currentCommitSha],
      }),
    });

    if (!newCommitResponse.ok) throw new Error('Failed to create commit');
    const newCommitData = await newCommitResponse.json();

    // Update reference
    const updateRefResponse = await fetch(
      `https://api.github.com/repos/${request.repo}/git/refs/heads/${request.branch}`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github.v3+json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sha: newCommitData.sha,
        }),
      }
    );

    if (!updateRefResponse.ok) throw new Error('Failed to update branch');
  }

  async createPR(request: GitHubPRRequest): Promise<{ url: string; number: number }> {
    const token = this.getToken();
    if (!token) throw new Error('Not connected to GitHub');

    const response = await fetch(`https://api.github.com/repos/${request.repo}/pulls`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.v3+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: request.title,
        body: request.body,
        head: request.head,
        base: request.base,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create pull request');
    }

    const data = await response.json();
    return {
      url: data.html_url,
      number: data.number,
    };
  }

  selectRepo(repo: string, branch?: string): void {
    const config = this.getConfig();
    config.repo = repo;
    if (branch) config.branch = branch;
    this.setConfig(config);
  }
}
