
export enum HttpStatus {
  OK = 200,
  CREATED = 201,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  TOO_MANY_REQUESTS = 429,
  INTERNAL_SERVER_ERROR = 500
}

export interface RouteRule {
  id: string;
  pathPrefix: string;
  targetService: string;
  rateLimit: number; // requests per minute
  description: string;
  enabled: boolean;
}

export interface TrafficLog {
  id: string;
  timestamp: number;
  path: string;
  method: string;
  status: number;
  latency: number; // ms
  apiKey: string;
  service: string;
  error?: string;
}

export interface ServiceHealth {
  name: string;
  status: 'healthy' | 'degraded' | 'down';
  avgLatency: number;
  errorRate: number;
}

export interface GatewayStats {
  totalRequests: number;
  successRate: number;
  avgResponseTime: number;
  rateLimitedCount: number;
}
