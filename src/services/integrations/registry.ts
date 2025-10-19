import { IntegrationProvider } from '@/types/integration';
import { GitHubIntegration } from './github';
import { GitLabIntegration } from './gitlab';
import { BitbucketIntegration } from './bitbucket';
import { VercelIntegration } from './vercel';

class IntegrationRegistry {
  private providers: Map<string, IntegrationProvider> = new Map();

  constructor() {
    this.register(new GitHubIntegration());
    this.register(new GitLabIntegration());
    this.register(new BitbucketIntegration());
    this.register(new VercelIntegration());
  }

  register(provider: IntegrationProvider): void {
    this.providers.set(provider.id, provider);
  }

  get(id: string): IntegrationProvider | undefined {
    return this.providers.get(id);
  }

  getAll(): IntegrationProvider[] {
    return Array.from(this.providers.values());
  }
}

export const integrationRegistry = new IntegrationRegistry();
