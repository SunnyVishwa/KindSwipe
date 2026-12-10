import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, Menu, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { Logo } from '@/components/ui/Logo';
import { Avatar } from '@/components/ui/Avatar';
import { useApp } from '@/context/AppContext';
import type { Role } from '@/types';

export interface NavItem {
  to: string;
  label: string;
  icon: ReactNode;
}

interface DashboardShellProps {
  navItems: NavItem[];
  title: string;
  accent: 'teal' | 'blue' | 'slate';
}

const accentRing: Record<'teal' | 'blue' | 'slate', string> = {
  teal: 'text-primary-700 bg-primary-50',
  blue: 'text-secondary-700 bg-secondary-50',
  slate: 'text-slate-700 bg-slate-100',
};

export function DashboardShell({ navItems, title, accent }: DashboardShellProps) {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useApp();
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? accentRing[accent]
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="px-2 pb-6 pt-1">
        <Logo />
      </div>
      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={linkClass} onClick={() => setOpen(false)}>
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-slate-100 pt-4">
        <div className="flex items-center gap-3 px-2 pb-3">
          <Avatar initials={user ? user.name.split(' ').map((n) => n[0]).join('') : 'U'} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">{user?.name}</p>
            <p className="truncate text-xs capitalize text-slate-500">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={handleSignOut}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-rose-50 hover:text-rose-600"
        >
          <LogOut className="h-4.5 w-4.5" />
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-100 bg-white px-4 py-6 lg:block">
        {sidebar}
      </aside>

      {/* Mobile header */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-100 bg-white/90 px-4 backdrop-blur-md lg:hidden">
        <Logo size="sm" />
        <button
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-30 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/30" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-white px-4 py-6 shadow-xl animate-fade-in">
            {sidebar}
          </aside>
        </div>
      )}

      <main className="px-4 py-6 sm:px-6 lg:ml-64 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-5xl">
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h1>
          <div className="mt-6">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
