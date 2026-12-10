import { useMemo } from 'react';
import { BarChart3 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import type { PledgeRecord } from './DonorContext';

interface MonthBucket {
  label: string;
  amount: number;
  pledgedCount: number;
  interestCount: number;
}

interface SupportGraphProps {
  records: PledgeRecord[];
}

function buildBuckets(records: PledgeRecord[]): MonthBucket[] {
  const now = new Date();
  const buckets: MonthBucket[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    buckets.push({
      label: d.toLocaleString('en-IN', { month: 'short' }),
      amount: 0,
      pledgedCount: 0,
      interestCount: 0,
    });
  }

  const firstMonth = new Date(now.getFullYear(), now.getMonth() - 5, 1);
  for (const r of records) {
    const d = new Date(`${r.date}T00:00:00`);
    if (Number.isNaN(d.getTime()) || d < firstMonth) continue;
    const idx = (d.getFullYear() - firstMonth.getFullYear()) * 12 + (d.getMonth() - firstMonth.getMonth());
    const bucket = buckets[idx];
    if (!bucket) continue;
    if (r.status === 'interest-only' || r.amount <= 0) {
      bucket.interestCount += 1;
    } else {
      bucket.amount += r.amount;
      bucket.pledgedCount += 1;
    }
  }
  return buckets;
}

const W = 600;
const H = 240;
const PAD_BOTTOM = 32;
const PAD_TOP = 24;
const MAX_BAR = H - PAD_BOTTOM - PAD_TOP;

export function SupportGraph({ records }: SupportGraphProps) {
  const buckets = useMemo(() => buildBuckets(records), [records]);
  const total = buckets.reduce((s, b) => s + b.amount, 0);
  const max = Math.max(...buckets.map((b) => b.amount), 1);
  const barW = W / buckets.length;
  const barInner = barW * 0.5;

  return (
    <Card className="p-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <BarChart3 className="h-5 w-5 text-primary-600" />
            Monthly Support
          </h3>
          <p className="text-sm text-slate-500">Demo pledged amounts per month, last 6 months (₹)</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-primary-500" /> Pledged amount
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-secondary-400" /> Interest only (no amount)
          </span>
        </div>
      </div>

      {total === 0 ? (
        <div className="mt-4">
          <EmptyState
            icon={<BarChart3 className="h-7 w-7" />}
            title="No pledged amounts yet"
            description="When a demo pledge with an amount exists, its monthly total will appear here. Expressing interest alone does not add an amount."
          />
        </div>
      ) : (
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Bar chart of demo pledged amounts per month over the last six months"
          className="mt-6 h-56 w-full sm:h-64"
        >
          {buckets.map((b, i) => {
            const h = b.amount > 0 ? Math.max((b.amount / max) * MAX_BAR, 6) : 0;
            const x = i * barW + (barW - barInner) / 2;
            const y = H - PAD_BOTTOM - h;
            return (
              <g key={b.label + i}>
                {b.amount > 0 ? (
                  <>
                    <rect x={x} y={y} width={barInner} height={h} rx={6} className="fill-primary-500" />
                    <title>
                      {`${b.label}: ₹${b.amount.toLocaleString('en-IN')} pledged across ${b.pledgedCount} request${b.pledgedCount === 1 ? '' : 's'}`}
                    </title>
                  </>
                ) : (
                  <>
                    <rect x={x} y={H - PAD_BOTTOM - 6} width={barInner} height={6} rx={3} className="fill-slate-100" />
                    <title>{`${b.label}: no pledged amount`}</title>
                  </>
                )}
                {b.amount > 0 && (
                  <text x={x + barInner / 2} y={y - 6} textAnchor="middle" className="fill-slate-500 text-[11px] font-medium">
                    ₹{b.amount.toLocaleString('en-IN')}
                  </text>
                )}
                {b.interestCount > 0 && b.amount === 0 && (
                  <circle cx={x + barInner / 2} cy={H - PAD_BOTTOM - 12} r={4} className="fill-secondary-400">
                    <title>
                      {`${b.label}: ${b.interestCount} interest-only action${b.interestCount === 1 ? '' : 's'} — no pledged amount`}
                    </title>
                  </circle>
                )}
                {b.interestCount > 1 && b.amount > 0 && (
                  <text x={x + barInner / 2} y={H - PAD_BOTTOM - 14} textAnchor="middle" className="fill-secondary-400 text-[10px]">
                    +{b.interestCount} interest
                  </text>
                )}
                <text x={x + barInner / 2} y={H - 10} textAnchor="middle" className="fill-slate-500 text-[11px]">
                  {b.label}
                </text>
              </g>
            );
          })}
        </svg>
      )}

      <p className="mt-4 text-xs leading-relaxed text-slate-400">
        Preview only — amounts are fictional demo pledges, not donations. Expressing interest moves no money and never
        appears as a pledged amount here.
      </p>
    </Card>
  );
}
