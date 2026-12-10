import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Wallet,
  CalendarDays,
  Tag,
  MapPin,
  FileText,
  FileImage,
  Loader2,
  CheckCircle2,
  ThumbsDown,
  MessageSquarePlus,
  Info,
} from 'lucide-react';
import { AdminLayout } from './AdminLayout';
import { ADMIN_REQUESTS, ADMIN_DOCUMENTS, beneficiaryFullName } from '@/data/adminData';
import { Card, CardBody, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button, LinkButton } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { EmptyState } from '@/components/ui/EmptyState';
import { Badge } from '@/components/ui/Badge';
import type { AdminDecision } from '@/data/adminData';

type Action = AdminDecision;
type Status = 'idle' | 'loading' | 'done';

const ACTION_LABELS: Record<Action, string> = {
  approved: 'Approved for visibility',
  rejected: 'Rejected',
  'more-info': 'More information requested',
};

export function AdminRequestReview() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const request = useMemo(() => ADMIN_REQUESTS.find((r) => r.id === id), [id]);

  const [notes, setNotes] = useState('');
  const [noteError, setNoteError] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [action, setAction] = useState<Action | null>(null);

  if (!request) {
    return (
      <AdminLayout>
        <EmptyState
          icon={<FileText className="h-7 w-7" />}
          title="Request not found"
          description="This sample request could not be found in the preview data."
          action={<LinkButton to="/admin/requests">Back to Manage Requests</LinkButton>}
        />
      </AdminLayout>
    );
  }

  const docs = ADMIN_DOCUMENTS[request.id] ?? [];

  const handleAction = (chosen: Action) => {
    if (chosen === 'more-info' && !notes.trim()) {
      setNoteError(true);
      return;
    }
    setNoteError(false);
    setAction(chosen);
    setStatus('loading');
    window.setTimeout(() => setStatus('done'), 1100);
  };

  if (status === 'done' && action) {
    return (
      <AdminLayout>
        <Card className="mx-auto max-w-lg p-8 text-center animate-scale-in">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <h2 className="mt-4 text-xl font-bold text-slate-900">
            {ACTION_LABELS[action]} (preview)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            In the finished product, this decision would be recorded securely and the request
            status would update across the platform. Nothing is stored here, and no request is
            genuinely verified.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
            <Button onClick={() => navigate('/admin/requests')}>Back to Manage Requests</Button>
            <Button
              variant="outline"
              onClick={() => {
                setStatus('idle');
                setAction(null);
                setNotes('');
              }}
            >
              Review again
            </Button>
          </div>
        </Card>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="mx-auto max-w-3xl space-y-4">
        <button
          onClick={() => navigate('/admin/requests')}
          className="inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-800"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Manage Requests
        </button>

        {/* Summary */}
        <Card>
          <CardBody className="pt-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="slate">{request.category}</Badge>
                  <StatusBadge status={request.status} />
                </div>
                <h2 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">{request.title}</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Beneficiary: <span className="font-medium text-slate-700">{beneficiaryFullName(request)}</span>{' '}
                  (admin-only view)
                </p>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4 text-slate-400" /> Submitted {request.createdAt}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-400" /> {request.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                  <Wallet className="h-4 w-4 text-primary-600" /> Requested amount
                </p>
                <p className="mt-1 text-lg font-bold text-slate-900">${request.amount.toLocaleString()}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                  <Tag className="h-4 w-4 text-secondary-600" /> Category
                </p>
                <p className="mt-1 text-lg font-bold text-slate-900">{request.category}</p>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="text-sm font-semibold text-slate-900">Full request description</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{request.story}</p>
            </div>
          </CardBody>
        </Card>

        {/* Documents */}
        <Card>
          <CardHeader>
            <CardTitle>Supporting documents</CardTitle>
            <p className="mt-1 text-xs text-slate-400">
              Demo previews only — fictional files, not real documents.
            </p>
          </CardHeader>
          <CardBody>
            {docs.length === 0 ? (
              <p className="text-sm text-slate-500">No documents attached to this preview request.</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {docs.map((d) => (
                  <div
                    key={d.name}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3"
                  >
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-white text-slate-400 shadow-sm ring-1 ring-slate-200">
                      <FileImage className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">{d.name}</p>
                      <p className="text-xs text-slate-500">
                        {d.type} · {d.pages} page{d.pages === 1 ? '' : 's'} · demo preview
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>

        {/* Review actions */}
        <Card>
          <CardHeader>
            <CardTitle>Admin review</CardTitle>
            <p className="mt-1 text-xs text-slate-400">
              Prototype actions — no decision is recorded or communicated to anyone.
            </p>
          </CardHeader>
          <CardBody className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Review notes</label>
              <textarea
                rows={4}
                placeholder="Add context for this decision (required when requesting more information)..."
                value={notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                  setNoteError(false);
                }}
                className={`block w-full resize-none rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition-colors focus:outline-none focus:ring-2 ${
                  noteError
                    ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-300 focus:border-primary-500 focus:ring-primary-500/20'
                }`}
              />
              {noteError && (
                <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
                  Please add a note explaining what information is needed.
                </p>
              )}
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              <Button
                icon={<ThumbsDown className="h-4 w-4" />}
                variant="outline"
                className="text-rose-600 hover:border-rose-200 hover:bg-rose-50"
                disabled={status !== 'idle'}
                onClick={() => handleAction('rejected')}
              >
                {status === 'loading' && action === 'rejected' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  'Reject'
                )}
              </Button>
              <Button
                icon={<MessageSquarePlus className="h-4 w-4" />}
                variant="outline"
                disabled={status !== 'idle'}
                onClick={() => handleAction('more-info')}
              >
                {status === 'loading' && action === 'more-info' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  'Request More Info'
                )}
              </Button>
              <Button
                icon={<CheckCircle2 className="h-4 w-4" />}
                disabled={status !== 'idle'}
                onClick={() => handleAction('approved')}
              >
                {status === 'loading' && action === 'approved' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  'Approve'
                )}
              </Button>
            </div>

            <p className="flex items-start gap-2 text-xs text-slate-400">
              <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
              Approval in this preview means “cleared for visibility” in the intended workflow — it
              is not a claim that any request or document is genuine.
            </p>
          </CardBody>
        </Card>

        <div className="text-center">
          <Link
            to="/admin/requests"
            className="text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
          >
            Back to all requests
          </Link>
        </div>
      </div>
    </AdminLayout>
  );
}
