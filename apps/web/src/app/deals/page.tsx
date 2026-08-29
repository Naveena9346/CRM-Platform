'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '../../components/Sidebar';
import { Header } from '../../components/Header';
import { Modal } from '../../components/Modal';
import { fetchApi } from '../../lib/api';
import { exportToCsv } from '../../lib/export';
import { Kanban, Plus, Download, ChevronRight } from 'lucide-react';

export default function DealsPage() {
  const [kanban, setKanban] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    amount: 50000,
    stage: 'PROSPECTING',
    probability: 20,
    expectedCloseDate: '2026-12-31',
    ownerId: '',
  });

  const loadKanban = () => {
    fetchApi('/deals/kanban')
      .then((res: any) => setKanban(res.data || []))
      .catch((err) => console.log('Kanban fetch fallback', err));
  };

  useEffect(() => {
    loadKanban();
  }, []);

  const handleCreateDeal = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetchApi('/deals', {
        method: 'POST',
        body: JSON.stringify(formData),
      });
      setIsModalOpen(false);
      setFormData({
        title: '',
        amount: 50000,
        stage: 'PROSPECTING',
        probability: 20,
        expectedCloseDate: '2026-12-31',
        ownerId: '',
      });
      loadKanban();
    } catch (err: any) {
      alert(err.message || 'Failed to create deal');
    }
  };

  const handleStageChange = async (dealId: string, currentStage: string) => {
    const stages = ['PROSPECTING', 'QUALIFICATION', 'PROPOSAL_SENT', 'NEGOTIATION', 'CLOSED_WON'];
    const currentIndex = stages.indexOf(currentStage);
    const nextStage = stages[(currentIndex + 1) % stages.length];

    try {
      await fetchApi(`/deals/${dealId}/stage`, {
        method: 'PATCH',
        body: JSON.stringify({ stage: nextStage }),
      });
      loadKanban();
    } catch (err: any) {
      alert(err.message || 'Failed to update deal stage');
    }
  };

  const allDeals = kanban.flatMap((s) => s.deals || []);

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
            <div className="flex items-center gap-3">
              <button
                onClick={() => exportToCsv('deals.csv', allDeals)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
              >
                <Download className="h-4 w-4" /> Export CSV
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 rounded-lg bg-crm-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-crm-700 transition"
              >
                <Plus className="h-4 w-4" /> Create Deal
              </button>
            </div>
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
                      <div key={deal.id} className="rounded-lg border border-slate-200 bg-white p-3 shadow-xs hover:shadow-sm transition">
                        <p className="text-xs font-bold text-slate-900 leading-tight mb-1">{deal.title}</p>
                        <p className="text-[11px] font-semibold text-slate-500">{deal.customer?.name || 'Account'}</p>
                        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2">
                          <span className="text-xs font-extrabold text-crm-700">${deal.amount ? deal.amount.toLocaleString() : '0'}</span>
                          <button
                            onClick={() => handleStageChange(deal.id, deal.stage)}
                            className="flex items-center text-[10px] font-bold text-crm-600 bg-crm-50 px-2 py-0.5 rounded border border-crm-200 hover:bg-crm-100 transition"
                          >
                            Advance Stage <ChevronRight className="h-3 w-3" />
                          </button>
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

      {/* Add Deal Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Sales Opportunity">
        <form onSubmit={handleCreateDeal} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Deal Title</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              placeholder="e.g. Acme Global Annual License Renewal"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Amount ($)</label>
              <input
                type="number"
                required
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) || 0 })}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Stage</label>
              <select
                value={formData.stage}
                onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              >
                <option value="PROSPECTING">Prospecting</option>
                <option value="QUALIFICATION">Qualification</option>
                <option value="PROPOSAL_SENT">Proposal Sent</option>
                <option value="NEGOTIATION">Negotiation</option>
                <option value="CLOSED_WON">Closed Won</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-crm-600 py-2.5 text-xs font-bold text-white hover:bg-crm-700 transition"
          >
            Create Deal
          </button>
        </form>
      </Modal>
    </div>
  );
}
