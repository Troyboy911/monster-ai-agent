import { BaseIntegrationProvider } from './base';
import { IntegrationStatus } from '@/types/integration';

export class BitbucketIntegration extends BaseIntegrationProvider {
  id = 'bitbucket';
  name = 'Bitbucket';
  icon = 'bitbucket';

  async connect(): Promise<void> {
    throw new Error('Bitbucket integration coming soon');
  }

  async disconnect(): Promise<void> {
    // No-op for stub
  }

  async status(): Promise<IntegrationStatus> {
    return { connected: false };
  }
}
