import type { NavItem } from '../../../types';

export const supplierNav: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/supplier' },
  { id: 'quotation', label: 'Submit Quote', path: '/supplier/quotation' },
  { id: 'contracts', label: 'Contracts', path: '/supplier/contracts' },
  { id: 'documents', label: 'Documents', path: '/supplier/documents' },
  { id: 'offers', label: 'Offers', path: '/supplier/offers' },
  { id: 'status', label: 'Status', path: '/supplier/status' },
  { id: 'payments', label: 'Payments', path: '/supplier/payments' },
  { id: 'notifications', label: 'Notifications', path: '/supplier/notifications' },
];

export { default as SupplierDashboard } from './SupplierDashboard';
export { default as SubmitQuotation } from './SubmitQuotation';
export { default as ViewContracts } from './ViewContracts';
export { default as UploadDocuments } from './UploadDocuments';
export { default as ContractOffers } from './ContractOffers';
export { default as ContractStatus } from './ContractStatus';
export { default as PaymentStatus } from './PaymentStatus';
export { default as Notifications } from './Notifications';
