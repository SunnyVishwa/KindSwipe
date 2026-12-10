import { useMemo, useState } from 'react';
import { Search, ShieldCheck, ShieldOff, Info } from 'lucide-react';
import { AdminLayout } from './AdminLayout';
import { ADMIN_USERS } from '@/data/adminData';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { Avatar } from '@/components/ui/Avatar';

const ROLE_TONE = {
  Beneficiary: 'teal',
  Donor: 'blue',
  Admin: 'slate',
} as const;

const INITIALS = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('');

export function AdminUsers() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () =>
      ADMIN_USERS.filter(
        (u) =>
          !query.trim() ||
          u.name.toLowerCase().includes(query.toLowerCase()) ||
          u.email.toLowerCase().includes(query.toLowerCase()) ||
          u.role.toLowerCase().includes(query.toLowerCase())
      ),
    [query]
  );

  return (
    <AdminLayout title="Manage Users">
      <div className="space-y-4">
        <div className="sm:w-72">
          <Input
            label="Search"
            placeholder="Name, email, or role..."
            icon={<Search className="h-4.5 w-4.5" />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<Search className="h-7 w-7" />}
            title="No matching users"
            description="Try a different name, email, or role."
            action={
              <button
                onClick={() => setQuery('')}
                className="text-sm font-semibold text-primary-600 hover:text-primary-700"
              >
                Clear search
              </button>
            }
          />
        ) : (
          <>
            {/* Mobile cards */}
            <div className="space-y-3 md:hidden">
              {filtered.map((u) => (
                <Card key={u.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Avatar initials={INITIALS(u.name)} tone={u.role === 'Donor' ? 'blue' : 'teal'} />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900">{u.name}</p>
                        <p className="truncate text-xs text-slate-500">{u.email}</p>
                      </div>
                    </div>
                    <Badge tone={u.status === 'Active' ? 'green' : 'rose'}>{u.status}</Badge>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <Badge tone={ROLE_TONE[u.role]}>{u.role}</Badge>
                    <span>Joined {u.joined}</span>
                    {u.role === 'Beneficiary' && <span>· {u.requests} request{u.requests === 1 ? '' : 's'}</span>}
                  </div>
                </Card>
              ))}
            </div>

            {/* Desktop table */}
            <Card className="hidden overflow-hidden md:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
                    <th className="px-6 py-3.5 font-medium">User</th>
                    <th className="px-4 py-3.5 font-medium">Role</th>
                    <th className="px-4 py-3.5 font-medium">Status</th>
                    <th className="px-4 py-3.5 font-medium">Joined</th>
                    <th className="px-4 py-3.5 font-medium">Requests</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((u) => (
                    <tr key={u.id} className="transition-colors hover:bg-slate-50/60">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar initials={INITIALS(u.name)} tone={u.role === 'Donor' ? 'blue' : 'teal'} size="sm" />
                          <div>
                            <p className="font-medium text-slate-900">{u.name}</p>
                            <p className="text-xs text-slate-500">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <Badge tone={ROLE_TONE[u.role]}>{u.role}</Badge>
                      </td>
                      <td className="px-4 py-4">
                        <Badge tone={u.status === 'Active' ? 'green' : 'rose'}>{u.status}</Badge>
                      </td>
                      <td className="px-4 py-4 text-slate-500">{u.joined}</td>
                      <td className="px-4 py-4 text-slate-500">
                        {u.role === 'Beneficiary' ? u.requests : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </>
        )}

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="flex flex-1 items-start gap-2 rounded-xl bg-slate-100/70 px-4 py-3 text-xs text-slate-400">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
            In the finished product, account status changes would be secure backend operations with
            audit logging. This preview only displays the data.
          </div>
          <div className="flex items-start gap-2 rounded-xl bg-slate-100/70 px-4 py-3 text-xs text-slate-400 sm:flex-1">
            <ShieldOff className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
            <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" /> All users listed here are fictional samples.
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
