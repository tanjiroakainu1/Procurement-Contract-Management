import { useState } from 'react';
import MetricCard from '../../../components/common/MetricCard';
import PageHeader from '../../../components/common/PageHeader';
import AlertMessage from '../../../components/common/AlertMessage';
import { ProcurementDashboardCharts } from '../../../components/charts';
import { getProcurementRequests, getContracts, getSuppliers } from '../../../data';
import { formatCurrencyCompact } from '../../../utils/currency';

export default function ProcurementReports() {
  const [alert, setAlert] = useState<string | null>(null);
  const procurementRequests = getProcurementRequests();
  const contracts = getContracts();
  const suppliers = getSuppliers();

  const totalRequests = procurementRequests.length;
  const approvedRequests = procurementRequests.filter((r) => r.status === 'approved').length;
  const totalSpent = procurementRequests.filter((r) => r.status === 'approved').reduce((s, r) => s + r.amount, 0);
  const activeContracts = contracts.filter((c) => c.status === 'active').length;

  const handleExport = (report: string) => {
    setAlert(`${report} exported successfully`);
    setTimeout(() => setAlert(null), 3000);
  };

  return (
    <div className="page-shell">
      <PageHeader title="Procurement Reports" description="Generate procurement performance reports" />
      {alert && <AlertMessage type="success" message={alert} onClose={() => setAlert(null)} />}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard value={totalRequests} label="Total Requests" tone="primary" />
        <MetricCard value={approvedRequests} label="Approved" tone="emerald" />
        <MetricCard value={formatCurrencyCompact(totalSpent)} label="Total Spent" tone="teal" />
        <MetricCard value={activeContracts} label="Active Contracts" tone="cyan" />
      </div>

      <ProcurementDashboardCharts
        requests={procurementRequests}
        contracts={contracts}
        suppliers={suppliers}
        compact
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {[
          { title: 'Request Summary', desc: 'Overview of all procurement requests' },
          { title: 'Budget Analysis', desc: 'Spending by department and category' },
          { title: 'Supplier Performance', desc: 'Supplier ratings and delivery metrics' },
          { title: 'Contract Pipeline', desc: 'Contracts by status and timeline' },
        ].map((report) => (
          <div key={report.title} className="report-card">
            <h4 className="font-bold text-slate-900">{report.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{report.desc}</p>
            <div className="mt-4 flex gap-2">
              <button onClick={() => handleExport(report.title)} className="btn-primary btn-sm">Export PDF</button>
              <button onClick={() => handleExport(report.title)} className="btn-secondary btn-sm">Export CSV</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
