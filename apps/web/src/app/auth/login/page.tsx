'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchApi } from '../../../lib/api';
import { useAuthStore } from '../../../store/useAuthStore';
import { Lock, Mail, ShieldCheck, UserCheck } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [email, setEmail] = useState('superadmin@crmplatform.com');
  const [password, setPassword] = useState('Password123!');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (loginEmail: string, loginPass: string) => {
    setLoading(true);
    setError('');

    try {
      const res: any = await fetchApi('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: loginEmail, password: loginPass }),
      });

      setAuth(res.data.user, res.data.token);
      router.push('/');
    } catch (err: any) {
      setError(err.message || 'Login authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleLogin(email, password);
  };

  const demoAccounts = [
    { role: 'Super Admin', email: 'superadmin@crmplatform.com' },
    { role: 'Admin', email: 'admin@crmplatform.com' },
    { role: 'Sales Rep', email: 'sales.rep@crmplatform.com' },
    { role: 'Support Agent', email: 'support.agent@crmplatform.com' },
    { role: 'Marketing Mgr', email: 'marketing.manager@crmplatform.com' },
  ];

  return (
    <div className="flex h-screen items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
        <div className="text-center mb-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-crm-600 text-white font-black text-xl mb-3 shadow-md">
            CRM
          </div>
          <h1 className="text-2xl font-extrabold text-slate-800">Enterprise CRM</h1>
          <p className="text-xs text-slate-500 font-medium mt-1">Sign in to access your CRM workspace</p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 text-xs font-bold text-red-600 border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-4 text-xs font-medium text-slate-800 focus:border-crm-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-4 text-xs font-medium text-slate-800 focus:border-crm-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-crm-600 py-3 text-xs font-extrabold text-white shadow-md hover:bg-crm-700 transition disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In to Platform'}
          </button>
        </form>

        <div className="mt-8 border-t border-slate-100 pt-6">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 text-center">
            One-Click Quick Login Accounts
          </p>
          <div className="grid grid-cols-2 gap-2">
            {demoAccounts.map((acc) => (
              <button
                key={acc.role}
                onClick={() => {
                  setEmail(acc.email);
                  handleLogin(acc.email, 'Password123!');
                }}
                className="flex items-center gap-1.5 justify-center rounded-lg border border-slate-200 bg-slate-50 py-2 px-2 text-[11px] font-bold text-slate-700 hover:bg-crm-50 hover:text-crm-700 hover:border-crm-200 transition"
              >
                <UserCheck className="h-3.5 w-3.5" /> {acc.role}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
