import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import Modal from '../../../components/common/Modal';
import AlertMessage from '../../../components/common/AlertMessage';
import { getProcurementRequests, saveProcurementRequests } from '../../../data';
import { formatCurrency } from '../../../utils/currency';
import type { ProcurementRequest } from '../../../types';

export default function ManageProcurement() {
  const [requests, setRequests] = useState(getProcurementRequests);
  const [selected, setSelected] = useState<ProcurementRequest | null>(null);
  const [alert, setAlert] = useState<string | null>(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? requests : requests.filter((r) => r.status === filter);

  const updateStatus = (id: string, status: ProcurementRequest['status']) => {
    const updated = requests.map((r) => (r.id === id ? { ...r, status } : r));
    setRequests(updated);
    saveProcurementRequests(updated);
    setAlert(`Request ${id} ${status}`);
    setSelected(null);
    setTimeout(() => setAlert(null), 3000);
  };

  return (
    <div className="page-shell">
      <PageHeader
        title="Manage Procurement"
        description="Review and manage procurement processes"
        actions={
          <select className="input-field w-auto" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="in-progress">In Progress</option>
            <option value="rejected">Rejected</option>
          </select>
        }
      />
      {alert && <AlertMessage type="success" message={alert} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'id', label: 'ID' },
          { key: 'title', label: 'Title' },
          { key: 'department', label: 'Department' },
          { key: 'amount', label: 'Amount', render: (r) => formatCurrency(r.amount) },
          { key: 'requestedBy', label: 'Requested By' },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        ]}
        data={filtered}
        onRowClick={setSelected}
        actions={(r) => (
          <div className="btn-actions">
            {r.status === 'pending' && (
              <>
                <button type="button" onClick={(e) => { e.stopPropagation(); updateStatus(r.id, 'approved'); }} className="btn-success btn-sm">Approve</button>
                <button type="button" onClick={(e) => { e.stopPropagation(); updateStatus(r.id, 'rejected'); }} className="btn-danger btn-sm">Reject</button>
              </>
            )}
            {r.status === 'approved' && (
              <button type="button" onClick={(e) => { e.stopPropagation(); updateStatus(r.id, 'in-progress'); }} className="btn-info btn-sm">Start</button>
            )}
          </div>
        )}
      />
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Request Details">
        {selected && (
          <div className="space-y-3">
            <div><span className="text-sm text-slate-500">ID</span><p className="font-medium">{selected.id}</p></div>
            <div><span className="text-sm text-slate-500">Title</span><p className="font-medium">{selected.title}</p></div>
            <div><span className="text-sm text-slate-500">Department</span><p className="font-medium">{selected.department}</p></div>
            <div><span className="text-sm text-slate-500">Amount</span><p className="font-medium">{formatCurrency(selected.amount)}</p></div>
            <div><span className="text-sm text-slate-500">Status</span><p><StatusBadge status={selected.status} /></p></div>
          </div>
        )}
      </Modal>
    </div>
  );
}
