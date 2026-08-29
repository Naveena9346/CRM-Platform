'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '../../components/Sidebar';
import { Header } from '../../components/Header';
import { fetchApi } from '../../lib/api';
import { Search, Plus, Filter, UserPlus, ArrowRightLeft, Star } from 'lucide-react';

export default function LeadsPage() {
  const [leads, setLeads] = useState<any[]>([]);

  useEffect(() => {
    fetchApi('/leads')
      .then((res: any) => setLeads(res.data.data || []))
      .catch((err) => console.log('Lead fetch fallback', err));
  }, []);

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-y-auto">
        <Header title="Lead Lifecycle & Conversion Matrix" />

        <main className="p-8 space-y-6">
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-4">
              <input
                type="text"
                placeholder="Search leads..."
                className="w-72 rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-crm-500"
              />
              <button className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600">
                <Filter className="h-4 w-4" /> Filter Status
              </button>
            </div>
            <button className="flex items-center gap-2 rounded-lg bg-crm-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-crm-700">
              <Plus className="h-4 w-4" /> Create Lead
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Lead Title & Contact</th>
                  <th className="px-6 py-4">Company</th>
                  <th className="px-6 py-4">Lead Source</th>
                  <th className="px-6 py-4">Score</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Convert Workflow</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {leads.length > 0 ? (
                  leads.map((l) => (
                    <tr key={l.id} className="hover:bg-slate-50 transition">
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-900">{l.title}</p>
                        <p className="text-xs text-slate-400">{l.firstName} {l.lastName} • {l.email}</p>
                      </td>
                      <td className="px-6 py-4 font-semibold">{l.companyName || 'N/A'}</td>
                      <td className="px-6 py-4"><span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">{l.source}</span></td>
                      <td className="px-6 py-4 font-bold text-amber-600 flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {l.score}/100
                      </td>
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-purple-50 px-2.5 py-1 text-xs font-bold text-purple-700">
                          {l.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {l.status !== 'CONVERTED' ? (
                          <button className="flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-800 ml-auto">
                            <ArrowRightLeft className="h-3.5 w-3.5" /> Convert to Customer
                          </button>
                        ) : (
                          <span className="text-xs font-bold text-slate-400">Converted</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-slate-400">
                      No active leads available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
