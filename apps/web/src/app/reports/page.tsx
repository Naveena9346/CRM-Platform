'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '../../components/Sidebar';
import { Header } from '../../components/Header';
import { fetchApi } from '../../lib/api';
import { BarChart3, TrendingUp, Download } from 'lucide-react';

export default function ReportsPage() {
  const [forecast, setForecast] = useState<any[]>([]);

  useEffect(() => {
    fetchApi('/analytics/forecast')
      .then((res: any) => setForecast(res.data || []))
      .catch((err) => console.log('Forecast fetch fallback', err));
  }, []);

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-y-auto">
        <Header title="Reports, Analytics & Weighted Sales Forecasting" />

        <main className="p-8 space-y-6">
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-crm-600" /> Executive Sales Forecast Metrics
            </h2>
            <button className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50">
              <Download className="h-4 w-4" /> Export CSV Report
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-800 mb-4">Pipeline Stage Breakdown</h3>
            <div className="space-y-4">
              {forecast.length > 0 ? (
                forecast.map((stageItem) => (
                  <div key={stageItem.stage} className="border-b border-slate-100 pb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-slate-700">{stageItem.stage}</span>
                      <span className="text-xs font-extrabold text-slate-900">${stageItem._sum?.amount ? stageItem._sum.amount.toLocaleString() : '0'} ({stageItem._count?.id} deals)</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-crm-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-xs text-slate-400 font-medium">
                  Loading stage analytics forecast...
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
