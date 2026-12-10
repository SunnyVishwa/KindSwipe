import { useNavigate } from 'react-router-dom';
import { FileText, Clock3, CheckCircle2, Archive, Plus, HandHeart, Info } from 'lucide-react';
import { BeneficiaryLayout } from './BeneficiaryLayout';
import { useBeneficiaryRequests } from './BeneficiaryRequestContext';
import { Card } from '@/components/ui/Card';
import { Button, LinkButton } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProgressBar } from '@/components/ui/ProgressBar';

const STATS = [
  { label: 'Total Requests', value: '4', icon: FileText, tone: 'text-slate-700' },
  { label: 'Pending Review', value: '2', icon: Clock3, tone: 'text-amber-600' },
  { label: 'Approved', value: '1', icon: CheckCircle2, tone: 'text-primary-600' },
  { label: 'Closed', value: '1', icon: Archive, tone: 'text-slate-400' },
];

export function BeneficiaryHome() {
  const navigate = useNavigate();
  const { requests } = useBeneficiaryRequests();
  const hasRequests = requests.length > 0;

  return (
    <BeneficiaryLayout>
      <div className="space-y-6">
        {/* Welcome */}
        <div className="relative overflow-hidden rounded-2xl border border-primary-100 bg-white p-6 shadow-card sm:p-8">
          <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary-50 blur-2xl" />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-primary-600">Welcome back!</p>
              <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                Manage your assistance requests and track their progress.
              </h2>
            </div>
            <Button size="lg" icon={<Plus className="h-5 w-5" />} onClick={() => navigate('/beneficiary/create')} className="flex-shrink-0">
              Create New Request
            </Button>
          </div>
        </div>

        {/* Overview cards */}
        <div className="relative">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s) => (
              <Card key={s.label} className="flex items-center gap-4 p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
                  <s.icon className={`h-5 w-5 ${s.tone}`} />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{s.label}</p>
                  <p className="text-xl font-bold text-slate-900">{s.value}</p>
                </div>
              </Card>
            ))}
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
            <Info className="h-3 w-3" /> Preview data — these numbers are fictional samples.
          </p>
        </div>

        {/* Recent requests */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Recent Requests</h3>
            <LinkButton to="/beneficiary/requests" variant="ghost" size="sm">
              View all
            </LinkButton>
          </div>

          {!hasRequests ? (
            <EmptyState
              icon={<HandHeart className="h-7 w-7" />}
              title="No requests yet"
              description="When you need help with a bill, create your first request. You will describe the bill, add an amount, and submit it for review."
              action={
                <LinkButton to="/beneficiary/create" icon={<Plus className="h-4 w-4" />}>
                  Submit your first request
                </LinkButton>
              }
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {requests.slice(0, 2).map((r) => (
                <Card key={r.id} hoverable className="flex h-full flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                        {r.category}
                      </span>
                    </div>
                    <StatusBadge status={r.status} />
                  </div>
                  <h4 className="mt-3 text-base font-semibold text-slate-900">{r.title}</h4>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-500">{r.story}</p>
                  <div className="mt-4 flex items-baseline justify-between text-sm">
                    <span className="font-semibold text-slate-900">₹{Number(r.amount).toLocaleString('en-IN')}</span>
                    <span className="text-xs text-slate-400">Submitted {r.createdAt}</span>
                  </div>
                  <ProgressBar value={r.amountFunded} max={r.amount} className="mt-2" />
                  <div className="mt-4 flex justify-end">
                    <LinkButton to={`/beneficiary/requests/${r.id}`} variant="outline" size="sm">
                      View Details
                    </LinkButton>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </BeneficiaryLayout>
  );
}
