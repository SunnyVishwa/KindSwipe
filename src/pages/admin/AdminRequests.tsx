import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Eye, FileCheck } from 'lucide-react';
import { AdminLayout } from './AdminLayout';
import { ADMIN_REQUESTS, beneficiaryFullName } from '@/data/adminData';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button, LinkButton } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { EmptyState } from '@/components/ui/EmptyState';
import type { RequestStatus } from '@/types';

type Filter = 'all' | 'pending' | 'approved' | 'rejected';

const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: 'pending', label: 'Pending' },
  { id: 'approved', label: 'Approved' },
  { id: 'rejected', label: 'Rejected' },
  { id: 'all', label: 'All Requests' },
];

function matchesFilter(status: RequestStatus, filter: Filter): boolean {
  if (filter === 'pending') return status === 'pending';
  if (filter === 'approved') return ['approved', 'partially-funded', 'funded'].includes(status);
  if (filter === 'rejected') return status === 'rejected';
  return true;
}

export function AdminRequests() {
  const [searchParams] = useSearchParams();
  const initial = (searchParams.get('filter') as Filter) ?? 'all';
  const [filter, setFilter] = useState<Filter>(FILTERS.some((f) => f.id === initial) ? initial : 'all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () =>
      ADMIN_REQUESTS.filter((r) => {
        const matchesQuery =
          !query.trim() ||
          r.title.toLowerCase().includes(query.toLowerCase()) ||
          r.category.toLowerCase().includes(query.toLowerCase()) ||
          beneficiaryFullName(r).toLowerCase().includes(query.toLowerCase());
        return matchesQuery && matchesFilter(r.status, filter);
      }),
    [filter, query]
  );

  return (
    <AdminLayout title="Manage Requests">
      <div className="space-y-4">
        <div className="sm:w-72">
          <Input
            label="Search"
            placeholder="Title, beneficiary, or category..."
            icon={<Search className="h-4.5 w-4.5" />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                filter === f.id
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 hover:ring-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<FileCheck className="h-7 w-7" />}
            title="No matching requests"
            description="Try a different search term or status filter."
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                }}
              >
                Clear filters
              </Button>
            }
          />
        ) : (
          <>
            {/* Mobile cards */}
            <div className="space-y-3 md:hidden">
              {filtered.map((r) => (
                <Card key={r.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">{r.title}</p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {beneficiaryFullName(r)} · {r.category} · ${r.amount.toLocaleString()} · {r.createdAt}
                      </p>
                    </div>
                    <StatusBadge status={r.status} />
                  </div>
                  <div className="mt-3 flex justify-end">
                    <LinkButton to={`/admin/requests/${r.id}`} variant="outline" size="sm" icon={<Eye className="h-3.5 w-3.5" />}>
                      View Details
                    </LinkButton>
                  </div>
                </Card>
              ))}
            </div>

            {/* Desktop table */}
            <Card className="hidden overflow-hidden md:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
                    <th className="px-6 py-3.5 font-medium">Request</th>
                    <th className="px-4 py-3.5 font-medium">Beneficiary</th>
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
                      <td className="px-4 py-4 text-slate-500">{beneficiaryFullName(r)}</td>
                      <td className="px-4 py-4 text-slate-500">{r.category}</td>
                      <td className="px-4 py-4 font-semibold text-slate-900">${r.amount.toLocaleString()}</td>
                      <td className="px-4 py-4 text-slate-500">{r.createdAt}</td>
                      <td className="px-4 py-4">
                        <StatusBadge status={r.status} />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <LinkButton to={`/admin/requests/${r.id}`} variant="outline" size="sm" icon={<Eye className="h-3.5 w-3.5" />}>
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

        <p className="text-center text-xs text-slate-400">
          Beneficiary names are visible here for admin preview only — they are never shown on
          donor-facing pages. Review actions are visual prototypes and nothing is genuinely
          verified.
        </p>
      </div>
    </AdminLayout>
  );
}
