import type { NavItem } from '../../../types';

export const contractOfficerNav: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/contract-officer' },
  { id: 'draft', label: 'Draft Contracts', path: '/contract-officer/draft' },
  { id: 'upload', label: 'Upload Docs', path: '/contract-officer/upload' },
  { id: 'review', label: 'Review Terms', path: '/contract-officer/review' },
  { id: 'renewals', label: 'Renewals', path: '/contract-officer/renewals' },
  { id: 'amendments', label: 'Amendments', path: '/contract-officer/amendments' },
  { id: 'compliance', label: 'Compliance', path: '/contract-officer/compliance' },
  { id: 'reports', label: 'Reports', path: '/contract-officer/reports' },
];

export { default as ContractOfficerDashboard } from './ContractOfficerDashboard';
export { default as DraftContracts } from './DraftContracts';
export { default as UploadDocuments } from './UploadDocuments';
export { default as ReviewTerms } from './ReviewTerms';
export { default as TrackRenewals } from './TrackRenewals';
export { default as ManageAmendments } from './ManageAmendments';
export { default as ComplianceMonitoring } from './ComplianceMonitoring';
export { default as ContractReports } from './ContractReports';
