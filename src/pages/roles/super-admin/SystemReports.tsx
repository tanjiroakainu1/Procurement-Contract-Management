import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import AlertMessage from '../../../components/common/AlertMessage';
import { SuperAdminDashboardCharts } from '../../../components/charts';
import { getContracts, getSuppliers, getProcurementRequests, getAuditLogs, getUsers } from '../../../data';
import { formatCurrency } from '../../../utils/currency';

export default function SystemReports() {
  const [alert, setAlert] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState({ from: '2024-01-01', to: '2024-12-31' });

  const contracts = getContracts();
  const suppliers = getSuppliers();
  const procurementRequests = getProcurementRequests();
  const auditLogs = getAuditLogs();
  const users = getUsers();

  const totalValue = contracts.reduce((s, c) => s + c.value, 0);
  const activeContracts = contracts.filter((c) => c.status === 'active').length;
  const pendingRequests = procurementRequests.filter((r) => r.status === 'pending').length;

  const handleExport = (type: string) => {
    setAlert(`${type} report exported successfully`);
    setTimeout(() => setAlert(null), 3000);
  };

  const reports = [
    { id: 'procurement', title: 'Procurement Summary', description: `${procurementRequests.length} requests, ${pendingRequests} pending`, metric: formatCurrency(procurementRequests.reduce((s, r) => s + r.amount, 0)) },
    { id: 'contracts', title: 'Contract Overview', description: `${contracts.length} total contracts`, metric: formatCurrency(totalValue) },
    { id: 'suppliers', title: 'Supplier Performance', description: `${suppliers.length} registered suppliers`, metric: `${suppliers.length ? (suppliers.reduce((s, sup) => s + sup.rating, 0) / suppliers.length).toFixed(1) : '0'} avg rating` },
    { id: 'compliance', title: 'Compliance Report', description: 'Contract compliance status', metric: `${activeContracts} active` },
    { id: 'expiration', title: 'Expiration Report', description: 'Contracts nearing expiration', metric: `${contracts.filter((c) => c.status === 'expired').length} expired` },
    { id: 'audit', title: 'Audit Log Report', description: 'System activity summary', metric: `${auditLogs.length} events` },
  ];

  return (
    <div className="page-shell">
      <PageHeader title="System Reports" description="Generate and export system-wide reports" />
      {alert && <AlertMessage type="success" message={alert} onClose={() => setAlert(null)} />}
      <div className="card mb-6">
        <h3 className="mb-4 font-semibold text-slate-900">Report Parameters</h3>
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="label">From</label>
            <input type="date" className="input-field" value={dateRange.from} onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })} />
          </div>
          <div>
            <label className="label">To</label>
            <input type="date" className="input-field" value={dateRange.to} onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })} />
          </div>
        </div>
      </div>

      <SuperAdminDashboardCharts
        users={users}
        contracts={contracts}
        suppliers={suppliers}
        requests={procurementRequests}
        auditLogs={auditLogs}
        compact
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reports.map((report) => (
          <div key={report.id} className="report-card">
            <h4 className="font-bold text-slate-900">{report.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{report.description}</p>
            <p className="report-card-metric">{report.metric}</p>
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
