import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Wallet,
  CalendarDays,
  MapPin,
  FileText,
  FileCheck2,
  FileClock,
  FileX2,
  MessageSquare,
  Pencil,
  Undo2,
  Loader2,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { BeneficiaryLayout } from './BeneficiaryLayout';
import { useBeneficiaryRequests } from './BeneficiaryRequestContext';
import { Card, CardBody, CardHeader, CardTitle } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { Badge } from '@/components/ui/Badge';
import { Button, LinkButton } from '@/components/ui/Button';
import type { RequestStatus } from '@/types';

const TIMELINE: Array<{
  keys: RequestStatus[];
  label: string;
  description: string;
}> = [
  { keys: ['draft', 'pending'], label: 'Submitted', description: 'Your request was created and is in the review pipeline.' },
  { keys: ['pending'], label: 'Pending review', description: 'A reviewer is checking the details of your request.' },
  { keys: ['approved'], label: 'Approved', description: 'The request is cleared to be visible to donors. Approval is not a guarantee of support.' },
  { keys: ['partially-funded', 'funded'], label: 'Receiving support', description: 'Donors have started supporting this request.' },
  { keys: ['funded', 'closed'], label: 'Resolved', description: 'The request was fully supported or otherwise closed.' },
];

const STEP_INDEX: Record<RequestStatus, number> = {
  draft: 0,
  pending: 1,
  approved: 2,
  'partially-funded': 3,
  funded: 4,
  rejected: 2,
  closed: 4,
};

const DOC_META = {
  received: { icon: FileCheck2, tone: 'green' as const, label: 'Received' },
  pending: { icon: FileClock, tone: 'amber' as const, label: 'Awaiting upload' },
  'not-required': { icon: FileX2, tone: 'slate' as const, label: 'Not required' },
};

export function BeneficiaryRequestDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { requests, withdrawRequest } = useBeneficiaryRequests();
  const request = useMemo(() => requests.find((r) => r.id === id), [requests, id]);

  const [confirmingWithdraw, setConfirmingWithdraw] = useState(false);
  const [withdrawing, setWithdrawing] = useState(false);
  const [withdrawn, setWithdrawn] = useState(false);

  if (withdrawn) {
    return (
      <BeneficiaryLayout>
        <Card className="mx-auto max-w-lg p-8 text-center animate-scale-in">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <h2 className="mt-4 text-xl font-bold text-slate-900">Request withdrawn (preview)</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            In the finished product the request would be removed from review and donor visibility.
            This prototype has now returned you to My Requests — reload to restore the sample data.
          </p>
          <div className="mt-6">
            <Button onClick={() => navigate('/beneficiary/requests')}>Back to My Requests</Button>
          </div>
        </Card>
      </BeneficiaryLayout>
    );
  }

  if (!request) {
    return (
      <BeneficiaryLayout>
        <EmptyState
          icon={<FileText className="h-7 w-7" />}
          title="Request not found"
          description="This sample request could not be found in the preview data. It may have been a draft that was reset when the page reloaded."
          action={<LinkButton to="/beneficiary/requests">Back to My Requests</LinkButton>}
        />
      </BeneficiaryLayout>
    );
  }

  const isDraft = request.status === 'draft';
  const currentStep = STEP_INDEX[request.status];

  const handleWithdraw = () => {
    setWithdrawing(true);
    window.setTimeout(() => {
      withdrawRequest(request.id);
      setWithdrawing(false);
      setWithdrawn(true);
    }, 900);
  };

  return (
    <BeneficiaryLayout>
      <div className="mx-auto max-w-3xl space-y-4">
        <button
          onClick={() => navigate('/beneficiary/requests')}
          className="inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-800"
        >
          <ArrowLeft className="h-4 w-4" /> Back to My Requests
        </button>

        {/* Summary */}
        <Card>
          <CardBody className="pt-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <Badge tone="slate">{request.category}</Badge>
                <h2 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">{request.title}</h2>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4 text-slate-400" /> Submitted {request.createdAt}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-400" /> {request.location}
                  </span>
                </div>
              </div>
              <StatusBadge status={request.status} />
            </div>

            <div className="mt-6 rounded-xl bg-slate-50 p-4">
              <div className="flex items-baseline justify-between">
                <span className="flex items-center gap-2 text-sm font-medium text-slate-600">
                  <Wallet className="h-4 w-4 text-primary-600" /> Requested amount
                </span>
                <span className="text-lg font-bold text-slate-900">
                  ₹{request.amount.toLocaleString('en-IN')}
                </span>
              </div>
              <ProgressBar value={request.amountFunded} max={request.amount} className="mt-3" />
              <p className="mt-2 text-xs text-slate-400">
                ₹{request.amountFunded.toLocaleString('en-IN')} pledged in this preview — sample
                data only, no real support has been given.
              </p>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-slate-900">Description</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{request.story}</p>
            </div>

            {/* Edit / withdraw */}
            <div className="mt-6 flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row">
              {isDraft ? (
                <Button
                  variant="outline"
                  size="sm"
                  icon={<Pencil className="h-3.5 w-3.5" />}
                  onClick={() => navigate('/beneficiary/create')}
                >
                  Edit draft
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  icon={<Pencil className="h-3.5 w-3.5" />}
                  onClick={() => navigate('/beneficiary/create')}
                >
                  Edit (opens form preview)
                </Button>
              )}
              {(request.status === 'draft' || request.status === 'pending' || request.status === 'approved') && (
                <Button
                  variant="outline"
                  size="sm"
                  icon={<Undo2 className="h-3.5 w-3.5" />}
                  className="text-rose-600 hover:border-rose-200 hover:bg-rose-50"
                  onClick={() => setConfirmingWithdraw(true)}
                >
                  Withdraw request
                </Button>
              )}
            </div>
          </CardBody>
        </Card>

        {/* Status timeline */}
        <Card>
          <CardHeader>
            <CardTitle>Status timeline</CardTitle>
          </CardHeader>
          <CardBody>
            <ol className="relative space-y-6 border-l border-slate-200 pl-6">
              {TIMELINE.map((step, i) => {
                const reached = i <= currentStep && request.status !== 'rejected';
                const isCurrent = step.keys.includes(request.status);
                return (
                  <li key={step.label} className="relative">
                    <span
                      className={`absolute -left-[1.72rem] flex h-5 w-5 items-center justify-center rounded-full ring-4 ring-white ${
                        reached ? 'bg-primary-600' : 'bg-slate-200'
                      }`}
                    >
                      {reached && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                    </span>
                    <p className={`text-sm font-semibold ${reached ? 'text-slate-900' : 'text-slate-400'}`}>
                      {step.label}
                      {isCurrent && <Badge tone="teal" className="ml-2">Current</Badge>}
                    </p>
                    <p className={`mt-0.5 text-xs leading-relaxed ${reached ? 'text-slate-500' : 'text-slate-400'}`}>
                      {step.description}
                    </p>
                  </li>
                );
              })}
            </ol>
            {request.status === 'rejected' && (
              <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-xs text-rose-700">
                This preview request shows the Rejected state. Nothing was actually reviewed, and a
                rejection here is fictional sample data.
              </p>
            )}
            {isDraft && (
              <p className="mt-4 rounded-xl bg-slate-100 px-4 py-3 text-xs text-slate-600">
                This request is a draft. Submit it from the edit form when you are ready for review.
              </p>
            )}
          </CardBody>
        </Card>

        {/* Review notes */}
        {request.reviewNotes.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-4.5 w-4.5 text-primary-600" /> Review notes
              </CardTitle>
            </CardHeader>
            <CardBody>
              <ul className="space-y-2">
                {request.reviewNotes.map((n, i) => (
                  <li key={i} className="rounded-xl bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-600">
                    {n}
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        )}

        {/* Documents */}
        <Card>
          <CardHeader>
            <CardTitle>Supporting documents</CardTitle>
            <p className="mt-1 text-xs text-slate-400">
              Visible only to you and authorised reviewers in the finished product — never to
              donors or the public.
            </p>
          </CardHeader>
          <CardBody>
            {request.documents.length === 0 ? (
              <p className="text-sm text-slate-500">No documents attached to this request yet.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {request.documents.map((d) => {
                  const meta = DOC_META[d.status];
                  return (
                    <li key={d.name} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                      <span className="flex items-center gap-3 text-sm text-slate-700">
                        <meta.icon
                          className={`h-4.5 w-4.5 ${
                            d.status === 'received'
                              ? 'text-emerald-500'
                              : d.status === 'pending'
                                ? 'text-amber-500'
                                : 'text-slate-300'
                          }`}
                        />
                        {d.name}
                      </span>
                      <Badge tone={meta.tone}>{meta.label}</Badge>
                    </li>
                  );
                })}
              </ul>
            )}
            <p className="mt-4 flex items-start gap-2 text-xs text-slate-400">
              <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
              Uploads are visual only in this prototype — no files are stored or shared.
            </p>
          </CardBody>
        </Card>

        {/* Withdraw confirmation */}
        {confirmingWithdraw && (
          <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
            <div className="absolute inset-0 bg-slate-900/40 animate-fade-in" onClick={() => setConfirmingWithdraw(false)} />
            <Card className="relative w-full max-w-md p-6 animate-scale-in">
              <h3 className="text-lg font-bold text-slate-900">Withdraw this request?</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                “{request.title}” would be removed from review. In this prototype the change only
                lasts until the page reloads.
              </p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row-reverse">
                <Button
                  variant="outline"
                  className="text-rose-600 hover:border-rose-200 hover:bg-rose-50"
                  fullWidth
                  disabled={withdrawing}
                  onClick={handleWithdraw}
                >
                  {withdrawing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Withdrawing...
                    </>
                  ) : (
                    'Yes, withdraw'
                  )}
                </Button>
                <Button variant="ghost" fullWidth onClick={() => setConfirmingWithdraw(false)}>
                  Keep request
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </BeneficiaryLayout>
  );
}
