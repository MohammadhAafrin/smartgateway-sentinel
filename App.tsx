
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  BarChart3, 
  Shield, 
  Server, 
  Clock, 
  Play, 
  Square,
  Network
} from 'lucide-react';
import { TrafficLog, RouteRule, HttpStatus } from './types';
import { GatewayEngine } from './services/GatewayEngine';
import { DashboardHeader } from './components/DashboardHeader';
import { MetricsCard } from './components/MetricsCard';
import { TrafficCharts } from './components/TrafficCharts';
import { LogTable } from './components/LogTable';
import { RoutingRules } from './components/RoutingRules';
import { SmartAdvisor } from './components/SmartAdvisor';

const INITIAL_RULES: RouteRule[] = [
  { id: '1', pathPrefix: '/api/users', targetService: 'UserService_V2', rateLimit: 60, description: 'User management endpoints', enabled: true },
  { id: '2', pathPrefix: '/api/orders', targetService: 'OrderSystem_PROD', rateLimit: 30, description: 'Transactional endpoints', enabled: true },
  { id: '3', pathPrefix: '/api/catalog', targetService: 'ProductCatalog', rateLimit: 120, description: 'Public product data', enabled: true },
  { id: '4', pathPrefix: '/api/admin', targetService: 'AdminConsole', rateLimit: 10, description: 'Sensitive administrative routes', enabled: true },
];

const App: React.FC = () => {
  const [logs, setLogs] = useState<TrafficLog[]>([]);
  const [rules, setRules] = useState<RouteRule[]>(INITIAL_RULES);
  const [isSimulating, setIsSimulating] = useState(false);
  const gatewayRef = useRef<GatewayEngine>(new GatewayEngine(INITIAL_RULES));
  const simulationIntervalRef = useRef<number | null>(null);

  // Sync gateway engine with rules state
  useEffect(() => {
    gatewayRef.current.updateRules(rules);
  }, [rules]);

  const toggleSimulation = () => {
    if (isSimulating) {
      if (simulationIntervalRef.current) window.clearInterval(simulationIntervalRef.current);
      setIsSimulating(false);
    } else {
      setIsSimulating(true);
      simulationIntervalRef.current = window.setInterval(async () => {
        const paths = ['/api/users', '/api/users/profile', '/api/orders', '/api/orders/checkout', '/api/catalog', '/api/admin', '/api/invalid'];
        const randomPath = paths[Math.floor(Math.random() * paths.length)];
        const apiKeys = ['key_prod_8231', 'key_prod_8231', 'key_test_0000', 'key_invalid']; // key_prod is reused to trigger rate limits
        const randomKey = apiKeys[Math.floor(Math.random() * apiKeys.length)];
        
        const log = await gatewayRef.current.processRequest(randomPath, randomKey);
        setLogs(prev => [...prev.slice(-199), log]); // Keep last 200 logs
      }, 800);
    }
  };

  const handleToggleRule = (id: string) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  };

  // Metrics calculation
  const stats = React.useMemo(() => {
    if (logs.length === 0) return { total: 0, success: 0, latency: 0, rateLimited: 0 };
    const successCount = logs.filter(l => l.status < 400).length;
    const rateLimitedCount = logs.filter(l => l.status === HttpStatus.TOO_MANY_REQUESTS).length;
    const totalLatency = logs.reduce((acc, l) => acc + l.latency, 0);
    return {
      total: logs.length,
      success: Math.round((successCount / logs.length) * 100),
      latency: Math.round(totalLatency / logs.length),
      rateLimited: rateLimitedCount
    };
  }, [logs]);

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto">
      <DashboardHeader />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricsCard 
          label="Total Requests" 
          value={stats.total} 
          trend="up"
          icon={<Network size={20} />} 
        />
        <MetricsCard 
          label="Success Rate" 
          value={`${stats.success}%`} 
          subValue="2xx/3xx"
          trend="neutral"
          icon={<Shield size={20} />} 
        />
        <MetricsCard 
          label="Avg Latency" 
          value={`${stats.latency}ms`} 
          trend="down"
          icon={<Clock size={20} />} 
        />
        <MetricsCard 
          label="Rate Limited" 
          value={stats.rateLimited} 
          subValue="429 status"
          trend="up"
          icon={<BarChart3 size={20} />} 
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
          <div className="flex items-center justify-between bg-slate-900/50 p-4 border border-slate-800 rounded-xl">
            <div className="flex items-center gap-4">
              <div className={`w-3 h-3 rounded-full ${isSimulating ? 'bg-emerald-500 animate-pulse' : 'bg-slate-600'}`}></div>
              <span className="font-semibold">{isSimulating ? 'Live Traffic Simulation Running' : 'Simulator Standby'}</span>
            </div>
            <button 
              onClick={toggleSimulation}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg font-bold transition-all shadow-lg ${
                isSimulating 
                ? 'bg-rose-600 hover:bg-rose-500 shadow-rose-500/20' 
                : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/20'
              } text-white`}
            >
              {isSimulating ? <Square size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
              {isSimulating ? 'Stop Simulation' : 'Start Simulation'}
            </button>
          </div>

          <TrafficCharts logs={logs} />
          
          <LogTable logs={logs} />
        </div>

        <div className="space-y-8">
          <SmartAdvisor logs={logs} rules={rules} />
          <RoutingRules rules={rules} onToggle={handleToggleRule} />
          
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Server size={18} className="text-blue-400" />
              Infrastructure
            </h3>
            <div className="space-y-3">
              {[
                { name: 'US-EAST-1 (Active)', load: '24%' },
                { name: 'EU-WEST-1 (Standby)', load: '2%' },
                { name: 'AP-SOUTH-1 (Active)', load: '41%' }
              ].map(node => (
                <div key={node.name} className="flex justify-between items-center text-sm p-3 bg-slate-800/40 rounded-lg">
                  <span className="text-slate-300">{node.name}</span>
                  <span className="text-blue-400 font-mono">{node.load}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <footer className="mt-16 py-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>© 2024 SmartGateway Sentinel • Powered by API SENTINEL</p>
      </footer>
    </div>
  );
};

export default App;
