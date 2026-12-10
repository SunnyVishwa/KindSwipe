import { MapPin, Clock } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Button } from '@/components/ui/Button';
import type { BillRequest } from '@/types';

interface BillRequestCardProps {
  request: BillRequest;
  action?: {
    label: string;
    onClick?: () => void;
    disabled?: boolean;
  };
  children?: React.ReactNode;
}

const STATUS_STYLES: Record<string, { tone: 'teal' | 'blue' | 'amber' | 'rose' | 'green' | 'slate'; label: string }> = {
  pending: { tone: 'amber', label: 'Awaiting review' },
  approved: { tone: 'teal', label: 'Approved' },
  'partially-funded': { tone: 'blue', label: 'Partially funded' },
  funded: { tone: 'green', label: 'Fully funded' },
  rejected: { tone: 'rose', label: 'Not approved' },
};

export function BillRequestCard({ request, action, children }: BillRequestCardProps) {
  const status = STATUS_STYLES[request.status];
  const remaining = Math.max(0, request.amount - request.amountFunded);

  return (
    <Card hoverable className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3 p-5">
        <div className="flex items-center gap-3">
          <Avatar initials={request.avatarInitials} />
          <div>
            <p className="text-sm font-semibold text-slate-900">{request.firstName}</p>
            <p className="flex items-center gap-1 text-xs text-slate-500">
              <MapPin className="h-3 w-3" /> {request.location}
            </p>
          </div>
        </div>
        <Badge tone={status.tone}>{status.label}</Badge>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5">
        <div className="mb-1.5 flex items-center gap-2">
          <Badge tone="slate">{request.category}</Badge>
        </div>
        <h3 className="mb-2 text-base font-semibold leading-snug text-slate-900">{request.title}</h3>
        <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-slate-500">{request.story}</p>

        <div className="mt-auto">
          <div className="mb-1.5 flex items-baseline justify-between text-sm">
            <span className="font-semibold text-slate-900">
              ${request.amountFunded.toLocaleString()}
              <span className="font-normal text-slate-400"> of ${request.amount.toLocaleString()}</span>
            </span>
            <span className="text-xs font-medium text-slate-500">
              ${remaining.toLocaleString()} to go
            </span>
          </div>
          <ProgressBar value={request.amountFunded} max={request.amount} />
          <div className="mt-3 flex items-center justify-between">
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Clock className="h-3 w-3" /> Posted {request.createdAt}
            </span>
            {action && (
              <Button
                size="sm"
                variant={request.status === 'funded' ? 'outline' : 'primary'}
                disabled={action.disabled}
                onClick={action.onClick}
              >
                {action.label}
              </Button>
            )}
          </div>
          {children}
        </div>
      </div>
    </Card>
  );
}
