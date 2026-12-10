import { Badge } from '@/components/ui/Badge';
import type { RequestStatus } from '@/types';

const STATUS_CONFIG: Record<
  RequestStatus,
  { tone: 'amber' | 'teal' | 'blue' | 'green' | 'rose' | 'slate'; label: string }
> = {
  draft: { tone: 'slate', label: 'Draft' },
  pending: { tone: 'amber', label: 'Pending Review' },
  approved: { tone: 'teal', label: 'Approved for visibility' },
  'partially-funded': { tone: 'blue', label: 'Partially supported' },
  funded: { tone: 'green', label: 'Fully supported' },
  rejected: { tone: 'rose', label: 'Not approved' },
  closed: { tone: 'slate', label: 'Closed' },
};

export function StatusBadge({ status }: { status: RequestStatus }) {
  const cfg = STATUS_CONFIG[status];
  return <Badge tone={cfg.tone}>{cfg.label}</Badge>;
}
