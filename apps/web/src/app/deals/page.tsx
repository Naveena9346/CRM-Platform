'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '../../components/Sidebar';
import { Header } from '../../components/Header';
import { fetchApi } from '../../lib/api';
import { Kanban, Plus, DollarSign, Calendar, User } from 'lucide-react';

export default function DealsPage() {
  const [kanban, setKanban] = useState<any[]>([]);

  useEffect(() => {
    fetchApi('/deals/kanban')
      .then((res: any) => setKanban(res.data || []))
      .catch((err) => console.log('Kanban fetch fallback', err));
  }, []);

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-y-auto">
        <Header title="Sales Pipeline & Kanban Deal Board" />

        <main className="p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <Kanban className="h-5 w-5 text-crm-600" /> Active Deals Pipeline
            </h2>
            <button className="flex items-center gap-2 rounded-lg bg-crm-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-crm-700">
              <Plus className="h-4 w-4" /> Create Deal
            </button>
          </div>

          {/* Kanban Stage Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 overflow-x-auto pb-4">
            {kanban.map((stage) => (
              <div key={stage.stageId} className="flex flex-col rounded-xl border border-slate-200 bg-slate-100 p-3 min-w-[220px]">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">{stage.stageName}</h3>
                    <p className="text-[10px] font-bold text-slate-500">${stage.totalAmount ? stage.totalAmount.toLocaleString() : '0'}</p>
                  </div>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-slate-700 shadow-xs">
                    {stage.dealsCount}
                  </span>
                </div>

                <div className="space-y-3 flex-1 overflow-y-auto max-h-[calc(100vh-280px)]">
                  {stage.deals && stage.deals.length > 0 ? (
                    stage.deals.map((deal: any) => (
                      <div key={deal.id} className="rounded-lg border border-slate-200 bg-white p-3 shadow-xs hover:shadow-sm transition cursor-pointer">
                        <p className="text-xs font-bold text-slate-900 leading-tight mb-1">{deal.title}</p>
                        <p className="text-[11px] font-semibold text-slate-500">{deal.customer?.name || 'Account'}</p>
                        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2">
                          <span className="text-xs font-extrabold text-crm-700">${deal.amount ? deal.amount.toLocaleString() : '0'}</span>
                          <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">{deal.probability}%</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="rounded-lg border border-dashed border-slate-300 p-4 text-center text-[11px] text-slate-400 font-medium">
                      No deals
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
