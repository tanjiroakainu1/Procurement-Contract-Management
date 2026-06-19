import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import StatusBadge from '../../../components/common/StatusBadge';
import { getContracts } from '../../../data';
import { formatCurrency } from '../../../utils/currency';

export default function TrackContractStatus() {
  const [contracts] = useState(getContracts);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);

  const statusGroups = [
    { status: 'draft', label: 'Draft', color: 'border-slate-300 bg-slate-50' },
    { status: 'pending', label: 'Pending Approval', color: 'border-sky-300 bg-sky-50' },
    { status: 'active', label: 'Active', color: 'border-emerald-300 bg-emerald-50' },
    { status: 'expired', label: 'Expired', color: 'border-cyan-300 bg-cyan-50' },
    { status: 'terminated', label: 'Terminated', color: 'border-red-300 bg-red-50' },
  ];

  const filtered = selectedStatus ? contracts.filter((c) => c.status === selectedStatus) : contracts;

  return (
    <div className="page-shell">
      <PageHeader title="Track Contract Status" description="Monitor contract lifecycle and status" />
      <div className="mb-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {statusGroups.map((group) => {
          const count = contracts.filter((c) => c.status === group.status).length;
          return (
            <button
              key={group.status}
              type="button"
              onClick={() => setSelectedStatus(selectedStatus === group.status ? null : group.status)}
              className={`btn-filter ${group.color} ${selectedStatus === group.status ? 'btn-filter-active' : ''}`}
            >
              <p className="text-2xl font-bold text-slate-900">{count}</p>
              <p className="text-sm text-slate-600">{group.label}</p>
            </button>
          );
        })}
      </div>
      <div className="space-y-3">
        {filtered.map((contract) => (
          <div key={contract.id} className="card flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-900">{contract.title}</p>
              <p className="text-sm text-slate-500">{contract.id} · {contract.supplier} · {formatCurrency(contract.value)}</p>
            </div>
            <div className="text-right">
              <StatusBadge status={contract.status} />
              <p className="mt-1 text-xs text-slate-400">{contract.startDate} → {contract.endDate}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
