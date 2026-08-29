'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '../../components/Sidebar';
import { Header } from '../../components/Header';
import { Modal } from '../../components/Modal';
import { fetchApi } from '../../lib/api';
import { exportToCsv } from '../../lib/export';
import { Search, Plus, Filter, Building2, Download, Trash2 } from 'lucide-react';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    industry: 'Enterprise Software',
    lifetimeValue: 50000,
    status: 'ACTIVE',
    accountOwnerId: '',
  });

  const loadCustomers = () => {
    fetchApi('/customers')
      .then((res: any) => setCustomers(res.data.data || []))
      .catch((err) => console.log('Fetch error fallback', err));
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const handleCreateCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetchApi('/customers', {
        method: 'POST',
        body: JSON.stringify(formData),
      });
      setIsModalOpen(false);
      setFormData({ name: '', industry: 'Enterprise Software', lifetimeValue: 50000, status: 'ACTIVE', accountOwnerId: '' });
      loadCustomers();
    } catch (err: any) {
      alert(err.message || 'Failed to create customer');
    }
  };

  const handleDeleteCustomer = async (id: string) => {
    if (!confirm('Are you sure you want to delete this customer account?')) return;
    try {
      await fetchApi(`/customers/${id}`, { method: 'DELETE' });
      loadCustomers();
    } catch (err: any) {
      alert(err.message || 'Delete failed');
    }
  };

  const filteredCustomers = customers.filter((c) =>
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
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => exportToCsv('customers.csv', customers)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
              >
                <Download className="h-4 w-4" /> Export CSV
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 rounded-lg bg-crm-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-crm-700 transition"
              >
                <Plus className="h-4 w-4" /> Add Customer Account
              </button>
            </div>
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
                      <td className="px-6 py-4">
                        {c.accountOwner ? `${c.accountOwner.firstName} ${c.accountOwner.lastName}` : 'Sales Team'}
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-900">
                        ${c.lifetimeValue ? c.lifetimeValue.toLocaleString() : '0'}
                      </td>
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                          {c.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right flex items-center justify-end gap-3">
                        <button
                          onClick={() => handleDeleteCustomer(c.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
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

      {/* Add Customer Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Customer Account">
        <form onSubmit={handleCreateCustomer} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Company / Account Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              placeholder="e.g. Apex Global Logistics"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Industry</label>
              <input
                type="text"
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Lifetime Value ($)</label>
              <input
                type="number"
                value={formData.lifetimeValue}
                onChange={(e) => setFormData({ ...formData, lifetimeValue: parseFloat(e.target.value) || 0 })}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-crm-600 py-2.5 text-xs font-bold text-white hover:bg-crm-700 transition"
          >
            Create Customer Account
          </button>
        </form>
      </Modal>
    </div>
  );
}
