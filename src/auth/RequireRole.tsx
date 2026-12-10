import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useApp } from '@/context/AppContext';
import type { Role } from '@/types';

function RedirectNotice({ to, message }: { to: string; message: string }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-4 text-center">
      <p className="max-w-sm text-sm text-slate-500">{message}</p>
      <a
        href={to}
        className="rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-700"
      >
        Go to login
      </a>
    </div>
  );
}

/** Wraps a role's dashboard routes: requires a demo session with the matching role. */
export function RequireRole({ role, children }: { role: Role; children: ReactNode }) {
  const { user } = useApp();

  if (!user) {
    return (
      <Navigate
        to={`/auth?role=${role}`}
        replace
        state={{ reason: `Please log in to open the ${role} dashboard.` }}
      />
    );
  }
  if (user.role !== role) {
    return (
      <RedirectNotice
        to={`/auth?role=${user.role}`}
        message={`This preview session is signed in as a ${user.role}, so the ${role} dashboard is not available here. Log out and log back in with the other role to view it.`}
      />
    );
  }
  return <>{children}</>;
}

/** Renders children only when an admin demo session exists; otherwise redirects to the admin entry. */
export function RequireAdmin({ children }: { children: ReactNode }) {
  const { user } = useApp();

  if (!user || user.role !== 'admin') {
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
}
