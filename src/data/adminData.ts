import type { BillRequest, RequestStatus } from '@/types';

/**
 * Frontend-only admin placeholder data. All users, requests, and activity
 * are fictional samples for this design prototype. Nothing is reviewed,
 * verified, or funded.
 */

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Beneficiary' | 'Donor' | 'Admin';
  status: 'Active' | 'Suspended';
  joined: string;
  requests: number;
}

export const ADMIN_USERS: AdminUser[] = [
  { id: 'u1', name: 'Amara Osei', email: 'amara.osei@example.com', role: 'Beneficiary', status: 'Active', joined: '2026-11-12', requests: 4 },
  { id: 'u2', name: 'Daniel Reyes', email: 'daniel.reyes@example.com', role: 'Donor', status: 'Active', joined: '2026-11-15', requests: 0 },
  { id: 'u3', name: 'Maria Ramos', email: 'maria.ramos@example.com', role: 'Beneficiary', status: 'Active', joined: '2026-11-20', requests: 2 },
  { id: 'u4', name: 'James Alston', email: 'james.alston@example.com', role: 'Beneficiary', status: 'Active', joined: '2026-11-22', requests: 1 },
  { id: 'u5', name: 'Sofia Lindqvist', email: 'sofia.l@example.com', role: 'Donor', status: 'Active', joined: '2026-11-25', requests: 0 },
  { id: 'u6', name: 'Marcus Bell', email: 'marcus.bell@example.com', role: 'Beneficiary', status: 'Suspended', joined: '2026-11-28', requests: 1 },
  { id: 'u7', name: 'Priya Nair', email: 'priya.nair@example.com', role: 'Admin', status: 'Active', joined: '2026-10-02', requests: 0 },
];

export interface AdminActivityItem {
  id: string;
  text: string;
  time: string;
  kind: 'review' | 'user' | 'system';
}

export const ADMIN_ACTIVITY: AdminActivityItem[] = [
  { id: 'ra1', text: 'New registration: Sofia Lindqvist joined as a Donor', time: '3 hours ago', kind: 'user' },
  { id: 'ra2', text: 'Request “Water bill for a single dad of three” was submitted for review', time: '8 hours ago', kind: 'review' },
  { id: 'ra3', text: 'Request “Emergency dental visit payment plan” was submitted for review', time: '1 day ago', kind: 'review' },
  { id: 'ra4', text: 'Account suspended: Marcus Bell (preview action)', time: '2 days ago', kind: 'user' },
  { id: 'ra5', text: 'Platform maintenance scheduled — sample notice', time: '3 days ago', kind: 'system' },
];

export type AdminDecision = 'approved' | 'rejected' | 'more-info';

export const ADMIN_REQUESTS: BillRequest[] = [
  {
    id: 'req-001',
    title: 'December rent for our small family',
    category: 'Rent',
    amount: 850,
    amountFunded: 520,
    story:
      'After my hours were cut at work this month, we are short on rent for the first time. Any support helps us keep our home stable for our two kids.',
    status: 'partially-funded',
    createdAt: '2026-12-02',
    location: 'Austin, TX',
    firstName: 'Maria',
    avatarInitials: 'MR',
  },
  {
    id: 'req-002',
    title: 'Electricity bill after a medical leave',
    category: 'Electricity/Utility',
    amount: 240,
    amountFunded: 180,
    story:
      'I am recovering from surgery and my utility bill built up while I was out of work. I am back on my feet and just need help closing this gap.',
    status: 'partially-funded',
    createdAt: '2026-12-03',
    location: 'Columbus, OH',
    firstName: 'James',
    avatarInitials: 'JA',
  },
  {
    id: 'req-003',
    title: 'Emergency dental visit payment plan',
    category: 'Medical',
    amount: 460,
    amountFunded: 0,
    story:
      'An unexpected dental emergency left me with a payment plan I cannot cover this month. Help would keep me from missing other bills.',
    status: 'pending',
    createdAt: '2026-12-04',
    location: 'Portland, OR',
    firstName: 'Sofia',
    avatarInitials: 'SL',
  },
  {
    id: 'req-004',
    title: 'Winter heating bill for a senior household',
    category: 'Electricity/Utility',
    amount: 310,
    amountFunded: 310,
    story:
      'Living on a fixed income, the cold snap pushed our heating bill far beyond the usual amount. Thank you to everyone who has helped.',
    status: 'funded',
    createdAt: '2026-11-24',
    location: 'Boise, ID',
    firstName: 'Robert',
    avatarInitials: 'RC',
  },
  {
    id: 'req-005',
    title: 'Groceries while between jobs',
    category: 'Groceries',
    amount: 180,
    amountFunded: 95,
    story:
      'I started a new job that begins in two weeks and need help covering groceries until my first paycheck arrives.',
    status: 'partially-funded',
    createdAt: '2026-12-01',
    location: 'Tampa, FL',
    firstName: 'Denise',
    avatarInitials: 'DK',
  },
  {
    id: 'req-006',
    title: 'Water bill for a single dad of three',
    category: 'Water',
    amount: 150,
    amountFunded: 0,
    story:
      'Raising three kids alone, this months water bill came due the same week as school supplies. I want to keep the utilities running without falling behind.',
    status: 'pending',
    createdAt: '2026-12-05',
    location: 'Phoenix, AZ',
    firstName: 'Marcus',
    avatarInitials: 'MB',
  },
  {
    id: 'req-007',
    title: 'Transit pass for night-shift commute',
    category: 'Transportation',
    amount: 96,
    amountFunded: 0,
    story:
      'My monthly transit pass expired mid-shift cycle and I need it to keep getting to work until payday.',
    status: 'rejected',
    createdAt: '2026-11-27',
    location: 'Portland, OR',
    firstName: 'Elena',
    avatarInitials: 'EV',
  },
];

// Maps each request to a demo review state used by the admin screens.
export const ADMIN_DECISIONS: Record<string, { decision: AdminDecision; note: string }> = {
  'req-003': { decision: 'approved', note: 'Sample approval note — documents appear consistent with the stated bill.' },
  'req-006': { decision: 'approved', note: 'Sample approval note — pending final document check.' },
  'req-007': { decision: 'rejected', note: 'Sample rejection note — category outside eligible bill types in this preview.' },
};

export const ADMIN_REVIEW_STATUS: Record<string, RequestStatus> = {
  'req-003': 'approved',
  'req-006': 'approved',
  'req-007': 'rejected',
};

export function beneficiaryFullName(request: BillRequest): string {
  const sample: Record<string, string> = {
    'req-001': 'Maria Ramos',
    'req-002': 'James Alston',
    'req-003': 'Sofia Lindqvist',
    'req-004': 'Robert Chen',
    'req-005': 'Denise Kaur',
    'req-006': 'Marcus Bell',
    'req-007': 'Elena Vidal',
  };
  return sample[request.id] ?? `${request.firstName} (sample)`;
}

export interface DemoDocument {
  name: string;
  type: string;
  pages: number;
}

export const ADMIN_DOCUMENTS: Record<string, DemoDocument[]> = {
  'req-003': [
    { name: 'dental-invoice.pdf', type: 'Invoice', pages: 2 },
    { name: 'photo-id-sample.png', type: 'Identity (sample)', pages: 1 },
  ],
  'req-006': [
    { name: 'water-utility-bill.pdf', type: 'Utility bill', pages: 1 },
  ],
  'req-007': [
    { name: 'transit-receipt.pdf', type: 'Receipt', pages: 1 },
  ],
};
