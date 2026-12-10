import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { BillCategory, BillRequest, RequestDocument } from '@/types';

export interface BeneficiaryRequest extends BillRequest {
  documents: RequestDocument[];
  reviewNotes: string[];
}

interface NewRequestInput {
  title: string;
  category: BillCategory;
  amount: number;
  story: string;
  city: string;
  documents: RequestDocument[];
  asDraft: boolean;
}

interface BeneficiaryRequestState {
  requests: BeneficiaryRequest[];
  createRequest: (input: NewRequestInput) => string;
  withdrawRequest: (id: string) => void;
}

const BeneficiaryRequestContext = createContext<BeneficiaryRequestState | null>(null);

const mapWithExtras = (r: BillRequest, documents: RequestDocument[], reviewNotes: string[]): BeneficiaryRequest => ({
  ...r,
  documents,
  reviewNotes,
});

const SEED: BeneficiaryRequest[] = [
  mapWithExtras(
    {
      id: 'my-001',
      title: 'November electricity bill',
      category: 'Electricity/Utility',
      amount: 195,
      amountFunded: 140,
      story:
        'My utility bill was higher than expected after an unusually hot month, and I am asking for help covering the difference.',
      status: 'partially-funded',
      createdAt: '2026-11-28',
      location: 'Austin, TX',
      firstName: 'Amara',
      avatarInitials: 'AO',
    },
    [
      { name: 'electricity-bill-nov.pdf', status: 'received' },
      { name: 'photo-id-sample.png', status: 'not-required' },
    ],
    []
  ),
  mapWithExtras(
    {
      id: 'my-002',
      title: 'Prescription pickup for my mother',
      category: 'Medical',
      amount: 120,
      amountFunded: 0,
      story:
        'My mothers monthly prescription costs went up and I am short this cycle until I get paid.',
      status: 'pending',
      createdAt: '2026-12-04',
      location: 'Austin, TX',
      firstName: 'Amara',
      avatarInitials: 'AO',
    },
    [
      { name: 'pharmacy-invoice.pdf', status: 'received' },
      { name: 'proof-of-dependency.pdf', status: 'pending' },
    ],
    ['Sample reviewer note: please confirm the pharmacy invoice date matches the request period.']
  ),
  mapWithExtras(
    {
      id: 'my-003',
      title: 'December rent share',
      category: 'Rent',
      amount: 650,
      amountFunded: 0,
      story:
        'I am requesting help with my share of the rent this month after a reduction in shifts at work. I expect to be back to full hours in January.',
      status: 'pending',
      createdAt: '2026-12-05',
      location: 'Austin, TX',
      firstName: 'Amara',
      avatarInitials: 'AO',
    },
    [
      { name: 'rental-agreement.pdf', status: 'received' },
      { name: 'shift-reduction-letter.pdf', status: 'pending' },
    ],
    []
  ),
  mapWithExtras(
    {
      id: 'my-004',
      title: 'School tuition balance',
      category: 'Education',
      amount: 300,
      amountFunded: 300,
      story:
        'A short-term tuition balance for my daughters school was due earlier than expected. The community helped close it fully.',
      status: 'closed',
      createdAt: '2026-11-10',
      location: 'Austin, TX',
      firstName: 'Amara',
      avatarInitials: 'AO',
    },
    [{ name: 'tuition-statement.pdf', status: 'received' }],
    []
  ),
  mapWithExtras(
    {
      id: 'my-005',
      title: 'Emergency plumbing repair estimate',
      category: 'Emergency',
      amount: 240,
      amountFunded: 0,
      story:
        'A burst pipe was repaired by a neighbour but I still owe for the replacement parts and need help budgeting for the fix.',
      status: 'draft',
      createdAt: '2026-12-06',
      location: 'Austin, TX',
      firstName: 'Amara',
      avatarInitials: 'AO',
    },
    [],
    []
  ),
];

export function BeneficiaryRequestProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState<BeneficiaryRequest[]>(SEED);

  const createRequest = useCallback((input: NewRequestInput): string => {
    const id = `new-${Date.now()}`;
    const request: BeneficiaryRequest = {
      id,
      title: input.title.trim(),
      category: input.category,
      amount: input.amount,
      amountFunded: 0,
      story: input.story.trim(),
      status: input.asDraft ? 'draft' : 'pending',
      createdAt: new Date().toISOString().slice(0, 10),
      location: input.city.trim() || 'Austin, TX',
      firstName: 'Amara',
      avatarInitials: 'AO',
      documents: input.documents,
      reviewNotes: [],
    };
    setRequests((prev) => [request, ...prev]);
    return id;
  }, []);

  const withdrawRequest = useCallback((id: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const value = useMemo(
    () => ({ requests, createRequest, withdrawRequest }),
    [requests, createRequest, withdrawRequest]
  );

  return <BeneficiaryRequestContext.Provider value={value}>{children}</BeneficiaryRequestContext.Provider>;
}

export function useBeneficiaryRequests(): BeneficiaryRequestState {
  const ctx = useContext(BeneficiaryRequestContext);
  if (!ctx) {
    throw new Error('useBeneficiaryRequests must be used within BeneficiaryRequestProvider');
  }
  return ctx;
}
