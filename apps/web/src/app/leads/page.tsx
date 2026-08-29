'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '../../components/Sidebar';
import { Header } from '../../components/Header';
import { Modal } from '../../components/Modal';
import { fetchApi } from '../../lib/api';
import { exportToCsv } from '../../lib/export';
import { Search, Plus, Filter, ArrowRightLeft, Star, Download } from 'lucide-react';

export default function LeadsPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConvertModalOpen, setIsConvertModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<any>(null);

  const [formData, setFormData] = useState({
    title: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    companyName: '',
    source: 'WEBSITE',
    status: 'NEW',
    score: 50,
  });

  const [convertData, setConvertData] = useState({
    createDeal: true,
    dealTitle: '',
    dealAmount: 25000,
  });

  const loadLeads = () => {
    fetchApi('/leads')
      .then((res: any) => setLeads(res.data.data || []))
      .catch((err) => console.log('Lead fetch fallback', err));
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetchApi('/leads', {
        method: 'POST',
        body: JSON.stringify(formData),
      });
      setIsModalOpen(false);
      setFormData({
        title: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        companyName: '',
        source: 'WEBSITE',
        status: 'NEW',
        score: 50,
      });
      loadLeads();
    } catch (err: any) {
      alert(err.message || 'Failed to create lead');
    }
  };

  const handleConvertLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead) return;

    try {
      await fetchApi(`/leads/${selectedLead.id}/convert`, {
        method: 'POST',
        body: JSON.stringify({
          leadId: selectedLead.id,
          createDeal: convertData.createDeal,
          dealTitle: convertData.dealTitle || `${selectedLead.title} - Deal`,
          dealAmount: convertData.dealAmount,
        }),
      });
      setIsConvertModalOpen(false);
      loadLeads();
      alert('Lead successfully converted to Customer and Contact!');
    } catch (err: any) {
      alert(err.message || 'Lead conversion failed');
    }
  };

  const openConvertModal = (lead: any) => {
    setSelectedLead(lead);
    setConvertData({
      createDeal: true,
      dealTitle: `${lead.title} - Contract`,
      dealAmount: 25000,
    });
    setIsConvertModalOpen(true);
  };

  const filteredLeads = leads.filter((l) =>
    l.title.toLowerCase().includes(search.toLowerCase()) ||
    l.email.toLowerCase().includes(search.toLowerCase()) ||
    (l.companyName && l.companyName.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-y-auto">
        <Header title="Lead Lifecycle & Conversion Matrix" />

        <main className="p-8 space-y-6">
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="relative w-72">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search leads by title, email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-crm-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => exportToCsv('leads.csv', leads)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
              >
                <Download className="h-4 w-4" /> Export CSV
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 rounded-lg bg-crm-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-crm-700 transition"
              >
                <Plus className="h-4 w-4" /> Create Lead
              </button>
            </div>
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
                {filteredLeads.length > 0 ? (
                  filteredLeads.map((l) => (
                    <tr key={l.id} className="hover:bg-slate-50 transition">
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-900">{l.title}</p>
                        <p className="text-xs text-slate-400">
                          {l.firstName} {l.lastName} • {l.email}
                        </p>
                      </td>
                      <td className="px-6 py-4 font-semibold">{l.companyName || 'N/A'}</td>
                      <td className="px-6 py-4">
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">
                          {l.source}
                        </span>
                      </td>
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
                          <button
                            onClick={() => openConvertModal(l)}
                            className="flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-800 ml-auto bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200 transition"
                          >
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

      {/* Add Lead Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Capture New Lead">
        <form onSubmit={handleCreateLead} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Lead Opportunity Title</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              placeholder="e.g. Enterprise Cloud Suite Upgrade"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">First Name</label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Last Name</label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Email Address</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Company Name</label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-crm-600 py-2.5 text-xs font-bold text-white hover:bg-crm-700 transition"
          >
            Create Lead
          </button>
        </form>
      </Modal>

      {/* Convert Lead Modal */}
      <Modal isOpen={isConvertModalOpen} onClose={() => setIsConvertModalOpen(false)} title="Convert Lead to Account">
        <form onSubmit={handleConvertLead} className="space-y-4">
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
            <p className="font-bold text-slate-800">Converting Lead: {selectedLead?.title}</p>
            <p className="text-slate-500">{selectedLead?.firstName} {selectedLead?.lastName} ({selectedLead?.email})</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Deal Title</label>
            <input
              type="text"
              value={convertData.dealTitle}
              onChange={(e) => setConvertData({ ...convertData, dealTitle: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Deal Value ($)</label>
            <input
              type="number"
              value={convertData.dealAmount}
              onChange={(e) => setConvertData({ ...convertData, dealAmount: parseFloat(e.target.value) || 0 })}
              className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs font-medium focus:border-crm-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
          >
            Execute Lead Conversion
          </button>
        </form>
      </Modal>
    </div>
  );
}
