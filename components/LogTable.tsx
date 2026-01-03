
import React from 'react';
import { TrafficLog } from '../types';

interface LogTableProps {
  logs: TrafficLog[];
}

export const LogTable: React.FC<LogTableProps> = ({ logs }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-6">
      <div className="p-6 border-b border-slate-800 flex justify-between items-center">
        <h3 className="text-lg font-semibold">Live Request Stream</h3>
        <span className="text-xs text-slate-500 mono uppercase tracking-wider">Updates real-time</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-800/50 text-slate-400 text-xs font-semibold uppercase tracking-wider">
              <th className="px-6 py-3">Timestamp</th>
              <th className="px-6 py-3">Method</th>
              <th className="px-6 py-3">Path</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Latency</th>
              <th className="px-6 py-3">Service</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-sm">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                  No traffic detected yet. Use the Simulator to generate requests.
                </td>
              </tr>
            ) : (
              logs.slice().reverse().map((log) => (
                <tr key={log.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 text-slate-500 mono">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-bold text-blue-400">{log.method}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-300 truncate max-w-[200px]" title={log.path}>
                    {log.path}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      log.status < 300 ? 'bg-emerald-500/10 text-emerald-500' :
                      log.status < 400 ? 'bg-blue-500/10 text-blue-500' :
                      log.status === 429 ? 'bg-amber-500/10 text-amber-500' :
                      'bg-rose-500/10 text-rose-500'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400">
                    {log.latency}ms
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded text-xs">
                      {log.service}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
