import type { BillRequest, DemoUser } from '@/types';

/**
 * Frontend-only placeholder data. None of these requests are real,
 * verified, or funded — this is a design prototype.
 */

export const DEMO_USER: DemoUser = {
  name: 'Amara Osei',
  email: 'amara@example.com',
  role: 'beneficiary',
};

export const BILL_REQUESTS: BillRequest[] = [
  {
    id: 'req-001',
    title: 'December rent for our small family',
    category: 'Other',
    amount: 42000,
    amountFunded: 26000,
    story:
      'After my hours were cut at work this month, we are short on rent for the first time. Any support helps us keep our home stable for our two kids.',
    status: 'approved',
    createdAt: '2026-12-02',
    location: 'Pune',
    firstName: 'Maria',
    avatarInitials: 'MR',
  },
  {
    id: 'req-002',
    title: 'Electricity bill after a medical leave',
    category: 'Electricity/Utility',
    amount: 8400,
    amountFunded: 6300,
    story:
      'I am recovering from surgery and my utility bill built up while I was out of work. I am back on my feet and just need help closing this gap.',
    status: 'approved',
    createdAt: '2026-12-03',
    location: 'Delhi',
    firstName: 'James',
    avatarInitials: 'JA',
  },
  {
    id: 'req-003',
    title: 'Emergency dental visit payment plan',
    category: 'Medical',
    amount: 15500,
    amountFunded: 0,
    story:
      'An unexpected dental emergency left me with a payment plan I cannot cover this month. Help would keep me from missing other bills.',
    status: 'approved',
    createdAt: '2026-12-04',
    location: 'Bengaluru',
    firstName: 'Sofia',
    avatarInitials: 'SL',
  },
  {
    id: 'req-004',
    title: 'Winter heating bill for a senior household',
    category: 'Electricity/Utility',
    amount: 9800,
    amountFunded: 9800,
    story:
      'Living on a fixed income, the cold snap pushed our heating bill far beyond the usual amount. Thank you to everyone who has helped.',
    status: 'approved',
    createdAt: '2026-11-24',
    location: 'Delhi',
    firstName: 'Robert',
    avatarInitials: 'RC',
  },
  {
    id: 'req-005',
    title: 'Groceries while between jobs',
    category: 'Other',
    amount: 6000,
    amountFunded: 3150,
    story:
      'I started a new job that begins in two weeks and need help covering groceries until my first paycheck arrives.',
    status: 'approved',
    createdAt: '2026-12-01',
    location: 'Chennai',
    firstName: 'Denise',
    avatarInitials: 'DK',
  },
  {
    id: 'req-006',
    title: 'Water bill for a single dad of three',
    category: 'Electricity/Utility',
    amount: 4800,
    amountFunded: 0,
    story:
      'Raising three kids alone, this months water bill came due the same week as school supplies. I want to keep the utilities running without falling behind.',
    status: 'approved',
    createdAt: '2026-12-05',
    location: 'Hyderabad',
    firstName: 'Marcus',
    avatarInitials: 'MB',
  },
  {
    id: 'req-007',
    title: 'Semester fee balance for final year',
    category: 'Education',
    amount: 18500,
    amountFunded: 0,
    story:
      'I am one semester from graduating and my college is holding my exam form until the fee balance is cleared. I work part-time but the deadline falls before payday.',
    status: 'approved',
    createdAt: '2026-12-05',
    location: 'Mumbai',
    firstName: 'Elena',
    avatarInitials: 'EV',
  },
  {
    id: 'req-008',
    title: 'Medical report pending doc check',
    category: 'Medical',
    amount: 7200,
    amountFunded: 0,
    story:
      'Waiting on a final document check before this request can be cleared — shown here only to demonstrate that unapproved requests never appear in donor discovery.',
    status: 'pending',
    createdAt: '2026-12-06',
    location: 'Pune',
    firstName: 'Arjun',
    avatarInitials: 'AS',
  },
];

export const MY_REQUESTS: BillRequest[] = [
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
];

export interface BeneficiaryNotification {
  id: string;
  text: string;
  time: string;
  kind: 'support' | 'status' | 'system';
}

export const BENEFICIARY_NOTIFICATIONS: BeneficiaryNotification[] = [
  {
    id: 'n1',
    text: 'A donor added $40 to your electricity request',
    time: '2 hours ago',
    kind: 'support',
  },
  {
    id: 'n2',
    text: 'Your prescription request was submitted and is awaiting review',
    time: 'Yesterday',
    kind: 'status',
  },
  {
    id: 'n3',
    text: 'A donor added $100 to your electricity request',
    time: '3 days ago',
    kind: 'support',
  },
  {
    id: 'n4',
    text: 'Welcome to KindSwipe! Complete your profile to help reviewers understand your situation.',
    time: '1 week ago',
    kind: 'system',
  },
];

export interface BeneficiaryProfile {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  bio: string;
  emailNotifications: boolean;
  requestUpdates: boolean;
}

export const BENEFICIARY_PROFILE: BeneficiaryProfile = {
  fullName: 'Amara Osei',
  email: 'amara.osei@example.com',
  phone: '(555) 010-0192',
  city: 'Austin, TX',
  bio: 'Parent of two, part-time retail worker. Saving steadily and asking for help only when a bill genuinely cannot wait.',
  emailNotifications: true,
  requestUpdates: true,
};
