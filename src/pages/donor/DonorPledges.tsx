import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Search, Eye, HandCoins, ArrowLeft } from 'lucide-react';
import { DonorLayout } from './DonorLayout';
import { useDonor } from './DonorContext';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { LinkButton, Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { BILL_REQUESTS } from '@/data/mockData';
import type { BillRequest } from '@/types';

function PledgeRow({ request }: { request: BillRequest }) {
  return (
    <Card className="p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-slate-900">{request.title}</p>
            <StatusBadge status={request.status} />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {request.category} · ₹{Number(request.amount).toLocaleString('en-IN')} · Expressed interest {request.createdAt} · {request.location}
          </p>
        </div>
        <LinkButton to={`/donor/pledges/${request.id}`} variant="outline" size="sm" icon={<Eye className="h-3.5 w-3.5" />} className="flex-shrink-0">
          View Details
        </LinkButton>
      </div>
    </Card>
  );
}

export function DonorPledges() {
  const { pledges } = useDonor();
  const [query, setQuery] = useState('');

  const matched = useMemo(
    () =>
      BILL_REQUESTS.filter(
        (r) =>
          pledges.includes(r.id) &&
          (!query.trim() ||
            r.title.toLowerCase().includes(query.toLowerCase()) ||
            r.category.toLowerCase().includes(query.toLowerCase()))
      ),
    [pledges, query]
  );

  return (
    <DonorLayout title="My Pledges">
      <div className="space-y-4">
        {pledges.length > 0 && (
          <div className="sm:w-72">
            <Input
              label="Search pledges"
              placeholder="Try 'electricity' or 'rent'..."
              icon={<Search className="h-4.5 w-4.5" />}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        )}

        {pledges.length === 0 ? (
          <EmptyState
            icon={<HandCoins className="h-7 w-7" />}
            title="No pledges yet"
            description="When you swipe right or press Interested on a request in Discover, it will appear here so you can follow it."
            action={<LinkButton to="/donor/discover">Discover Requests</LinkButton>}
          />
        ) : matched.length === 0 ? (
          <EmptyState
            icon={<HandCoins className="h-7 w-7" />}
            title="No matching pledges"
            description="Try a different search term to find the request you're looking for."
            action={
              <Button variant="outline" onClick={() => setQuery('')}>
                Clear search
              </Button>
            }
          />
        ) : (
          <div className="space-y-3">
            {matched.map((r) => (
              <PledgeRow key={r.id} request={r} />
            ))}
          </div>
        )}

        <p className="flex items-start gap-2 text-xs text-slate-400">
          <ArrowLeft className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
          Pledges record your interest only — no donation has been made and no money has moved.
        </p>
      </div>
    </DonorLayout>
  );
}

export function DonorPledgeDetails() {
  const { id } = useParams<{ id: string }>();
  const request = useMemo(() => BILL_REQUESTS.find((r) => r.id === id), [id]);

  if (!request) {
    return (
      <DonorLayout>
        <EmptyState
          icon={<HandCoins className="h-7 w-7" />}
          title="Pledge not found"
          description="This sample pledge could not be found in the preview data."
          action={<LinkButton to="/donor/pledges">Back to My Pledges</LinkButton>}
        />
      </DonorLayout>
    );
  }

  return (
    <DonorLayout>
      <div className="mx-auto max-w-2xl space-y-4">
        <LinkButton to="/donor/pledges" variant="ghost" size="sm" icon={<ArrowLeft className="h-4 w-4" />}>
          Back to My Pledges
        </LinkButton>

        <Card>
          <div className="p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="slate">{request.category}</Badge>
                  <StatusBadge status={request.status} />
                  <Badge tone="blue">Pledge: interest expressed</Badge>
                </div>
                <h2 className="mt-2 text-xl font-bold text-slate-900">{request.title}</h2>
                <p className="mt-1 text-sm text-slate-500">
                  ₹{Number(request.amount).toLocaleString('en-IN')} requested · {request.location} · Submitted {request.createdAt}
                </p>
              </div>
              <StatusBadge status={request.status} />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{request.story}</p>
            <p className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-500">
              You expressed interest in this request on {request.createdAt} (preview). Donors do
              not see private details, no pledged amount is set by expressing interest, and no
              money moves. Pledge status updates with the request status shown above.
            </p>
          </div>
        </Card>
      </div>
    </DonorLayout>
  );
}
