import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import StatusBadge from '../../../components/common/StatusBadge';
import AlertMessage from '../../../components/common/AlertMessage';
import { getComplianceItems, saveComplianceItems } from '../../../data';

export default function ComplianceMonitoring() {
  const [items, setItems] = useState(getComplianceItems);
  const [filter, setFilter] = useState('all');
  const [alert, setAlert] = useState<string | null>(null);

  const filtered = filter === 'all' ? items : items.filter((i) => i.status === filter);

  const handleResolve = (contractId: string, obligation: string) => {
    const updated = items.map((i) =>
      i.contractId === contractId && i.obligation === obligation ? { ...i, status: 'compliant' as const } : i
    );
    setItems(updated);
    saveComplianceItems(updated);
    setAlert('Compliance issue marked as resolved');
    setTimeout(() => setAlert(null), 3000);
  };

  const stats = {
    compliant: items.filter((i) => i.status === 'compliant').length,
    atRisk: items.filter((i) => i.status === 'at-risk').length,
    nonCompliant: items.filter((i) => i.status === 'non-compliant').length,
  };

  return (
    <div className="page-shell">
      <PageHeader
        title="Compliance Monitoring"
        description="Track contract obligations and compliance status"
        actions={
          <select className="input-field w-auto" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="compliant">Compliant</option>
            <option value="at-risk">At Risk</option>
            <option value="non-compliant">Non-Compliant</option>
          </select>
        }
      />
      {alert && <AlertMessage type="success" message={alert} onClose={() => setAlert(null)} />}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="card text-center border-l-4 border-l-green-500">
          <p className="text-3xl font-bold text-green-600">{stats.compliant}</p>
          <p className="text-sm text-slate-500">Compliant</p>
        </div>
        <div className="card text-center border-l-4 border-l-yellow-500">
          <p className="text-3xl font-bold text-yellow-600">{stats.atRisk}</p>
          <p className="text-sm text-slate-500">At Risk</p>
        </div>
        <div className="card text-center border-l-4 border-l-red-500">
          <p className="text-3xl font-bold text-red-600">{stats.nonCompliant}</p>
          <p className="text-sm text-slate-500">Non-Compliant</p>
        </div>
      </div>
      <div className="space-y-3">
        {filtered.map((item) => (
          <div key={`${item.contractId}-${item.obligation}`} className="card flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-900">{item.obligation}</p>
              <p className="text-sm text-slate-500">{item.contractId} - {item.title}</p>
              <p className="text-xs text-slate-400 mt-1">Due: {item.dueDate}</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={item.status} />
              {item.status !== 'compliant' && (
                <button onClick={() => handleResolve(item.contractId, item.obligation)} className="btn-primary btn-sm">Resolve</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
