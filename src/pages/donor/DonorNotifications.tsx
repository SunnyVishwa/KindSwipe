import { Bell, HandCoins, RefreshCw, Sparkles } from 'lucide-react';
import { DonorLayout } from './DonorLayout';
import { useDonor } from './DonorContext';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';

const KIND_CONFIG = {
  interest: { icon: HandCoins, tone: 'blue' as const, label: 'Interest' },
  status: { icon: RefreshCw, tone: 'teal' as const, label: 'Status' },
  system: { icon: Sparkles, tone: 'slate' as const, label: 'System' },
};

export function DonorNotifications() {
  const { activity } = useDonor();

  return (
    <DonorLayout title="Notifications">
      {activity.length === 0 ? (
        <EmptyState
          icon={<Bell className="h-7 w-7" />}
          title="No notifications yet"
          description="Updates about your pledges and community activity will appear here as features are implemented."
        />
      ) : (
        <Card className="divide-y divide-slate-100">
          {activity.map((n) => {
            const cfg = KIND_CONFIG[n.kind];
            return (
              <div key={n.id} className="flex items-start gap-4 p-5 first:rounded-2xl hover:bg-slate-50/60">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-secondary-50 text-secondary-600">
                  <cfg.icon className="h-4.5 w-4.5" />
                </span>
                <div className="flex-1">
                  <p className="text-sm text-slate-700">{n.text}</p>
                  <p className="mt-1 text-xs text-slate-400">{n.time}</p>
                </div>
                <Badge tone={cfg.tone}>{cfg.label}</Badge>
              </div>
            );
          })}
        </Card>
      )}
      <p className="mt-4 text-center text-xs text-slate-400">
        Preview notifications — fictional sample activity, nothing is live.
      </p>
    </DonorLayout>
  );
}
