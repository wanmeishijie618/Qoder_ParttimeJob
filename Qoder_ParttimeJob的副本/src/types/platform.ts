export interface Platform {
  id: string;
  name: string;
  logo: string;
  description: string;
  status: 'active' | 'inactive';
  apiConfig: {
    endpoint: string;
    authType: 'none' | 'apikey' | 'oauth';
    apiKey?: string;
    headers?: Record<string, string>;
  };
  syncConfig: {
    frequency: string;
    fieldMapping: Record<string, string>;
  };
  stats: {
    totalJobs: number;
    activeJobs: number;
    lastSyncTime: string;
    lastSyncStatus: 'success' | 'failed' | 'pending';
  };
  createdAt: string;
  updatedAt: string;
}

export interface SyncHistory {
  id: string;
  platformId: string;
  status: 'success' | 'failed';
  syncedJobs: number;
  failedJobs: number;
  duration: number;
  errorMessage?: string;
  createdAt: string;
}
