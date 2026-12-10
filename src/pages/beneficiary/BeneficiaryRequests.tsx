import { useMemo, useState } from 'react';
import { Search, Eye, FileText, Plus } from 'lucide-react';
import { BeneficiaryLayout } from './BeneficiaryLayout';
import { useBeneficiaryRequests } from './BeneficiaryRequestContext';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { LinkButton, Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { EmptyState } from '@/components/ui/EmptyState';
import type { RequestStatus } from '@/types';
type Filter = 'all' | RequestStatus;

const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'draft', label: 'Draft' },
  { id: 'pending', label: 'Pending Review' },
  { id: 'approved', label: 'Approved' },
  { id: 'closed', label: 'Closed' },
];

export function BeneficiaryRequests() {
  const { requests } = useBeneficiaryRequests();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = useMemo(() => {
    return requests.filter((r) => {
      const matchesQuery =
        !query.trim() ||
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.category.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = filter === 'all' || r.status === filter;
      return matchesQuery && matchesFilter;
    });
  }, [requests, query, filter]);

  return (
    <BeneficiaryLayout title="My Requests">
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="sm:w-72">
            <Input
              label="Search"
              placeholder="Try 'electricity' or 'rent'..."
              icon={<Search className="h-4.5 w-4.5" />}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <LinkButton to="/beneficiary/create" icon={<Plus className="h-4 w-4" />} className="flex-shrink-0">
            Create New Request
          </LinkButton>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                filter === f.id
                  ? 'bg-primary-600 text-white shadow-sm shadow-primary-600/25'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 hover:ring-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<FileText className="h-7 w-7" />}
            title={requests.length === 0 ? 'No requests yet' : 'No matching requests'}
            description={
              requests.length === 0
                ? 'When you need help with a bill, create your first request and submit it for review.'
                : 'Try a different search term or clear the status filter to see more of your requests.'
            }
            action={
              requests.length === 0 ? (
                <LinkButton to="/beneficiary/create" icon={<Plus className="h-4 w-4" />}>
                  Submit your first request
                </LinkButton>
              ) : (
                <Button
                  variant="outline"
                  onClick={() => {
                    setQuery('');
                    setFilter('all');
                  }}
                >
                  Clear filters
                </Button>
              )
            }
          />
        ) : (
          <>
            {/* Mobile: cards */}
            <div className="space-y-3 md:hidden">
              {filtered.map((r) => (
                <Card key={r.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{r.title}</p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {r.category} · ₹{Number(r.amount).toLocaleString('en-IN')} · {r.createdAt}
                      </p>
                    </div>
                    <StatusBadge status={r.status} />
                  </div>
                  <div className="mt-3 flex justify-end">
                    <LinkButton to={`/beneficiary/requests/${r.id}`} variant="outline" size="sm" icon={<Eye className="h-3.5 w-3.5" />}>
                      View Details
                    </LinkButton>
                  </div>
                </Card>
              ))}
            </div>

            {/* Desktop: table */}
            <Card className="hidden overflow-hidden md:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
                    <th className="px-6 py-3.5 font-medium">Request</th>
                    <th className="px-4 py-3.5 font-medium">Category</th>
                    <th className="px-4 py-3.5 font-medium">Amount</th>
                    <th className="px-4 py-3.5 font-medium">Submitted</th>
                    <th className="px-4 py-3.5 font-medium">Status</th>
                    <th className="px-6 py-3.5" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((r) => (
                    <tr key={r.id} className="transition-colors hover:bg-slate-50/60">
                      <td className="px-6 py-4 font-medium text-slate-900">{r.title}</td>
                      <td className="px-4 py-4 text-slate-500">{r.category}</td>
                      <td className="px-4 py-4 font-semibold text-slate-900">₹{Number(r.amount).toLocaleString('en-IN')}</td>
                      <td className="px-4 py-4 text-slate-500">{r.createdAt}</td>
                      <td className="px-4 py-4">
                        <StatusBadge status={r.status} />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <LinkButton to={`/beneficiary/requests/${r.id}`} variant="outline" size="sm" icon={<Eye className="h-3.5 w-3.5" />}>
                          View Details
                        </LinkButton>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </>
        )}
      </div>
    </BeneficiaryLayout>
  );
}
