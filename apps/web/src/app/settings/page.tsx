'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '../../components/Sidebar';
import { Header } from '../../components/Header';
import { fetchApi } from '../../lib/api';
import { ShieldCheck, History, Sliders } from 'lucide-react';

export default function SettingsPage() {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    fetchApi('/audit/logs')
      .then((res: any) => setLogs(res.data || []))
      .catch((err) => console.log('Audit fetch fallback', err));
  }, []);

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-y-auto">
        <Header title="Audit Logs & System Settings" />

        <main className="p-8 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-800 flex items-center gap-2 mb-4">
              <History className="h-5 w-5 text-slate-600" /> System Audit Activity Trail
            </h2>

            <div className="divide-y divide-slate-100">
              {logs.length > 0 ? (
                logs.map((log) => (
                  <div key={log.id} className="py-3 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-900">{log.action}</span>
                      <span className="text-xs text-slate-500 ml-2">on {log.entityName}</span>
                      <p className="text-[11px] text-slate-400">By {log.performedBy ? `${log.performedBy.firstName} ${log.performedBy.lastName}` : 'System User'}</p>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400">{new Date(log.createdAt).toLocaleString()}</span>
                  </div>
                ))
              ) : (
                <div className="py-4 text-center text-xs text-slate-400 font-medium">
                  No audit log entries recorded.
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
