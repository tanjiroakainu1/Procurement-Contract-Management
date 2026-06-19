import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import AlertMessage from '../../../components/common/AlertMessage';
import { ContractOfficerDashboardCharts } from '../../../components/charts';
import { getContracts, getAmendments, getComplianceItems, getReviewTerms } from '../../../data';
import { formatCurrencyCompact } from '../../../utils/currency';

export default function ContractReports() {
  const [alert, setAlert] = useState<string | null>(null);
  const contracts = getContracts();
  const amendments = getAmendments();
  const complianceItems = getComplianceItems();
  const reviewTerms = getReviewTerms();

  const handleExport = (report: string) => {
    setAlert(`${report} exported successfully`);
    setTimeout(() => setAlert(null), 3000);
  };

  const reports = [
    { title: 'Contract Status Report', desc: `${contracts.length} contracts across all statuses`, metric: `${contracts.filter((c) => c.status === 'active').length} active` },
    { title: 'Renewal Forecast', desc: 'Contracts expiring in next 12 months', metric: `${contracts.filter((c) => new Date(c.endDate) < new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)).length} due soon` },
    { title: 'Compliance Summary', desc: 'Overall compliance rate and violations', metric: `${contracts.filter((c) => c.status === 'active').length} active` },
    { title: 'Amendment History', desc: 'All contract amendments and changes', metric: `${amendments.length} amendments` },
    { title: 'Value Analysis', desc: 'Contract values by category and supplier', metric: `${formatCurrencyCompact(contracts.reduce((s, c) => s + c.value, 0))} total` },
    { title: 'Document Audit', desc: 'Contract document completeness check', metric: `${contracts.length} contracts` },
  ];

  return (
    <div className="page-shell">
      <PageHeader title="Contract Reports" description="Generate contract management reports" />
      {alert && <AlertMessage type="success" message={alert} onClose={() => setAlert(null)} />}

      <ContractOfficerDashboardCharts
        contracts={contracts}
        complianceItems={complianceItems}
        amendments={amendments}
        reviewTerms={reviewTerms}
        compact
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reports.map((report) => (
          <div key={report.title} className="report-card">
            <h4 className="font-bold text-slate-900">{report.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{report.desc}</p>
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
