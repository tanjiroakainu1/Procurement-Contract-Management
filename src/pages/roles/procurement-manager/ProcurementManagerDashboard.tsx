import DashboardCard from '../../../components/common/DashboardCard';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import PageHeader from '../../../components/common/PageHeader';
import SectionTitle from '../../../components/common/SectionTitle';
import QuickActionGrid from '../../../components/common/QuickActionGrid';
import { ProcurementDashboardCharts } from '../../../components/charts';
import { getProcurementRequests, getContracts, getSuppliers } from '../../../data';
import { formatCurrency, formatCurrencyCompact } from '../../../utils/currency';

export default function ProcurementManagerDashboard() {
  const procurementRequests = getProcurementRequests();
  const contracts = getContracts();
  const suppliers = getSuppliers();

  const stats = [
    { id: '1', label: 'Active Requests', value: procurementRequests.filter((r) => r.status !== 'rejected').length, change: `${procurementRequests.filter((r) => r.status === 'pending').length} pending`, trend: 'neutral' as const },
    { id: '2', label: 'Total Budget', value: formatCurrencyCompact(procurementRequests.reduce((s, r) => s + r.amount, 0)), change: `${procurementRequests.length} requests`, trend: 'up' as const },
    { id: '3', label: 'Active Contracts', value: contracts.filter((c) => c.status === 'active').length, change: `${contracts.length} total`, trend: 'neutral' as const },
    { id: '4', label: 'Approved Suppliers', value: suppliers.filter((s) => s.status === 'active').length, change: `${suppliers.filter((s) => s.status === 'pending').length} pending`, trend: 'up' as const },
  ];

  const quickActions = [
    { label: 'Create Request', path: '/procurement-manager/create-request', color: 'qa-emerald' },
    { label: 'Approve Suppliers', path: '/procurement-manager/approve-suppliers', color: 'qa-teal' },
    { label: 'Manage Contracts', path: '/procurement-manager/contracts', color: 'qa-cyan' },
    { label: 'View Reports', path: '/procurement-manager/reports', color: 'qa-sky' },
  ];

  return (
    <div className="page-shell">
      <PageHeader title="Procurement Manager Dashboard" description="Overview of procurement operations" />

      <div className="stat-grid">
        {stats.map((stat, i) => <DashboardCard key={stat.id} stat={stat} index={i} />)}
      </div>

      <ProcurementDashboardCharts
        requests={procurementRequests}
        contracts={contracts}
        suppliers={suppliers}
      />

      <section className="page-section">
        <SectionTitle title="Quick Actions" />
        <QuickActionGrid actions={quickActions} />
      </section>

      <div className="content-grid">
        <section className="page-section">
          <SectionTitle title="Recent Requests" />
          <DataTable
            columns={[
              { key: 'id', label: 'ID' },
              { key: 'title', label: 'Title' },
              { key: 'amount', label: 'Amount', render: (r) => formatCurrency(r.amount) },
              { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            ]}
            data={procurementRequests}
          />
        </section>
        <section className="page-section">
          <SectionTitle title="Contract Status" />
          <DataTable
            columns={[
              { key: 'id', label: 'ID' },
              { key: 'title', label: 'Title' },
              { key: 'status', label: 'Status', render: (c) => <StatusBadge status={c.status} /> },
            ]}
            data={contracts.slice(0, 4)}
          />
        </section>
      </div>
    </div>
  );
}
