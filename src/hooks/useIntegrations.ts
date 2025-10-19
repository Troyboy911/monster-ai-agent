import { useState, useEffect, useCallback } from 'react';
import { IntegrationStatus } from '@/types/integration';
import { integrationRegistry } from '@/services/integrations/registry';
import { toast } from '@/hooks/use-toast';

export function useIntegrations() {
  const [statuses, setStatuses] = useState<Record<string, IntegrationStatus>>({});
  const [isLoading, setIsLoading] = useState(true);

  const loadStatuses = useCallback(async () => {
    const providers = integrationRegistry.getAll();
    const statusPromises = providers.map(async (provider) => {
      const status = await provider.status();
      return [provider.id, status] as const;
    });
    
    const results = await Promise.all(statusPromises);
    const statusMap = Object.fromEntries(results);
    setStatuses(statusMap);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadStatuses();
  }, [loadStatuses]);

  const connect = useCallback(async (providerId: string) => {
    const provider = integrationRegistry.get(providerId);
    if (!provider) return;

    try {
      await provider.connect();
      await loadStatuses();
      
      toast({
        title: 'Connected',
        description: `Successfully connected to ${provider.name}.`,
      });
    } catch (error) {
      toast({
        title: 'Connection failed',
        description: error instanceof Error ? error.message : 'Failed to connect',
        variant: 'destructive',
      });
    }
  }, [loadStatuses]);

  const disconnect = useCallback(async (providerId: string) => {
    const provider = integrationRegistry.get(providerId);
    if (!provider) return;

    try {
      await provider.disconnect();
      await loadStatuses();
      
      toast({
        title: 'Disconnected',
        description: `Disconnected from ${provider.name}.`,
      });
    } catch (error) {
      toast({
        title: 'Disconnection failed',
        description: error instanceof Error ? error.message : 'Failed to disconnect',
        variant: 'destructive',
      });
    }
  }, [loadStatuses]);

  const getProvider = useCallback((providerId: string) => {
    return integrationRegistry.get(providerId);
  }, []);

  return {
    statuses,
    isLoading,
    connect,
    disconnect,
    getProvider,
    refresh: loadStatuses,
  };
}
