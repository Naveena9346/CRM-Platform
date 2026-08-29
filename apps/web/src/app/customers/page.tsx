'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '../../components/Sidebar';
import { Header } from '../../components/Header';
import { fetchApi } from '../../lib/api';
import { Search, Plus, Filter, Building2, User, Phone, Mail } from 'lucide-react';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchApi('/customers')
      .then((res: any) => setCustomers(res.data.data || []))
      .catch((err) => console.log('Fetch error fallback', err));
  }, []);

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    (c.industry && c.industry.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-y-auto">
        <Header title="Customer & Contact Management" />

        <main className="p-8 space-y-6">
          {/* Controls Bar */}
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="relative w-72">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search customers or industry..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-4 text-xs font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-crm-500"
                />
              </div>
              <button className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">
                <Filter className="h-4 w-4" /> Filter
              </button>
            </div>

            <button className="flex items-center gap-2 rounded-lg bg-crm-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-crm-700 transition">
              <Plus className="h-4 w-4" /> Add Customer
            </button>
          </div>

          {/* Customers Data Grid */}
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Account Name</th>
                  <th className="px-6 py-4">Industry</th>
                  <th className="px-6 py-4">Account Owner</th>
                  <th className="px-6 py-4">Lifetime Value</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50 transition">
                      <td className="px-6 py-4 font-bold text-slate-900 flex items-center gap-3">
                        <div className="rounded-lg bg-crm-50 p-2 text-crm-600">
                          <Building2 className="h-4 w-4" />
                        </div>
                        {c.name}
                      </td>
                      <td className="px-6 py-4">{c.industry || 'Enterprise'}</td>
                      <td className="px-6 py-4">{c.accountOwner ? `${c.accountOwner.firstName} ${c.accountOwner.lastName}` : 'Sales Team'}</td>
                      <td className="px-6 py-4 font-bold text-slate-900">${c.lifetimeValue ? c.lifetimeValue.toLocaleString() : '0'}</td>
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                          {c.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-crm-600 hover:text-crm-800 font-bold">View 360 Profile</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-slate-400 font-medium">
                      No customer accounts found.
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
