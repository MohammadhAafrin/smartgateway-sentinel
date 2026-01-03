
import { RouteRule, TrafficLog, HttpStatus } from '../types';

export class GatewayEngine {
  private rules: RouteRule[];
  private rateLimitMap: Map<string, number[]> = new Map(); // apiKey:timestamp[]

  constructor(rules: RouteRule[]) {
    this.rules = rules;
  }

  updateRules(rules: RouteRule[]) {
    this.rules = rules;
  }

  /**
   * Simulates a request processing through the gateway
   */
  async processRequest(path: string, apiKey: string, method: string = 'GET'): Promise<TrafficLog> {
    const start = Date.now();
    
    // 1. Route Matching
    const rule = this.rules.find(r => path.startsWith(r.pathPrefix) && r.enabled);
    
    if (!rule) {
      return this.createLog(path, method, HttpStatus.NOT_FOUND, Date.now() - start, apiKey, 'None', 'Route not found');
    }

    // 2. API Key Validation (Mock)
    if (!apiKey || apiKey.length < 8) {
      return this.createLog(path, method, HttpStatus.UNAUTHORIZED, Date.now() - start, apiKey, rule.targetService, 'Invalid API Key');
    }

    // 3. Rate Limiting (Fixed Window)
    const now = Date.now();
    const windowStart = now - 60000; // 1 minute window
    
    let userRequests = this.rateLimitMap.get(apiKey) || [];
    userRequests = userRequests.filter(ts => ts > windowStart);
    
    if (userRequests.length >= rule.rateLimit) {
      this.rateLimitMap.set(apiKey, userRequests);
      return this.createLog(path, method, HttpStatus.TOO_MANY_REQUESTS, Date.now() - start, apiKey, rule.targetService, 'Rate limit exceeded');
    }

    userRequests.push(now);
    this.rateLimitMap.set(apiKey, userRequests);

    // 4. Simulated Backend Latency & Errors
    const simulatedLatency = Math.floor(Math.random() * 200) + 20; // 20ms - 220ms
    await new Promise(resolve => setTimeout(resolve, simulatedLatency));

    // Random failure chance (5%)
    const isError = Math.random() < 0.05;
    const status = isError ? HttpStatus.INTERNAL_SERVER_ERROR : HttpStatus.OK;
    const errorMsg = isError ? 'Backend service error' : undefined;

    return this.createLog(path, method, status, Date.now() - start, apiKey, rule.targetService, errorMsg);
  }

  private createLog(
    path: string, 
    method: string, 
    status: number, 
    latency: number, 
    apiKey: string, 
    service: string,
    error?: string
  ): TrafficLog {
    return {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      path,
      method,
      status,
      latency,
      apiKey,
      service,
      error
    };
  }
}
