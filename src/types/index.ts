export type UserRole =
  | 'super-admin'
  | 'procurement-manager'
  | 'contract-officer'
  | 'supplier';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon?: string;
}

export interface StatCard {
  id: string;
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export interface TableColumn<T> {
  key: keyof T | string;
  label: string;
  render?: (item: T) => import('react').ReactNode;
}

export interface ProcurementRequest {
  id: string;
  title: string;
  department: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected' | 'in-progress';
  createdAt: string;
  requestedBy: string;
}

export interface Contract {
  id: string;
  title: string;
  supplier: string;
  value: number;
  status: 'draft' | 'active' | 'pending' | 'expired' | 'terminated';
  startDate: string;
  endDate: string;
  type: string;
}

export interface Supplier {
  id: string;
  name: string;
  category: string;
  rating: number;
  status: 'active' | 'pending' | 'suspended';
  email: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  read: boolean;
  createdAt: string;
}

export interface Quotation {
  id: string;
  procurementId: string;
  supplierId: string;
  amount: number;
  status: 'submitted' | 'accepted' | 'rejected' | 'under-review';
  submittedAt: string;
}

export interface AuditLog {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  details: string;
}
