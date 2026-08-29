'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '../../components/Sidebar';
import { Header } from '../../components/Header';
import { fetchApi } from '../../lib/api';
import { Ticket, Plus, ShieldAlert } from 'lucide-react';

export default function TicketsPage() {
  const [tickets, setTickets] = useState<any[]>([]);

  useEffect(() => {
    fetchApi('/tickets')
      .then((res: any) => setTickets(res.data || []))
      .catch((err) => console.log('Ticket fetch fallback', err));
  }, []);

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-y-auto">
        <Header title="Customer Support & SLA Ticket Queue" />

        <main className="p-8 space-y-6">
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Ticket className="h-4 w-4 text-indigo-600" /> Active Support Tickets
            </h2>
            <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700">
              <Plus className="h-4 w-4" /> Create Ticket
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Ticket # & Subject</th>
                  <th className="px-6 py-4">Customer Account</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Priority</th>
                  <th className="px-6 py-4">Assigned Agent</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {tickets.length > 0 ? (
                  tickets.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50 transition">
                      <td className="px-6 py-4">
                        <p className="font-bold text-indigo-600">{t.ticketNumber}</p>
                        <p className="font-semibold text-slate-900">{t.subject}</p>
                      </td>
                      <td className="px-6 py-4 font-semibold">{t.customer ? t.customer.name : 'Account'}</td>
                      <td className="px-6 py-4">{t.category}</td>
                      <td className="px-6 py-4 font-bold text-red-600">{t.priority}</td>
                      <td className="px-6 py-4">{t.assignedAgent ? `${t.assignedAgent.firstName} ${t.assignedAgent.lastName}` : 'Unassigned'}</td>
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-slate-400">
                      No support tickets currently open.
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
