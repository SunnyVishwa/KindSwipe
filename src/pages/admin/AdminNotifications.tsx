import { Bell, FileCheck, Users, Sparkles } from 'lucide-react';
import { AdminLayout } from './AdminLayout';
import { ADMIN_ACTIVITY } from '@/data/adminData';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';

const KIND_CONFIG = {
  review: { icon: FileCheck, tone: 'amber' as const, label: 'Review' },
  user: { icon: Users, tone: 'blue' as const, label: 'Users' },
  system: { icon: Sparkles, tone: 'slate' as const, label: 'System' },
};

export function AdminNotifications() {
  return (
    <AdminLayout title="Notifications">
      {ADMIN_ACTIVITY.length === 0 ? (
        <EmptyState
          icon={<Bell className="h-7 w-7" />}
          title="No notifications yet"
          description="Platform events will appear here in the finished product."
        />
      ) : (
        <Card className="divide-y divide-slate-100">
          {ADMIN_ACTIVITY.map((n) => {
            const cfg = KIND_CONFIG[n.kind];
            return (
              <div key={n.id} className="flex items-start gap-4 p-5 first:rounded-2xl hover:bg-slate-50/60">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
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
    </AdminLayout>
  );
}
