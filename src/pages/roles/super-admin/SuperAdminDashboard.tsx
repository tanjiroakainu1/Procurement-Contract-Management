import DashboardCard from '../../../components/common/DashboardCard';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import PageHeader from '../../../components/common/PageHeader';
import SectionTitle from '../../../components/common/SectionTitle';
import QuickActionGrid from '../../../components/common/QuickActionGrid';
import { SuperAdminDashboardCharts } from '../../../components/charts';
import { getContracts, getAuditLogs, getUsers, getSuppliers, getProcurementRequests } from '../../../data';
import { formatCurrency, formatCurrencyCompact } from '../../../utils/currency';
import type { AuditLog } from '../../../types';

export default function SuperAdminDashboard() {
  const users = getUsers();
  const contracts = getContracts();
  const auditLogs = getAuditLogs();
  const suppliers = getSuppliers();
  const procurementRequests = getProcurementRequests();

  const stats = [
    { id: '1', label: 'Total Users', value: users.length, change: `${users.length} registered`, trend: 'up' as const },
    { id: '2', label: 'Active Contracts', value: contracts.filter((c) => c.status === 'active').length, change: `${contracts.filter((c) => c.status === 'expired').length} expired`, trend: 'neutral' as const },
    { id: '3', label: 'Total Contract Value', value: formatCurrencyCompact(contracts.reduce((s, c) => s + c.value, 0)), change: `${contracts.length} total`, trend: 'up' as const },
    { id: '4', label: 'Audit Events', value: auditLogs.length, change: 'System activity', trend: 'neutral' as const },
  ];

  const quickActions = [
    { label: 'Manage Users', path: '/super-admin/users', color: 'qa-emerald' },
    { label: 'View Contracts', path: '/super-admin/contracts', color: 'qa-teal' },
    { label: 'System Reports', path: '/super-admin/reports', color: 'qa-cyan' },
    { label: 'Backup Data', path: '/super-admin/backup', color: 'qa-sky' },
  ];

  return (
    <div className="page-shell">
      <PageHeader title="Super Admin Dashboard" description="Full system overview and administration" />

      <div className="stat-grid">
        {stats.map((stat, i) => <DashboardCard key={stat.id} stat={stat} index={i} />)}
      </div>

      <SuperAdminDashboardCharts
        users={users}
        contracts={contracts}
        suppliers={suppliers}
        requests={procurementRequests}
        auditLogs={auditLogs}
      />

      <section className="page-section">
        <SectionTitle title="Quick Actions" />
        <QuickActionGrid actions={quickActions} />
      </section>

      <section className="page-section">
        <SectionTitle title="Recent Contracts" />
        <DataTable
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'title', label: 'Title' },
            { key: 'supplier', label: 'Supplier' },
            { key: 'value', label: 'Value', render: (c) => formatCurrency(c.value) },
            { key: 'status', label: 'Status', render: (c) => <StatusBadge status={c.status} /> },
          ]}
          data={contracts.slice(0, 4)}
        />
      </section>

      <section className="page-section">
        <SectionTitle title="Recent Activity" />
        <DataTable
          columns={[
            { key: 'action', label: 'Action' },
            { key: 'user', label: 'User' },
            { key: 'timestamp', label: 'Timestamp' },
            { key: 'details', label: 'Details' },
          ]}
          data={auditLogs as AuditLog[]}
        />
      </section>
    </div>
  );
}
