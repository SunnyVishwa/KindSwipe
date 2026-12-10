import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileCheck,
  Users,
  BarChart3,
  Bell,
  User,
  LogOut,
  Menu,
  X,
  Info,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { Logo } from '@/components/ui/Logo';
import { Avatar } from '@/components/ui/Avatar';
import { useApp } from '@/context/AppContext';
import type { NavItem } from '@/components/layout/DashboardShell';

const NAV: NavItem[] = [
  { to: '/admin', label: 'Dashboard', icon: <LayoutDashboard className="h-4.5 w-4.5" /> },
  { to: '/admin/requests', label: 'Manage Requests', icon: <FileCheck className="h-4.5 w-4.5" /> },
  { to: '/admin/users', label: 'Manage Users', icon: <Users className="h-4.5 w-4.5" /> },
  { to: '/admin/reports', label: 'Reports', icon: <BarChart3 className="h-4.5 w-4.5" /> },
  { to: '/admin/notifications', label: 'Notifications', icon: <Bell className="h-4.5 w-4.5" /> },
  { to: '/admin/profile', label: 'Admin Profile', icon: <User className="h-4.5 w-4.5" /> },
];

interface AdminLayoutProps {
  title?: string;
  children: ReactNode;
}

export function AdminLayout({ title, children }: AdminLayoutProps) {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useApp();
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
      isActive ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="px-2 pb-6 pt-1">
        <Logo />
      </div>
      <nav className="flex flex-1 flex-col gap-1">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/admin'}
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
        <button
          onClick={handleSignOut}
          className="mt-auto flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-rose-50 hover:text-rose-600"
        >
          <LogOut className="h-4.5 w-4.5" />
          Logout
        </button>
      </nav>
      <div className="mt-6 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-3 px-2">
          <Avatar initials="PN" tone="blue" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">{user?.name ?? 'Priya Nair'}</p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-100 bg-white px-4 py-6 lg:block">
        {sidebar}
      </aside>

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
          {title && (
            <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h1>
          )}
          <div className={title ? 'mt-6' : ''}>{children}</div>
          <p className="mt-10 flex items-center justify-center gap-2 rounded-xl bg-slate-100/70 px-4 py-3 text-xs text-slate-400">
            <Info className="h-3.5 w-3.5 flex-shrink-0" />
            Preview data only — admin tools are visual prototypes; no users, reviews, or approvals are real. Admin permissions will be enforced on the backend later.
          </p>
        </div>
      </main>
    </div>
  );
}
