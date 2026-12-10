export type Role = 'beneficiary' | 'donor' | 'admin';

export type BillCategory =
  | 'Rent'
  | 'Electricity/Utility'
  | 'Water'
  | 'Medical'
  | 'Education'
  | 'Emergency'
  | 'Groceries'
  | 'Transportation'
  | 'Internet'
  | 'Tuition'
  | 'Other';

export type RequestStatus =
  | 'draft'
  | 'pending'
  | 'approved'
  | 'partially-funded'
  | 'funded'
  | 'rejected'
  | 'closed';

export type DocumentStatus = 'received' | 'pending' | 'not-required';

export interface RequestDocument {
  name: string;
  status: DocumentStatus;
}

export interface BillRequest {
  id: string;
  title: string;
  category: BillCategory;
  amount: number;
  amountFunded: number;
  story: string;
  status: RequestStatus;
  createdAt: string;
  location: string;
  firstName: string;
  avatarInitials: string;
}

export interface DemoUser {
  name: string;
  email: string;
  role: Role;
}
