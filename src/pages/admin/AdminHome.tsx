import { useNavigate } from 'react-router-dom';
import {
  Users,
  HeartHandshake,
  HandHeart,
  Clock3,
  CheckCircle2,
  XCircle,
  FileCheck,
  ArrowRight,
  Eye,
  Info,
} from 'lucide-react';
import { AdminLayout } from './AdminLayout';
import { ADMIN_REQUESTS, ADMIN_ACTIVITY, ADMIN_USERS } from '@/data/adminData';
import { Card } from '@/components/ui/Card';
import { Button, LinkButton } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { EmptyState } from '@/components/ui/EmptyState';
import { Badge } from '@/components/ui/Badge';

const KIND_CONFIG = {
  review: { icon: FileCheck, tone: 'amber' as const, label: 'Review' },
  user: { icon: Users, tone: 'blue' as const, label: 'Users' },
  system: { icon: Info, tone: 'slate' as const, label: 'System' },
};

export function AdminHome() {
  const navigate = useNavigate();

  const pending = ADMIN_REQUESTS.filter((r) => r.status === 'pending').length;
  const approved = ADMIN_REQUESTS.filter((r) =>
    ['approved', 'partially-funded', 'funded'].includes(r.status)
  ).length;
  const rejected = ADMIN_REQUESTS.filter((r) => r.status === 'rejected').length;
  const beneficiaries = ADMIN_USERS.filter((u) => u.role === 'Beneficiary').length;
  const donors = ADMIN_USERS.filter((u) => u.role === 'Donor').length;

  const stats = [
    { label: 'Total Registered Users', value: ADMIN_USERS.length.toString(), icon: Users, iconBg: 'bg-slate-100 text-slate-600' },
    { label: 'Total Beneficiaries', value: beneficiaries.toString(), icon: HeartHandshake, iconBg: 'bg-primary-50 text-primary-600' },
    { label: 'Total Donors', value: donors.toString(), icon: HandHeart, iconBg: 'bg-secondary-50 text-secondary-600' },
    { label: 'Pending Requests', value: pending.toString(), icon: Clock3, iconBg: 'bg-amber-50 text-amber-600' },
    { label: 'Approved Requests', value: approved.toString(), icon: CheckCircle2, iconBg: 'bg-emerald-50 text-emerald-600' },
    { label: 'Rejected Requests', value: rejected.toString(), icon: XCircle, iconBg: 'bg-rose-50 text-rose-500' },
  ];

  const recent = [...ADMIN_REQUESTS]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header row with quick action */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Admin overview</p>
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Platform health at a glance
            </h2>
          </div>
          <Button
            size="lg"
            icon={<FileCheck className="h-5 w-5" />}
            onClick={() => navigate('/admin/requests?filter=pending')}
            className="flex-shrink-0"
          >
            Review Pending Requests
            {pending > 0 && (
              <span className="ml-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1.5 text-xs font-bold text-amber-950">
                {pending}
              </span>
            )}
          </Button>
        </div>

        {/* Overview cards */}
        <div className="relative">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((s) => (
              <Card key={s.label} className="flex items-center gap-4 p-5">
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.iconBg}`}>
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{s.label}</p>
                  <p className="text-xl font-bold text-slate-900">{s.value}</p>
                </div>
              </Card>
            ))}
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
            <Info className="h-3 w-3" /> Preview data — all counts are fictional samples for this design prototype.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent requests */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Recent Requests</h3>
              <LinkButton to="/admin/requests" variant="ghost" size="sm">
                Manage all <ArrowRight className="h-3.5 w-3.5" />
              </LinkButton>
            </div>
            <Card className="divide-y divide-slate-100">
              {recent.map((r) => (
                <div key={r.id} className="flex items-center justify-between gap-3 p-4 first:rounded-2xl hover:bg-slate-50/60">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">{r.title}</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {r.category} · ${r.amount.toLocaleString()} · {r.createdAt}
                    </p>
                  </div>
                  <StatusBadge status={r.status} />
                </div>
              ))}
            </Card>
          </section>

          {/* Recent activity */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Recent Platform Activity</h3>
            </div>
            {ADMIN_ACTIVITY.length === 0 ? (
              <EmptyState
                icon={<Info className="h-7 w-7" />}
                title="No activity yet"
                description="Platform events will appear here in the finished product."
              />
            ) : (
              <Card className="divide-y divide-slate-100">
                {ADMIN_ACTIVITY.map((a) => {
                  const cfg = KIND_CONFIG[a.kind];
                  return (
                    <div key={a.id} className="flex items-start gap-4 p-4 first:rounded-2xl hover:bg-slate-50/60">
                      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                        <cfg.icon className="h-4 w-4" />
                      </span>
                      <div className="flex-1">
                        <p className="text-sm text-slate-700">{a.text}</p>
                        <p className="mt-1 text-xs text-slate-400">{a.time}</p>
                      </div>
                      <Badge tone={cfg.tone}>{cfg.label}</Badge>
                    </div>
                  );
                })}
              </Card>
            )}
          </section>
        </div>
      </div>
    </AdminLayout>
  );
}
