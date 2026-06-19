import type { Contract, ProcurementRequest, Supplier } from '../types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatMonthLabel(ym: string): string {
  const [year, month] = ym.split('-');
  const idx = Number(month) - 1;
  return `${MONTHS[idx] ?? month} '${year.slice(2)}`;
}

export function getDepartmentBudgetData(requests: ProcurementRequest[]) {
  const totals = new Map<string, number>();
  requests.forEach((request) => {
    totals.set(request.department, (totals.get(request.department) ?? 0) + request.amount);
  });

  return Array.from(totals.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function getRequestStatusData(requests: ProcurementRequest[]) {
  const statuses: ProcurementRequest['status'][] = ['pending', 'approved', 'in-progress', 'rejected'];

  return statuses
    .map((status) => ({
      name: status.replace('-', ' '),
      status,
      value: requests.filter((request) => request.status === status).length,
    }))
    .filter((item) => item.value > 0);
}

export function getSpendingTrendData(requests: ProcurementRequest[], contracts: Contract[]) {
  const months = new Set<string>();
  requests.forEach((request) => months.add(request.createdAt.slice(0, 7)));
  contracts.forEach((contract) => months.add(contract.startDate.slice(0, 7)));

  return Array.from(months)
    .sort()
    .map((month) => ({
      month: formatMonthLabel(month),
      requests: requests
        .filter((request) => request.createdAt.startsWith(month))
        .reduce((sum, request) => sum + request.amount, 0),
      contracts: contracts
        .filter((contract) => contract.startDate.startsWith(month))
        .reduce((sum, contract) => sum + contract.value, 0),
    }));
}

export function getContractPipelineData(contracts: Contract[]) {
  const statuses: Contract['status'][] = ['draft', 'pending', 'active', 'expired', 'terminated'];

  return statuses.map((status, index) => ({
    name: status,
    value: contracts.filter((contract) => contract.status === status).length,
    fill: ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'][index],
  }));
}

export function getContractValueByType(contracts: Contract[]) {
  const totals = new Map<string, number>();
  contracts.forEach((contract) => {
    totals.set(contract.type, (totals.get(contract.type) ?? 0) + contract.value);
  });

  return Array.from(totals.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function getSupplierRatingData(suppliers: Supplier[]) {
  return suppliers
    .map((supplier) => ({
      name: supplier.name.split(' ')[0],
      rating: supplier.rating,
      status: supplier.status,
    }))
    .sort((a, b) => b.rating - a.rating);
}

export function getApprovalRate(requests: ProcurementRequest[]): number {
  if (requests.length === 0) return 0;
  const approved = requests.filter((request) => request.status === 'approved').length;
  return Math.round((approved / requests.length) * 100);
}
