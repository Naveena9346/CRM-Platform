'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { fetchApi } from '../lib/api';
import { Users, UserPlus, DollarSign, TrendingUp, CheckSquare, Ticket, Megaphone, ArrowUpRight } from 'lucide-react';

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<any>({
    totalCustomers: 128,
    totalLeads: 450,
    newLeads: 32,
    activeDealsCount: 24,
    totalPipelineValue: 1850000,
    weightedRevenueForecast: 1320000,
    wonDealsValue: 920000,
    leadConversionRate: '28.4%',
    pendingTasksCount: 15,
    openTicketsCount: 8,
    totalCampaignsCount: 6,
  });

  useEffect(() => {
    fetchApi('/analytics/overview')
      .then((res: any) => setMetrics(res.data))
      .catch((err) => console.log('Using default metric fallback', err));
  }, []);

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-y-auto">
        <Header title="Executive CRM Dashboard" />

        <main className="p-8 space-y-8">
          {/* KPI Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Customers</span>
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <Users className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-4 text-3xl font-extrabold text-slate-800">{metrics.totalCustomers}</p>
              <div className="mt-2 flex items-center text-xs font-semibold text-emerald-600">
                <ArrowUpRight className="h-4 w-4" />
                <span>+12% from last month</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Leads</span>
                <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
                  <UserPlus className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-4 text-3xl font-extrabold text-slate-800">{metrics.totalLeads}</p>
              <div className="mt-2 flex items-center text-xs font-semibold text-purple-600">
                <span>{metrics.newLeads} new leads this week</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pipeline Value</span>
                <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                  <DollarSign className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-4 text-3xl font-extrabold text-slate-800">
                ${metrics.totalPipelineValue ? metrics.totalPipelineValue.toLocaleString() : '0'}
              </p>
              <div className="mt-2 flex items-center text-xs font-semibold text-emerald-600">
                <span>Weighted: ${metrics.weightedRevenueForecast ? metrics.weightedRevenueForecast.toLocaleString() : '0'}</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Lead Conversion Rate</span>
                <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
                  <TrendingUp className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-4 text-3xl font-extrabold text-slate-800">{metrics.leadConversionRate}</p>
              <div className="mt-2 flex items-center text-xs font-semibold text-amber-600">
                <span>Industry benchmark: 22%</span>
              </div>
            </div>
          </div>

          {/* Quick Operations Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <CheckSquare className="h-5 w-5 text-crm-600" />
                  Pending Tasks & Follow-ups
                </h2>
                <span className="rounded-full bg-crm-50 px-2.5 py-1 text-xs font-bold text-crm-700">
                  {metrics.pendingTasksCount} Pending
                </span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50">
                  <div>
                    <p className="text-xs font-bold text-slate-800">Contract Review Call</p>
                    <p className="text-xs text-slate-500">Acme Corp VP - Due in 2 hours</p>
                  </div>
                  <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">High</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50">
                  <div>
                    <p className="text-xs font-bold text-slate-800">Send Demo Follow-up</p>
                    <p className="text-xs text-slate-500">TechCorp Solutions - Tomorrow</p>
                  </div>
                  <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">Medium</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <Ticket className="h-5 w-5 text-indigo-600" />
                  Open Support Tickets
                </h2>
                <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
                  {metrics.openTicketsCount} Open
                </span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50">
                  <div>
                    <p className="text-xs font-bold text-slate-800">API Timeout issue</p>
                    <p className="text-xs text-slate-500">TCK-1001 • Acme Corp</p>
                  </div>
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">SLA 24h</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <Megaphone className="h-5 w-5 text-emerald-600" />
                  Marketing Campaigns
                </h2>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                  {metrics.totalCampaignsCount} Active
                </span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50">
                  <div>
                    <p className="text-xs font-bold text-slate-800">Q3 Product Launch</p>
                    <p className="text-xs text-slate-500">5,000 sent • 2,450 opened</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Active</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
