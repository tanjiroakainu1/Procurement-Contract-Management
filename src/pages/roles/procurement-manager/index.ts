import type { NavItem } from '../../../types';

export const procurementManagerNav: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/procurement-manager' },
  { id: 'create', label: 'New Request', path: '/procurement-manager/create-request' },
  { id: 'manage', label: 'Procurement', path: '/procurement-manager/manage' },
  { id: 'suppliers', label: 'Approve Suppliers', path: '/procurement-manager/approve-suppliers' },
  { id: 'contracts', label: 'Contracts', path: '/procurement-manager/contracts' },
  { id: 'tracking', label: 'Tracking', path: '/procurement-manager/tracking' },
  { id: 'reports', label: 'Reports', path: '/procurement-manager/reports' },
];

export { default as ProcurementManagerDashboard } from './ProcurementManagerDashboard';
export { default as CreateProcurementRequest } from './CreateProcurementRequest';
export { default as ManageProcurement } from './ManageProcurement';
export { default as ApproveSuppliers } from './ApproveSuppliers';
export { default as ManageContracts } from './ManageContracts';
export { default as TrackContractStatus } from './TrackContractStatus';
export { default as ProcurementReports } from './ProcurementReports';
