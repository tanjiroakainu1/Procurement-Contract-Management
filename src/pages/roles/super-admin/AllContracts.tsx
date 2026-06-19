import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import Modal from '../../../components/common/Modal';
import { getContracts } from '../../../data';
import { formatCurrency } from '../../../utils/currency';
import type { Contract } from '../../../types';

export default function AllContracts() {
  const [contracts] = useState(getContracts);
  const [selected, setSelected] = useState<Contract | null>(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? contracts : contracts.filter((c) => c.status === filter);

  return (
    <div className="page-shell">
      <PageHeader
        title="All Contracts"
        description="View and manage all system contracts"
        actions={
          <select className="input-field w-auto" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="draft">Draft</option>
            <option value="expired">Expired</option>
          </select>
        }
      />

      <DataTable
        columns={[
          { key: 'id', label: 'ID' },
          { key: 'title', label: 'Title' },
          { key: 'supplier', label: 'Supplier' },
          { key: 'type', label: 'Type' },
          { key: 'value', label: 'Value', render: (c) => formatCurrency(c.value) },
          { key: 'status', label: 'Status', render: (c) => <StatusBadge status={c.status} /> },
          { key: 'endDate', label: 'End Date' },
        ]}
        data={filtered}
        onRowClick={setSelected}
      />

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Contract Details" size="lg">
        {selected && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div><span className="text-sm text-slate-500">Contract ID</span><p className="font-medium">{selected.id}</p></div>
            <div><span className="text-sm text-slate-500">Status</span><p><StatusBadge status={selected.status} /></p></div>
            <div><span className="text-sm text-slate-500">Title</span><p className="font-medium">{selected.title}</p></div>
            <div><span className="text-sm text-slate-500">Supplier</span><p className="font-medium">{selected.supplier}</p></div>
            <div><span className="text-sm text-slate-500">Value</span><p className="font-medium">{formatCurrency(selected.value)}</p></div>
            <div><span className="text-sm text-slate-500">Type</span><p className="font-medium">{selected.type}</p></div>
            <div><span className="text-sm text-slate-500">Start Date</span><p className="font-medium">{selected.startDate}</p></div>
            <div><span className="text-sm text-slate-500">End Date</span><p className="font-medium">{selected.endDate}</p></div>
          </div>
        )}
      </Modal>
    </div>
  );
}
