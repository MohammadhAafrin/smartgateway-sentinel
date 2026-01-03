
import React from 'react';
import { RouteRule } from '../types';
import { Settings, Plus, ToggleLeft, ToggleRight } from 'lucide-react';

interface RoutingRulesProps {
  rules: RouteRule[];
  onToggle: (id: string) => void;
}

export const RoutingRules: React.FC<RoutingRulesProps> = ({ rules, onToggle }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      <div className="p-6 border-b border-slate-800 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Settings size={18} className="text-slate-400" />
          <h3 className="text-lg font-semibold">Routing & Rate Limits</h3>
        </div>
        <button className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors">
          <Plus size={16} />
          Add Rule
        </button>
      </div>
      <div className="p-6 space-y-4">
        {rules.map(rule => (
          <div key={rule.id} className="flex items-center justify-between p-4 bg-slate-800/50 border border-slate-800 rounded-lg group hover:border-slate-700 transition-all">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm bg-slate-700 text-blue-300 px-2 py-0.5 rounded">
                  {rule.pathPrefix}
                </span>
                <span className="text-xs font-medium text-slate-500">→</span>
                <span className="text-indigo-400 text-sm font-medium">{rule.targetService}</span>
              </div>
              <p className="text-xs text-slate-500">{rule.description}</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-[10px] uppercase font-bold text-slate-600 tracking-wider">
                  Rate: {rule.rateLimit} req/min
                </span>
              </div>
            </div>
            <button 
              onClick={() => onToggle(rule.id)}
              className={`transition-colors p-2 rounded-lg ${rule.enabled ? 'text-emerald-500 bg-emerald-500/10' : 'text-slate-500 bg-slate-800'}`}
            >
              {rule.enabled ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
