
import React from 'react';
import { Activity, ShieldCheck, Zap } from 'lucide-react';

export const DashboardHeader: React.FC = () => {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-6 border-b border-slate-800 mb-8">
      <div>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
          SmartGateway Sentinel
        </h1>
        <p className="text-slate-400 mt-1">Real-time Traffic Monitoring & Intelligent Routing</p>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
          <Activity size={16} />
          <span className="font-medium">Gateway Active</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm">
          <ShieldCheck size={16} />
          <span className="font-medium">WAF Enabled</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm">
          <Zap size={16} />
          <span className="font-medium">Direct Peering</span>
        </div>
      </div>
    </header>
  );
};
