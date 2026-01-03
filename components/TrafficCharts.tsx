
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrafficLog } from '../types';

interface TrafficChartsProps {
  logs: TrafficLog[];
}

export const TrafficCharts: React.FC<TrafficChartsProps> = ({ logs }) => {
  // Aggregate data for the last 20 minutes (simplified)
  const chartData = React.useMemo(() => {
    const timeSlots: Record<string, { requests: number; latency: number; errors: number }> = {};
    const now = Date.now();
    
    // Create slots for last 10 minutes
    for (let i = 9; i >= 0; i--) {
      const time = new Date(now - i * 60000);
      const label = `${time.getHours()}:${time.getMinutes().toString().padStart(2, '0')}`;
      timeSlots[label] = { requests: 0, latency: 0, errors: 0 };
    }

    logs.forEach(log => {
      const date = new Date(log.timestamp);
      const label = `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
      if (timeSlots[label]) {
        timeSlots[label].requests++;
        timeSlots[label].latency += log.latency;
        if (log.status >= 400) timeSlots[label].errors++;
      }
    });

    return Object.entries(timeSlots).map(([name, data]) => ({
      name,
      requests: data.requests,
      errors: data.errors,
      avgLatency: data.requests > 0 ? Math.round(data.latency / data.requests) : 0
    }));
  }, [logs]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
        <h3 className="text-lg font-semibold mb-6">Request Throughput</h3>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorReq" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                itemStyle={{ fontSize: '12px' }}
              />
              <Area type="monotone" dataKey="requests" stroke="#3b82f6" fillOpacity={1} fill="url(#colorReq)" strokeWidth={2} />
              <Area type="monotone" dataKey="errors" stroke="#ef4444" fillOpacity={0.1} fill="#ef4444" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
        <h3 className="text-lg font-semibold mb-6">Response Latency (ms)</h3>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                itemStyle={{ fontSize: '12px' }}
              />
              <Line type="monotone" dataKey="avgLatency" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4, fill: '#8b5cf6' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
