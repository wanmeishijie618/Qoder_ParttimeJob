export interface CallbackConfig {
  id: string;
  platformId: string;
  platformName?: string;
  name: string;
  callbackUrl: string;
  method: 'POST' | 'GET';
  headers?: Record<string, string>;
  dataMapping: {
    fieldMap: Record<string, string>;
    template?: string;
  };
  retryConfig: {
    enabled: boolean;
    maxRetries: number;
    retryInterval: number;
  };
  status: 'active' | 'inactive';
  boundJobCount: number;
  stats: {
    totalCalls: number;
    successCalls: number;
    failedCalls: number;
    avgResponseTime: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CallbackLog {
  id: string;
  configId: string;
  configName?: string;
  jobId: string;
  jobTitle?: string;
  platformId: string;
  platformName?: string;
  requestData: string;
  responseData: string;
  status: 'success' | 'failed';
  statusCode?: number;
  errorMessage?: string;
  responseTime: number;
  retryCount: number;
  createdAt: string;
}
