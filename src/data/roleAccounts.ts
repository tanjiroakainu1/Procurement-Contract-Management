import type { UserRole } from '../types';

export interface RoleAccount {
  role: UserRole;
  name: string;
  email: string;
  password: string;
  description: string;
  dashboardPath: string;
  borderColor: string;
  bgColor: string;
  buttonColor: string;
  hoverColor: string;
}

export const roleAccounts: RoleAccount[] = [
  {
    role: 'super-admin',
    name: 'System Administrator',
    email: 'admin@system.com',
    password: 'admin123',
    description: 'Full system access and administration',
    dashboardPath: '/super-admin',
    borderColor: 'border-teal-500',
    bgColor: 'bg-teal-50',
    buttonColor: 'bg-teal-600',
    hoverColor: 'hover:bg-teal-700',
  },
  {
    role: 'procurement-manager',
    name: 'John Manager',
    email: 'manager@system.com',
    password: 'manager123',
    description: 'Manage procurement processes and contracts',
    dashboardPath: '/procurement-manager',
    borderColor: 'border-cyan-500',
    bgColor: 'bg-cyan-50',
    buttonColor: 'bg-cyan-600',
    hoverColor: 'hover:bg-cyan-700',
  },
  {
    role: 'contract-officer',
    name: 'Sarah Officer',
    email: 'officer@system.com',
    password: 'officer123',
    description: 'Draft, review, and manage contracts',
    dashboardPath: '/contract-officer',
    borderColor: 'border-emerald-500',
    bgColor: 'bg-emerald-50',
    buttonColor: 'bg-emerald-600',
    hoverColor: 'hover:bg-emerald-700',
  },
  {
    role: 'supplier',
    name: 'TechSupply Co.',
    email: 'vendor@system.com',
    password: 'vendor123',
    description: 'Submit quotations and manage vendor activities',
    dashboardPath: '/supplier',
    borderColor: 'border-sky-500',
    bgColor: 'bg-sky-50',
    buttonColor: 'bg-sky-600',
    hoverColor: 'hover:bg-sky-700',
  },
];

export function getRoleAccount(role: UserRole): RoleAccount | undefined {
  return roleAccounts.find((a) => a.role === role);
}

export function getRoleAccountByEmail(email: string): RoleAccount | undefined {
  return roleAccounts.find((a) => a.email.toLowerCase() === email.toLowerCase());
}
