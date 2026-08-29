'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '../../components/Sidebar';
import { Header } from '../../components/Header';
import { Modal } from '../../components/Modal';
import { fetchApi } from '../../lib/api';
import { exportToCsv } from '../../lib/export';
import { Megaphone, Plus, Mail, Eye, MousePointer, UserCheck, Download } from 'lucide-react';

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    type: 'EMAIL',
    status: 'ACTIVE',
    budget: 10000,
    targetSegment: 'Executive Decision Makers',
  });

  const loadCampaigns = () => {
    fetchApi('/campaigns')
      .then((res: any) => setCampaigns(res.data || []))
      .catch((err) => console.log('Campaign fetch fallback', err));
  };

  useEffect(() => {
    loadCampaigns();
  }, []);

  const handleCreateCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetchApi('/campaigns', {
        method: 'POST',
        body: JSON.stringify(formData),
      });
      setIsModalOpen(false);
      setFormData({ name: '', subject: '', type: 'EMAIL', status: 'ACTIVE', budget: 10000, targetSegment: 'Executive Decision Makers' });
      loadCampaigns();
    } catch (err: any) {
      alert(err.message || 'Failed to create campaign');
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-y-auto">
        <Header title="Marketing Campaign & Email Tracking Analytics" />

        <main className="p-8 space-y-6">
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Megaphone className="h-4 w-4 text-emerald-600" /> Active Marketing Campaigns
            </h2>
            <div className="flex items-center gap-3">
              <button
                onClick={() => exportToCsv('campaigns.csv', campaigns)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
              >
                <Download className="h-4 w-4" /> Export CSV
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 transition"
              >
                <Plus className="h-4 w-4" /> Create Campaign
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {campaigns.map((c) => (
              <div key={c.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900 text-base">{c.name}</h3>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                    {c.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium mb-6">{c.subject || 'Standard Email Blast'}</p>

                <div className="grid grid-cols-4 gap-4 text-center border-t border-slate-100 pt-4">
                  <div>
                    <div className="flex justify-center text-slate-400 mb-1">
                      <Mail className="h-4 w-4" />
                    </div>
                    <p className="text-sm font-extrabold text-slate-800">{c.emailsSent.toLocaleString()}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Sent</p>
                  </div>
                  <div>
                    <div className="flex justify-center text-purple-500 mb-1">
                      <Eye className="h-4 w-4" />
                    </div>
                    <p className="text-sm font-extrabold text-purple-600">{c.emailsOpened.toLocaleString()}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Opened</p>
                  </div>
                  <div>
                    <div className="flex justify-center text-crm-500 mb-1">
                      <MousePointer className="h-4 w-4" />
                    </div>
                    <p className="text-sm font-extrabold text-crm-600">{c.emailsClicked.toLocaleString()}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Clicked</p>
                  </div>
                  <div>
                    <div className="flex justify-center text-emerald-500 mb-1">
                      <UserCheck className="h-4 w-4" />
                    </div>
                    <p className="text-sm font-extrabold text-emerald-600">{c.leadsGenerated}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Leads</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Add Campaign Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Launch Marketing Campaign">
        <form onSubmit={handleCreateCampaign} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Campaign Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              placeholder="e.g. Q4 Enterprise Lead Gen Drive"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Email Subject</label>
            <input
              type="text"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Budget ($)</label>
              <input
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: parseFloat(e.target.value) || 0 })}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Target Segment</label>
              <input
                type="text"
                value={formData.targetSegment}
                onChange={(e) => setFormData({ ...formData, targetSegment: e.target.value })}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
          >
            Launch Campaign
          </button>
        </form>
      </Modal>
    </div>
  );
}
