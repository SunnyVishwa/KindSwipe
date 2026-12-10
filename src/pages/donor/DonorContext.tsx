import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

export interface DonorActivityItem {
  id: string;
  text: string;
  time: string;
  kind: 'interest' | 'status' | 'system';
}

/**
 * Demo pledge records. `amount` is a fictional pledged figure in ₹ —
 * interest-only records carry no amount, and `completed` marks records
 * explicitly marked as completed in the demo data (never real donations).
 */
export type PledgeStatus = 'active' | 'completed' | 'interest-only';

export interface PledgeRecord {
  requestId: string;
  amount: number;
  date: string;
  status: PledgeStatus;
}

interface DonorState {
  pledges: string[];
  records: PledgeRecord[];
  activity: DonorActivityItem[];
  expressInterest: (id: string, title: string) => void;
  pass: (id: string) => void;
}

const DonorContext = createContext<DonorState | null>(null);

const SEED_RECORDS: PledgeRecord[] = [
  { requestId: 'req-002', amount: 2000, date: '2026-12-03', status: 'active' },
  { requestId: 'req-004', amount: 1500, date: '2026-09-18', status: 'completed' },
  { requestId: 'req-005', amount: 800, date: '2026-11-20', status: 'active' },
];

const SEED_ACTIVITY: DonorActivityItem[] = [
  {
    id: 'a1',
    text: 'You expressed interest in “Winter heating bill for a senior household”',
    time: '2 days ago',
    kind: 'interest',
  },
  {
    id: 'a2',
    text: 'You expressed interest in “Electricity bill after a medical leave”',
    time: '5 days ago',
    kind: 'interest',
  },
  {
    id: 'a3',
    text: 'Welcome to KindSwipe! Browse discovery to find requests you care about.',
    time: '1 week ago',
    kind: 'system',
  },
];

export function DonorProvider({ children }: { children: ReactNode }) {
  const [records, setRecords] = useState<PledgeRecord[]>(SEED_RECORDS);
  const [activity, setActivity] = useState<DonorActivityItem[]>(SEED_ACTIVITY);

  const expressInterest = useCallback((id: string, title: string) => {
    setRecords((prev) => {
      if (prev.some((r) => r.requestId === id)) return prev;
      return [
        ...prev,
        // Expressing interest records intent only — no pledged amount.
        { requestId: id, amount: 0, date: new Date().toISOString().slice(0, 10), status: 'interest-only' as const },
      ];
    });
    setActivity((prev) => [
      { id: `a-${id}-${Date.now()}`, text: `You expressed interest in “${title}”`, time: 'Just now', kind: 'interest' },
      ...prev,
    ]);
  }, []);

  const pass = useCallback((id: string) => {
    setRecords((prev) => prev.filter((r) => r.requestId !== id));
  }, []);

  const value = useMemo(
    () => ({
      pledges: records.map((r) => r.requestId),
      records,
      activity,
      expressInterest,
      pass,
    }),
    [records, activity, expressInterest, pass]
  );

  return <DonorContext.Provider value={value}>{children}</DonorContext.Provider>;
}

export function useDonor(): DonorState {
  const ctx = useContext(DonorContext);
  if (!ctx) {
    throw new Error('useDonor must be used within DonorProvider');
  }
  return ctx;
}
