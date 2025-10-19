import { IntegrationProvider, IntegrationStatus } from '@/types/integration';

export abstract class BaseIntegrationProvider implements IntegrationProvider {
  abstract id: string;
  abstract name: string;
  abstract icon: string;

  abstract connect(): Promise<void>;
  abstract disconnect(): Promise<void>;
  abstract status(): Promise<IntegrationStatus>;
}
