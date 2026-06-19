import DashboardCard from '../../../components/common/DashboardCard';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import PageHeader from '../../../components/common/PageHeader';
import SectionTitle from '../../../components/common/SectionTitle';
import QuickActionGrid from '../../../components/common/QuickActionGrid';
import { SupplierDashboardCharts } from '../../../components/charts';
import {
  getNotifications,
  getContractsForSupplier,
  getQuotationsForSupplier,
  getOffersForSupplier,
  getPaymentsForSupplier,
} from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { formatCurrency, formatCurrencyCompact } from '../../../utils/currency';

export default function SupplierDashboard() {
  const { user } = useAuth();
  const email = user?.email ?? '';
  const myContracts = getContractsForSupplier(email);
  const myQuotations = getQuotationsForSupplier(email);
  const myOffers = getOffersForSupplier(email);
  const myPayments = getPaymentsForSupplier(email);
  const notifications = getNotifications();
  const unreadNotifications = notifications.filter((n) => !n.read);

  const stats = [
    { id: '1', label: 'Active Contracts', value: myContracts.filter((c) => c.status === 'active').length, change: `${myContracts.length} total`, trend: 'neutral' as const },
    { id: '2', label: 'Quotations Submitted', value: myQuotations.length, change: `${myQuotations.filter((q) => q.status === 'under-review').length} under review`, trend: 'up' as const },
    { id: '3', label: 'Total Contract Value', value: formatCurrencyCompact(myContracts.reduce((s, c) => s + c.value, 0)), change: 'Your portfolio', trend: 'up' as const },
    { id: '4', label: 'Notifications', value: unreadNotifications.length, change: 'Unread messages', trend: 'neutral' as const },
  ];

  const quickActions = [
    { label: 'Submit Quotation', path: '/supplier/quotation', color: 'qa-emerald' },
    { label: 'View Contracts', path: '/supplier/contracts', color: 'qa-teal' },
    { label: 'Upload Documents', path: '/supplier/documents', color: 'qa-cyan' },
    { label: 'View Offers', path: '/supplier/offers', color: 'qa-sky' },
  ];

  return (
    <div className="page-shell">
      <PageHeader title="Supplier Dashboard" description={`Welcome, ${user?.name ?? 'Supplier'}`} />

      <div className="stat-grid">
        {stats.map((stat, i) => <DashboardCard key={stat.id} stat={stat} index={i} />)}
      </div>

      <SupplierDashboardCharts
        contracts={myContracts}
        quotations={myQuotations}
        offers={myOffers}
        payments={myPayments}
      />

      <section className="page-section">
        <SectionTitle title="Quick Actions" />
        <QuickActionGrid actions={quickActions} />
      </section>

      <div className="content-grid">
        <section className="page-section">
          <SectionTitle title="My Contracts" />
          <DataTable
            columns={[
              { key: 'id', label: 'ID' },
              { key: 'title', label: 'Title' },
              { key: 'value', label: 'Value', render: (c) => formatCurrency(c.value) },
              { key: 'status', label: 'Status', render: (c) => <StatusBadge status={c.status} /> },
            ]}
            data={myContracts}
          />
        </section>
        <section className="page-section">
          <SectionTitle title="Recent Notifications" />
          <div className="space-y-2">
            {notifications.slice(0, 4).map((n) => (
              <div
                key={n.id}
                className={`card-hover py-3.5 transition-all ${!n.read ? 'border-l-4 border-l-primary-500 bg-primary-50/50 shadow-sm' : ''}`}
              >
                <p className="text-sm font-semibold text-slate-900">{n.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{n.message}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
