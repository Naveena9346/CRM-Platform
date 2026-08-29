'use client';

import Link from 'next/link';
import { Bell, Search, LogIn, User } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

export function Header({ title }: { title: string }) {
  const { user, isAuthenticated } = useAuthStore();

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8 shadow-sm">
      <h1 className="text-xl font-bold text-slate-800">{title}</h1>

      <div className="flex items-center gap-6">
        <div className="relative w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search leads, deals, contacts..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-xs font-medium text-slate-800 placeholder-slate-400 focus:border-crm-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-crm-500"
          />
        </div>

        <button className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>

        <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
          {isAuthenticated && user ? (
            <>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-crm-100 text-crm-700 font-bold text-xs">
                {`${user.firstName[0]}${user.lastName[0]}`}
              </div>
              <div className="text-left">
                <span className="block text-xs font-bold text-slate-700 leading-tight">
                  {`${user.firstName} ${user.lastName}`}
                </span>
                <span className="text-[10px] font-bold text-crm-600 uppercase">{user.role}</span>
              </div>
            </>
          ) : (
            <Link
              href="/auth/login"
              className="flex items-center gap-2 rounded-lg bg-crm-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-crm-700 transition"
            >
              <LogIn className="h-4 w-4" /> Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
