
import React from 'react';

interface MetricsCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
}

export const MetricsCard: React.FC<MetricsCardProps> = ({ label, value, subValue, trend, icon }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl hover:border-slate-700 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-slate-800 rounded-lg text-blue-400">
          {icon}
        </div>
        {trend && (
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
            trend === 'up' ? 'bg-emerald-500/10 text-emerald-500' : 
            trend === 'down' ? 'bg-rose-500/10 text-rose-500' : 'bg-slate-800 text-slate-400'
          }`}>
            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '•'} 12%
          </span>
        )}
      </div>
      <div className="space-y-1">
        <h3 className="text-slate-400 text-sm font-medium">{label}</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold">{value}</span>
          {subValue && <span className="text-slate-500 text-sm">{subValue}</span>}
        </div>
      </div>
    </div>
  );
};
