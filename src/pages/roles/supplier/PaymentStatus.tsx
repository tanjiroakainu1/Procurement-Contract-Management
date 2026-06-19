import { useState } from 'react';
import MetricCard from '../../../components/common/MetricCard';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import { getPaymentsForSupplier } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { formatCurrency } from '../../../utils/currency';

export default function PaymentStatus() {
  const { user } = useAuth();
  const email = user?.email ?? '';
  const [payments] = useState(() => getPaymentsForSupplier(email));
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? payments : payments.filter((p) => p.status === filter);
  const totalPaid = payments.filter((p) => p.status === 'paid').reduce((s, p) => s + p.amount, 0);
  const totalPending = payments.filter((p) => p.status === 'pending' || p.status === 'processing').reduce((s, p) => s + p.amount, 0);

  return (
    <div className="page-shell">
      <PageHeader
        title="Payment Status"
        description="View payment status for your contracts"
        actions={
          <select className="input-field w-auto" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="overdue">Overdue</option>
          </select>
        }
      />
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <MetricCard value={formatCurrency(totalPaid)} label="Total Paid" tone="emerald" />
        <MetricCard value={formatCurrency(totalPending)} label="Pending" tone="sky" />
        <MetricCard value={payments.length} label="Total Invoices" tone="primary" />
      </div>
      <DataTable
        columns={[
          { key: 'id', label: 'Invoice' },
          { key: 'contractId', label: 'Contract' },
          { key: 'description', label: 'Description' },
          { key: 'amount', label: 'Amount', render: (p) => formatCurrency(p.amount) },
          { key: 'dueDate', label: 'Due Date' },
          { key: 'status', label: 'Status', render: (p) => <StatusBadge status={p.status} /> },
        ]}
        data={filtered}
      />
    </div>
  );
}
