import { useMemo, useState } from 'react';
import {
  Search,
  MapPin,
  Wallet,
  RotateCcw,
  Info,
  Heart,
  CalendarDays,
  SlidersHorizontal,
} from 'lucide-react';
import { DonorLayout } from './DonorLayout';
import { useDonor } from './DonorContext';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { EmptyState } from '@/components/ui/EmptyState';
import { BILL_REQUESTS } from '@/data/mockData';
import type { BillRequest } from '@/types';

const CATEGORY_FILTERS = ['All Categories', 'Medical', 'Education', 'Electricity / Utility', 'Emergency', 'Other'] as const;
type CategoryFilter = (typeof CATEGORY_FILTERS)[number];

const CATEGORY_MATCH: Record<Exclude<CategoryFilter, 'All Categories'>, string[]> = {
  Medical: ['Medical'],
  Education: ['Education'],
  'Electricity / Utility': ['Electricity/Utility'],
  Emergency: ['Emergency'],
  Other: ['Other'],
};

const CITIES = ['All cities', 'Mumbai', 'Delhi', 'Bengaluru', 'Pune', 'Chennai', 'Hyderabad'];

const AMOUNT_RANGES = [
  { id: 'all', label: 'Any amount', min: 0, max: Infinity },
  { id: 'under-5000', label: 'Under ₹5,000', min: 0, max: 5000 },
  { id: '5000-10000', label: '₹5,000 – ₹10,000', min: 5000, max: 10000 },
  { id: '10000-25000', label: '₹10,000 – ₹25,000', min: 10000, max: 25000 },
  { id: 'above-25000', label: 'Above ₹25,000', min: 25000, max: Infinity },
] as const;

type AmountRangeId = (typeof AMOUNT_RANGES)[number]['id'];
type SortId = 'newest' | 'amount-high' | 'amount-low';

const SORTS: Array<{ id: SortId; label: string }> = [
  { id: 'newest', label: 'Newest first' },
  { id: 'amount-high', label: 'Amount: high to low' },
  { id: 'amount-low', label: 'Amount: low to high' },
];

const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;

function DiscoverCard({ request, interested, onInterested }: { request: BillRequest; interested: boolean; onInterested: () => void }) {
  return (
    <Card hoverable className="flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <Badge tone="slate">{request.category}</Badge>
        {interested && <Badge tone="blue">In your pledges</Badge>}
      </div>
      <h3 className="mt-3 text-base font-bold leading-snug text-slate-900">{request.title}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-500">{request.story}</p>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-slate-400" /> {request.location}
        </span>
        <span className="flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5 text-slate-400" /> {request.createdAt}
        </span>
      </div>
      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
            <Wallet className="h-4 w-4 text-primary-600" /> {rupees(request.amount)}
          </span>
          <StatusBadge status={request.status} />
        </div>
        <Button
          variant={interested ? 'outline' : 'primary'}
          size="sm"
          fullWidth
          className="mt-3"
          icon={<Heart className="h-4 w-4" />}
          onClick={onInterested}
        >
          {interested ? 'In your pledges' : 'Express interest'}
        </Button>
      </div>
    </Card>
  );
}

export function DonorDiscover() {
  const { pledges, expressInterest } = useDonor();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All Categories');
  const [city, setCity] = useState('All cities');
  const [amountRange, setAmountRange] = useState<AmountRangeId>('all');
  const [sort, setSort] = useState<SortId>('newest');

  const filtersActive =
    query.trim() !== '' ||
    category !== 'All Categories' ||
    city !== 'All cities' ||
    amountRange !== 'all' ||
    sort !== 'newest';

  const results = useMemo(() => {
    const range = AMOUNT_RANGES.find((r) => r.id === amountRange) ?? AMOUNT_RANGES[0];
    const matched = BILL_REQUESTS.filter((r) => {
      // Donor discovery is intended to show only approved requests.
      if (r.status !== 'approved' && r.status !== 'partially-funded' && r.status !== 'funded') return false;
      if (category !== 'All Categories' && !CATEGORY_MATCH[category].includes(r.category)) return false;
      if (city !== 'All cities' && r.location !== city) return false;
      if (r.amount < range.min || r.amount > range.max) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        if (!r.title.toLowerCase().includes(q) && !r.category.toLowerCase().includes(q)) return false;
      }
      return true;
    });
    return matched.sort((a, b) => {
      if (sort === 'amount-high') return b.amount - a.amount;
      if (sort === 'amount-low') return a.amount - b.amount;
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [query, category, city, amountRange, sort]);

  return (
    <DonorLayout title="Discover Requests">
      <div className="space-y-5">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-sm leading-relaxed text-slate-500">
            Explore assistance requests shared by the community. Filter by what matters to you and
            express interest in the ones you would like to support.
          </p>
        </div>

        {/* Search */}
        <div className="sm:w-96">
          <Input
            label="Search"
            placeholder="Search by title or category..."
            icon={<Search className="h-4.5 w-4.5" />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {/* Filters */}
        <Card className="p-5">
          <p className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <SlidersHorizontal className="h-4 w-4 text-secondary-600" /> Filters
          </p>

          <div className="mt-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORY_FILTERS.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                    category === c
                      ? 'bg-secondary-600 text-white shadow-sm shadow-secondary-600/25'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-500">Requested amount</label>
              <select
                value={amountRange}
                onChange={(e) => setAmountRange(e.target.value as AmountRangeId)}
                className="block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:border-secondary-500 focus:outline-none focus:ring-2 focus:ring-secondary-500/20"
              >
                {AMOUNT_RANGES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-500">General location</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:border-secondary-500 focus:outline-none focus:ring-2 focus:ring-secondary-500/20"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-500">Sort by</label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortId)}
                className="block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:border-secondary-500 focus:outline-none focus:ring-2 focus:ring-secondary-500/20"
              >
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filtersActive && (
            <button
              onClick={() => {
                setQuery('');
                setCategory('All Categories');
                setCity('All cities');
                setAmountRange('all');
                setSort('newest');
              }}
              className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-secondary-600 hover:text-secondary-700"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset all filters
            </button>
          )}
        </Card>

        {/* Results meta */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">
            {results.length} request{results.length === 1 ? '' : 's'} found
          </p>
          <p className="text-xs text-slate-400">Preview sample data</p>
        </div>

        {/* Results */}
        {results.length === 0 ? (
          <EmptyState
            icon={<Search className="h-7 w-7" />}
            title="No matching requests"
            description="Try a different search term or widen the filters to see more of the preview requests."
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setQuery('');
                  setCategory('All Categories');
                  setCity('All cities');
                  setAmountRange('all');
                }}
              >
                Reset filters
              </Button>
            }
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((r) => (
              <DiscoverCard
                key={r.id}
                request={r}
                interested={pledges.includes(r.id)}
                onInterested={() => expressInterest(r.id, r.title)}
              />
            ))}
          </div>
        )}

        <p className="flex items-start gap-2 text-xs text-slate-400">
          <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
          Preview sample data. Only general city is shown — no addresses, identities, or contact
          details. Only requests cleared through review appear here, and expressing interest does
          not transfer any money.
        </p>
      </div>
    </DonorLayout>
  );
}
