import { useNavigate } from 'react-router-dom';
import { HandCoins, Flame, CheckCircle2, Search, Bell, Info, IndianRupee, HeartHandshake } from 'lucide-react';
import { DonorLayout } from './DonorLayout';
import { useDonor } from './DonorContext';
import { SupportGraph } from './SupportGraph';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';

const KIND_CONFIG = {
  interest: { icon: HandCoins, tone: 'blue' as const, label: 'Interest' },
  status: { icon: Bell, tone: 'teal' as const, label: 'Status' },
  system: { icon: Info, tone: 'slate' as const, label: 'System' },
};

export function DonorHome() {
  const navigate = useNavigate();
  const { records, activity } = useDonor();

  const totalPledged = records.reduce((s, r) => s + r.amount, 0);
  const activeCount = records.filter((r) => r.status === 'active').length;
  const completedCount = records.filter((r) => r.status === 'completed').length;
  const interestCount = records.filter((r) => r.status === 'interest-only').length;

  const stats = [
    {
      label: 'Total Amount Pledged',
      value: `₹${totalPledged.toLocaleString('en-IN')}`,
      icon: IndianRupee,
    },
    {
      label: 'Requests — Interest Expressed',
      value: (records.length - interestCount).toString(),
      icon: HeartHandshake,
    },
    { label: 'Active Pledges', value: activeCount.toString(), icon: Flame },
    { label: 'Completed Support', value: completedCount.toString(), icon: CheckCircle2 },
  ];

  return (
    <DonorLayout>
      <div className="space-y-6">
        {/* Welcome */}
        <div className="relative overflow-hidden rounded-2xl border border-secondary-100 bg-white p-6 shadow-card sm:p-8">
          <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-secondary-50 blur-2xl" />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Welcome back, Daniel!</p>
              <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                Discover requests and support the people you choose.
              </h2>
            </div>
            <Button
              size="lg"
              className="flex-shrink-0"
              icon={<Search className="h-5 w-5" />}
              onClick={() => navigate('/donor/discover')}
            >
              Discover Requests
            </Button>
          </div>
        </div>

        {/* Overview cards */}
        <div className="relative">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <Card key={s.label} className="flex items-center gap-4 p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary-50 text-secondary-600">
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{s.label}</p>
                  <p className="text-xl font-bold text-slate-900">{s.value}</p>
                </div>
              </Card>
            ))}
          </div>
          <p className="mt-2 flex items-start gap-1.5 text-xs text-slate-400">
            <Info className="mt-0.5 h-3 w-3 flex-shrink-0" /> Preview data — all figures are fictional demo samples. Amounts shown are pledged intentions, not donations; expressing interest moves no money. “Completed Support” counts demo records explicitly marked completed, never payments.
          </p>
        </div>

        {/* Monthly support graph */}
        <SupportGraph records={records} />

        {/* Recent activity */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
            <Button variant="ghost" size="sm" onClick={() => navigate('/donor/notifications')}>
              View all
            </Button>
          </div>

          {activity.length === 0 ? (
            <EmptyState
              icon={<HandCoins className="h-7 w-7" />}
              title="No activity yet"
              description="When you express interest in a request, it will show up here."
            />
          ) : (
            <Card className="divide-y divide-slate-100">
              {activity.slice(0, 4).map((a) => {
                const cfg = KIND_CONFIG[a.kind];
                return (
                  <div key={a.id} className="flex items-start gap-4 p-5 first:rounded-2xl hover:bg-slate-50/60">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-secondary-50 text-secondary-600">
                      <cfg.icon className="h-4.5 w-4.5" />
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
    </DonorLayout>
  );
}
