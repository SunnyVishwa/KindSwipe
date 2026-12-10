import { Bell, HandHeart, RefreshCw, Sparkles } from 'lucide-react';
import { BeneficiaryLayout } from './BeneficiaryLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { BENEFICIARY_NOTIFICATIONS } from '@/data/mockData';

const KIND_CONFIG = {
  support: { icon: HandHeart, tone: 'teal' as const, label: 'Support' },
  status: { icon: RefreshCw, tone: 'blue' as const, label: 'Status' },
  system: { icon: Sparkles, tone: 'slate' as const, label: 'System' },
};

export function BeneficiaryNotifications() {
  const hasNotifications = BENEFICIARY_NOTIFICATIONS.length > 0;

  return (
    <BeneficiaryLayout title="Notifications">
      {!hasNotifications ? (
        <EmptyState
          icon={<Bell className="h-7 w-7" />}
          title="No notifications yet"
          description="Updates about your requests and community support will appear here as features are implemented."
        />
      ) : (
        <Card className="divide-y divide-slate-100">
          {BENEFICIARY_NOTIFICATIONS.map((n) => {
            const cfg = KIND_CONFIG[n.kind];
            return (
              <div key={n.id} className="flex items-start gap-4 p-5 transition-colors first:rounded-2xl hover:bg-slate-50/60">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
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
    </BeneficiaryLayout>
  );
}
