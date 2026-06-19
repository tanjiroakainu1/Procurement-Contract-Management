import type { NavItem } from '../../../types';

export const superAdminNav: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/super-admin' },
  { id: 'users', label: 'Users', path: '/super-admin/users' },
  { id: 'roles', label: 'Roles', path: '/super-admin/roles' },
  { id: 'settings', label: 'Settings', path: '/super-admin/settings' },
  { id: 'categories', label: 'Categories', path: '/super-admin/categories' },
  { id: 'contracts', label: 'Contracts', path: '/super-admin/contracts' },
  { id: 'reports', label: 'Reports', path: '/super-admin/reports' },
  { id: 'backup', label: 'Backup', path: '/super-admin/backup' },
];

export { default as SuperAdminDashboard } from './SuperAdminDashboard';
export { default as ManageUsers } from './ManageUsers';
export { default as ManageRoles } from './ManageRoles';
export { default as ProcurementSettings } from './ProcurementSettings';
export { default as SupplierCategories } from './SupplierCategories';
export { default as AllContracts } from './AllContracts';
export { default as SystemReports } from './SystemReports';
export { default as BackupRestore } from './BackupRestore';
