import { BaseIntegrationProvider } from './base';
import { IntegrationStatus } from '@/types/integration';

export class VercelIntegration extends BaseIntegrationProvider {
  id = 'vercel';
  name = 'Vercel';
  icon = 'vercel';

  async connect(): Promise<void> {
    throw new Error('Vercel integration coming soon');
  }

  async disconnect(): Promise<void> {
    // No-op for stub
  }

  async status(): Promise<IntegrationStatus> {
    return { connected: false };
  }
}
