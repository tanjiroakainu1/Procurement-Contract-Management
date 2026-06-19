import type { Amendment, ComplianceItem, ReviewItem } from '../data';
import type { Contract } from '../types';

export function getComplianceStatusData(items: ComplianceItem[]) {
  const statuses: ComplianceItem['status'][] = ['compliant', 'at-risk', 'non-compliant'];

  return statuses
    .map((status) => ({
      name: status.replace('-', ' '),
      status,
      value: items.filter((item) => item.status === status).length,
    }))
    .filter((item) => item.value > 0);
}

export function getAmendmentStatusData(amendments: Amendment[]) {
  const statuses: Amendment['status'][] = ['pending', 'approved', 'rejected'];

  return statuses
    .map((status) => ({
      name: status,
      status,
      value: amendments.filter((amendment) => amendment.status === status).length,
    }))
    .filter((item) => item.value > 0);
}

export function getReviewStatusData(reviews: ReviewItem[]) {
  const statuses: ReviewItem['status'][] = ['pending', 'approved', 'flagged'];

  return statuses
    .map((status) => ({
      name: status,
      status,
      value: reviews.filter((review) => review.status === status).length,
    }))
    .filter((item) => item.value > 0);
}

export function getContractValueBySupplier(contracts: Contract[]) {
  const totals = new Map<string, number>();
  contracts.forEach((contract) => {
    totals.set(contract.supplier, (totals.get(contract.supplier) ?? 0) + contract.value);
  });

  return Array.from(totals.entries())
    .map(([name, value]) => ({ name: name.split(' ')[0], value }))
    .sort((a, b) => b.value - a.value);
}

export function getExpiryHorizonData(contracts: Contract[]) {
  const result = [
    { name: '< 3 mo', value: 0 },
    { name: '3-6 mo', value: 0 },
    { name: '6-12 mo', value: 0 },
    { name: '12+ mo', value: 0 },
  ];
  const now = Date.now();

  contracts
    .filter((contract) => contract.status === 'active')
    .forEach((contract) => {
      const monthsLeft = (new Date(contract.endDate).getTime() - now) / (30 * 24 * 60 * 60 * 1000);
      if (monthsLeft < 3) result[0].value += 1;
      else if (monthsLeft < 6) result[1].value += 1;
      else if (monthsLeft < 12) result[2].value += 1;
      else result[3].value += 1;
    });

  return result;
}

export function getComplianceRate(items: ComplianceItem[]): number {
  if (items.length === 0) return 0;
  const compliant = items.filter((item) => item.status === 'compliant').length;
  return Math.round((compliant / items.length) * 100);
}
