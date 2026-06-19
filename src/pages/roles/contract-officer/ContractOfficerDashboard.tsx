import DashboardCard from '../../../components/common/DashboardCard';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import PageHeader from '../../../components/common/PageHeader';
import SectionTitle from '../../../components/common/SectionTitle';
import QuickActionGrid from '../../../components/common/QuickActionGrid';
import { ContractOfficerDashboardCharts } from '../../../components/charts';
import { getContracts, getComplianceItems, getAmendments, getReviewTerms } from '../../../data';

export default function ContractOfficerDashboard() {
  const contracts = getContracts();
  const complianceItems = getComplianceItems();
  const amendments = getAmendments();
  const reviewTerms = getReviewTerms();
  const draftContracts = contracts.filter((c) => c.status === 'draft');
  const activeContracts = contracts.filter((c) => c.status === 'active');
  const expiringSoon = contracts.filter((c) => c.status === 'active' && new Date(c.endDate) < new Date(Date.now() + 180 * 24 * 60 * 60 * 1000));

  const stats = [
    { id: '1', label: 'Draft Contracts', value: draftContracts.length, change: 'Needs review', trend: 'neutral' as const },
    { id: '2', label: 'Active Contracts', value: activeContracts.length, change: 'Under management', trend: 'up' as const },
    { id: '3', label: 'Expiring Soon', value: expiringSoon.length, change: 'Within 6 months', trend: 'down' as const },
    { id: '4', label: 'Total Contracts', value: contracts.length, change: 'In system', trend: 'neutral' as const },
  ];

  const quickActions = [
    { label: 'Draft Contract', path: '/contract-officer/draft', color: 'qa-emerald' },
    { label: 'Upload Documents', path: '/contract-officer/upload', color: 'qa-teal' },
    { label: 'Track Renewals', path: '/contract-officer/renewals', color: 'qa-cyan' },
    { label: 'Compliance Check', path: '/contract-officer/compliance', color: 'qa-sky' },
  ];

  return (
    <div className="page-shell">
      <PageHeader title="Contract Officer Dashboard" description="Contract management and compliance overview" />

      <div className="stat-grid">
        {stats.map((stat, i) => <DashboardCard key={stat.id} stat={stat} index={i} />)}
      </div>

      <ContractOfficerDashboardCharts
        contracts={contracts}
        complianceItems={complianceItems}
        amendments={amendments}
        reviewTerms={reviewTerms}
      />

      <section className="page-section">
        <SectionTitle title="Quick Actions" />
        <QuickActionGrid actions={quickActions} />
      </section>

      <section className="page-section">
        <SectionTitle title="Contracts Requiring Attention" />
        <DataTable
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'title', label: 'Title' },
            { key: 'supplier', label: 'Supplier' },
            { key: 'status', label: 'Status', render: (c) => <StatusBadge status={c.status} /> },
            { key: 'endDate', label: 'End Date' },
          ]}
          data={contracts.filter((c) => c.status === 'draft' || c.status === 'active')}
        />
      </section>
    </div>
  );
}
