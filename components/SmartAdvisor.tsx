
import React from 'react';
import { BrainCircuit, Loader2, Sparkles } from 'lucide-react';
import { getSmartOptimization } from '../services/geminiService';
import { TrafficLog, RouteRule } from '../types';

interface SmartAdvisorProps {
  logs: TrafficLog[];
  rules: RouteRule[];
}

export const SmartAdvisor: React.FC<SmartAdvisorProps> = ({ logs, rules }) => {
  const [insight, setInsight] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const generateInsight = async () => {
    setLoading(true);
    const result = await getSmartOptimization(logs, rules);
    setInsight(result);
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/30 rounded-xl overflow-hidden">
      <div className="p-6 border-b border-indigo-500/20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BrainCircuit className="text-indigo-400" size={20} />
          <h3 className="text-lg font-semibold text-indigo-100">AI Traffic Advisor</h3>
        </div>
        <button 
          onClick={generateInsight}
          disabled={loading || logs.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg text-sm font-bold transition-all shadow-lg shadow-indigo-500/20"
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
          {insight ? 'Refresh Analysis' : 'Analyze Traffic'}
        </button>
      </div>
      <div className="p-6">
        {!insight && !loading ? (
          <div className="text-center py-8">
            <p className="text-indigo-300/60 italic text-sm">
              Run some traffic through the gateway, then ask the AI to analyze patterns and suggest optimizations.
            </p>
          </div>
        ) : loading ? (
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <Loader2 size={32} className="animate-spin text-indigo-400" />
            <p className="text-indigo-200 text-sm animate-pulse">Scanning logs for anomalies...</p>
          </div>
        ) : (
          <div className="prose prose-invert prose-sm max-w-none">
            <div className="bg-slate-950/50 p-4 rounded-lg border border-indigo-500/10 text-slate-300 leading-relaxed overflow-y-auto max-h-[400px]">
              {insight?.split('\n').map((line, i) => (
                <p key={i} className="mb-2">{line}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
