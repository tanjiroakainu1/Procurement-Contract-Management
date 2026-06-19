import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import Modal from '../../../components/common/Modal';
import { getContractsForSupplier } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { formatCurrency } from '../../../utils/currency';
import type { Contract } from '../../../types';

export default function ViewContracts() {
  const { user } = useAuth();
  const [contracts] = useState(() => getContractsForSupplier(user?.email ?? ''));
  const [selected, setSelected] = useState<Contract | null>(null);

  return (
    <div className="page-shell">
      <PageHeader title="View Contracts" description="View your contract details and terms" />
      <DataTable
        columns={[
          { key: 'id', label: 'ID' },
          { key: 'title', label: 'Title' },
          { key: 'type', label: 'Type' },
          { key: 'value', label: 'Value', render: (c) => formatCurrency(c.value) },
          { key: 'status', label: 'Status', render: (c) => <StatusBadge status={c.status} /> },
          { key: 'endDate', label: 'End Date' },
        ]}
        data={contracts}
        onRowClick={setSelected}
      />
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Contract Details" size="lg">
        {selected && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><span className="text-sm text-slate-500">Contract ID</span><p className="font-medium">{selected.id}</p></div>
              <div><span className="text-sm text-slate-500">Status</span><p><StatusBadge status={selected.status} /></p></div>
              <div><span className="text-sm text-slate-500">Title</span><p className="font-medium">{selected.title}</p></div>
              <div><span className="text-sm text-slate-500">Type</span><p className="font-medium">{selected.type}</p></div>
              <div><span className="text-sm text-slate-500">Value</span><p className="font-medium">{formatCurrency(selected.value)}</p></div>
              <div><span className="text-sm text-slate-500">Period</span><p className="font-medium">{selected.startDate} to {selected.endDate}</p></div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
