import { BaseIntegrationProvider } from './base';
import { IntegrationStatus } from '@/types/integration';

export class GitLabIntegration extends BaseIntegrationProvider {
  id = 'gitlab';
  name = 'GitLab';
  icon = 'gitlab';

  async connect(): Promise<void> {
    throw new Error('GitLab integration coming soon');
  }

  async disconnect(): Promise<void> {
    // No-op for stub
  }

  async status(): Promise<IntegrationStatus> {
    return { connected: false };
  }
}
