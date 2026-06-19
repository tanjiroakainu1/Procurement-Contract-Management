import type { AuditLog, Supplier, User } from '../types';
import { roleLabels } from '../data';

export function getUsersByRoleData(users: User[]) {
  const counts = new Map<string, number>();
  users.forEach((user) => {
    counts.set(user.role, (counts.get(user.role) ?? 0) + 1);
  });

  return Array.from(counts.entries()).map(([role, value]) => ({
    name: roleLabels[role] ?? role,
    role,
    value,
  }));
}

export function getAuditActivityData(logs: AuditLog[]) {
  const counts = new Map<string, number>();
  logs.forEach((log) => {
    counts.set(log.action, (counts.get(log.action) ?? 0) + 1);
  });

  return Array.from(counts.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);
}

export function getSupplierStatusData(suppliers: Supplier[]) {
  const statuses: Supplier['status'][] = ['active', 'pending', 'suspended'];

  return statuses
    .map((status) => ({
      name: status,
      status,
      value: suppliers.filter((supplier) => supplier.status === status).length,
    }))
    .filter((item) => item.value > 0);
}

export function getSystemHealthScore(
  activeContracts: number,
  totalContracts: number,
  activeSuppliers: number,
  totalSuppliers: number,
): number {
  const contractHealth = totalContracts ? (activeContracts / totalContracts) * 100 : 0;
  const supplierHealth = totalSuppliers ? (activeSuppliers / totalSuppliers) * 100 : 0;
  return Math.round((contractHealth + supplierHealth) / 2);
}
