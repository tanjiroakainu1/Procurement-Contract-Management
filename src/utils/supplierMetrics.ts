import type { ContractOffer, Payment } from '../data';
import type { Contract, Quotation } from '../types';

export function getPaymentStatusData(payments: Payment[]) {
  const statuses: Payment['status'][] = ['paid', 'pending', 'processing', 'overdue'];

  return statuses
    .map((status) => ({
      name: status,
      status,
      value: payments.filter((payment) => payment.status === status).length,
    }))
    .filter((item) => item.value > 0);
}

export function getOfferStatusData(offers: ContractOffer[]) {
  const statuses: ContractOffer['status'][] = ['pending', 'accepted', 'rejected'];

  return statuses
    .map((status) => ({
      name: status,
      status,
      value: offers.filter((offer) => offer.status === status).length,
    }))
    .filter((item) => item.value > 0);
}

export function getQuotationStatusData(quotations: Quotation[]) {
  const statuses: Quotation['status'][] = ['submitted', 'under-review', 'accepted', 'rejected'];

  return statuses
    .map((status) => ({
      name: status.replace('-', ' '),
      status,
      value: quotations.filter((quotation) => quotation.status === status).length,
    }))
    .filter((item) => item.value > 0);
}

export function getPaymentAmountByStatus(payments: Payment[]) {
  const statuses: Payment['status'][] = ['paid', 'pending', 'processing', 'overdue'];

  return statuses
    .map((status) => ({
      name: status,
      value: payments
        .filter((payment) => payment.status === status)
        .reduce((sum, payment) => sum + payment.amount, 0),
    }))
    .filter((item) => item.value > 0);
}

export function getContractPortfolioData(contracts: Contract[]) {
  return contracts.map((contract) => ({
    name: contract.id,
    value: contract.value,
    status: contract.status,
  }));
}

export function getOfferValueData(offers: ContractOffer[]) {
  return offers.map((offer) => ({
    name: offer.title.split(' ').slice(0, 2).join(' '),
    value: offer.value / 1000,
    full: offer.value,
    status: offer.status,
  }));
}

export function getPortfolioHealth(contracts: Contract[], payments: Payment[]): number {
  const paidRatio = payments.length
    ? payments.filter((payment) => payment.status === 'paid').length / payments.length
    : 0;
  const activeRatio = contracts.length
    ? contracts.filter((contract) => contract.status === 'active').length / contracts.length
    : 0;
  return Math.round(((paidRatio + activeRatio) / 2) * 100);
}
