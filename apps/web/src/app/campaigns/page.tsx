'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '../../components/Sidebar';
import { Header } from '../../components/Header';
import { fetchApi } from '../../lib/api';
import { Megaphone, Plus, Mail, Eye, MousePointer, UserCheck } from 'lucide-react';

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<any[]>([]);

  useEffect(() => {
    fetchApi('/campaigns')
      .then((res: any) => setCampaigns(res.data || []))
      .catch((err) => console.log('Campaign fetch fallback', err));
  }, []);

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
            <button className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700">
              <Plus className="h-4 w-4" /> Create Campaign
            </button>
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
                    <div className="flex justify-center text-slate-400 mb-1"><Mail className="h-4 w-4" /></div>
                    <p className="text-sm font-extrabold text-slate-800">{c.emailsSent.toLocaleString()}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Sent</p>
                  </div>
                  <div>
                    <div className="flex justify-center text-purple-500 mb-1"><Eye className="h-4 w-4" /></div>
                    <p className="text-sm font-extrabold text-purple-600">{c.emailsOpened.toLocaleString()}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Opened</p>
                  </div>
                  <div>
                    <div className="flex justify-center text-crm-500 mb-1"><MousePointer className="h-4 w-4" /></div>
                    <p className="text-sm font-extrabold text-crm-600">{c.emailsClicked.toLocaleString()}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Clicked</p>
                  </div>
                  <div>
                    <div className="flex justify-center text-emerald-500 mb-1"><UserCheck className="h-4 w-4" /></div>
                    <p className="text-sm font-extrabold text-emerald-600">{c.leadsGenerated}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Leads</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
