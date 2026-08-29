'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '../store/useAuthStore';
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Kanban,
  CheckSquare,
  Ticket,
  Megaphone,
  BarChart3,
  ShieldCheck,
  LogOut,
  LogIn,
} from 'lucide-react';

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Customers', href: '/customers', icon: Users },
    { name: 'Leads', href: '/leads', icon: UserPlus },
    { name: 'Sales Pipeline', href: '/deals', icon: Kanban },
    { name: 'Task Manager', href: '/tasks', icon: CheckSquare },
    { name: 'Support Tickets', href: '/tickets', icon: Ticket },
    { name: 'Campaigns', href: '/campaigns', icon: Megaphone },
    { name: 'Reports & Forecast', href: '/reports', icon: BarChart3 },
    { name: 'Audit & Settings', href: '/settings', icon: ShieldCheck },
  ];

  return (
    <div className="flex h-screen w-64 flex-col justify-between border-r border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <div className="flex items-center gap-3 px-3 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-crm-600 text-white font-bold shadow-md">
            CRM
          </div>
          <div>
            <h1 className="font-bold text-slate-800 text-base leading-tight">Enterprise CRM</h1>
            <p className="text-xs text-slate-500 font-medium">Platform v1.0</p>
          </div>
        </div>

        <nav className="mt-6 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-crm-50 text-crm-700 shadow-sm'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-crm-600' : 'text-slate-400'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-slate-100 pt-4">
        {user ? (
          <>
            <div className="mb-3 px-3 py-2 bg-slate-50 rounded-lg">
              <p className="text-xs font-bold text-slate-800 truncate">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-xs text-crm-600 font-semibold uppercase tracking-wider">{user.role}</p>
            </div>
            <button
              onClick={logout}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 transition"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </>
        ) : (
          <Link
            href="/auth/login"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-crm-600 px-3 py-2.5 text-sm font-bold text-white hover:bg-crm-700 transition"
          >
            <LogIn className="h-4 w-4" />
            Sign In to Platform
          </Link>
        )}
      </div>
    </div>
  );
}
