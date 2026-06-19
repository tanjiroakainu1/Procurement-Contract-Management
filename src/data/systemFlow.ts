import type { UserRole } from '../types';

export interface FlowStep {
  step: number;
  title: string;
  description: string;
  role: UserRole;
  roleLabel: string;
}

export interface SystemFeature {
  title: string;
  description: string;
  icon: 'shield' | 'chart' | 'document' | 'users' | 'currency' | 'bell';
}

export const procurementFlow: FlowStep[] = [
  {
    step: 1,
    title: 'Create Procurement Request',
    description: 'Procurement managers raise requests with budget, category, and delivery requirements.',
    role: 'procurement-manager',
    roleLabel: 'Procurement Manager',
  },
  {
    step: 2,
    title: 'Approve Suppliers',
    description: 'Qualified vendors are reviewed and approved before they can participate in bidding.',
    role: 'procurement-manager',
    roleLabel: 'Procurement Manager',
  },
  {
    step: 3,
    title: 'Submit Quotation',
    description: 'Suppliers respond with competitive pricing, terms, and supporting documentation.',
    role: 'supplier',
    roleLabel: 'Supplier / Vendor',
  },
  {
    step: 4,
    title: 'Draft & Review Contract',
    description: 'Contract officers draft agreements, upload documents, and review legal terms.',
    role: 'contract-officer',
    roleLabel: 'Contract Officer',
  },
  {
    step: 5,
    title: 'Activate & Track',
    description: 'Approved contracts go live. All parties monitor status, amendments, and renewals.',
    role: 'contract-officer',
    roleLabel: 'Contract Officer',
  },
  {
    step: 6,
    title: 'Compliance & Payments',
    description: 'Ongoing compliance checks, document verification, and payment status tracking.',
    role: 'supplier',
    roleLabel: 'Supplier / Vendor',
  },
  {
    step: 7,
    title: 'Reports & Oversight',
    description: 'Super admins and managers generate analytics, audit logs, and system-wide reports.',
    role: 'super-admin',
    roleLabel: 'Super Admin',
  },
];

export const systemFeatures: SystemFeature[] = [
  {
    title: 'Role-Based Portals',
    description: 'Dedicated dashboards for Super Admin, Procurement Manager, Contract Officer, and Supplier.',
    icon: 'users',
  },
  {
    title: 'End-to-End Workflow',
    description: 'From procurement request to contract renewal — every stage tracked in one system.',
    icon: 'document',
  },
  {
    title: 'Live Analytics',
    description: 'Interactive charts and KPIs on every dashboard for data-driven decisions.',
    icon: 'chart',
  },
  {
    title: 'PHP Currency',
    description: 'All amounts displayed in Philippine Peso (₱) with compact formatting for reports.',
    icon: 'currency',
  },
  {
    title: 'Compliance Monitoring',
    description: 'Track document status, contract renewals, amendments, and risk flags in real time.',
    icon: 'shield',
  },
  {
    title: 'Notifications',
    description: 'Suppliers and officers stay informed on offers, payments, and contract updates.',
    icon: 'bell',
  },
];

export const systemStats = [
  { value: '4', label: 'Role Portals' },
  { value: '31', label: 'System Modules' },
  { value: '7', label: 'Workflow Stages' },
  { value: '₱', label: 'PHP Currency' },
];
