import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import Modal from '../../../components/common/Modal';
import AlertMessage from '../../../components/common/AlertMessage';
import { getAmendments, saveAmendments, type Amendment } from '../../../data';

export default function ManageAmendments() {
  const [amendments, setAmendments] = useState(getAmendments);
  const [showModal, setShowModal] = useState(false);
  const [alert, setAlert] = useState<string | null>(null);
  const [form, setForm] = useState({ contractId: '', title: '', description: '' });

  const handleCreate = () => {
    if (!form.contractId || !form.title) {
      setAlert('Please fill in required fields');
      return;
    }
    const newAmendment: Amendment = {
      id: `AM-${Date.now()}`,
      ...form,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
    };
    const updated = [newAmendment, ...amendments];
    setAmendments(updated);
    saveAmendments(updated);
    setShowModal(false);
    setForm({ contractId: '', title: '', description: '' });
    setAlert('Amendment created');
    setTimeout(() => setAlert(null), 3000);
  };

  const updateStatus = (id: string, status: Amendment['status']) => {
    const updated = amendments.map((a) => (a.id === id ? { ...a, status } : a));
    setAmendments(updated);
    saveAmendments(updated);
    setAlert(`Amendment ${id} ${status}`);
    setTimeout(() => setAlert(null), 3000);
  };

  return (
    <div className="page-shell">
      <PageHeader title="Manage Amendments" description="Create and track contract amendments" actions={<button onClick={() => setShowModal(true)} className="btn-primary">New Amendment</button>} />
      {alert && <AlertMessage type="success" message={alert} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'id', label: 'ID' },
          { key: 'contractId', label: 'Contract' },
          { key: 'title', label: 'Title' },
          { key: 'description', label: 'Description' },
          { key: 'status', label: 'Status', render: (a) => <StatusBadge status={a.status} /> },
          { key: 'createdAt', label: 'Date' },
        ]}
        data={amendments}
        actions={(a) => (
          a.status === 'pending' ? (
            <div className="btn-actions">
              <button type="button" onClick={() => updateStatus(a.id, 'approved')} className="btn-success btn-sm">Approve</button>
              <button type="button" onClick={() => updateStatus(a.id, 'rejected')} className="btn-danger btn-sm">Reject</button>
            </div>
          ) : null
        )}
      />
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create Amendment">
        <div className="space-y-4">
          <div>
            <label className="label">Contract ID</label>
            <input className="input-field" value={form.contractId} onChange={(e) => setForm({ ...form, contractId: e.target.value })} placeholder="e.g., C-001" />
          </div>
          <div>
            <label className="label">Amendment Title</label>
            <input className="input-field" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div>
            <label className="label">Description</label>
            <textarea className="input-field min-h-[80px]" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="modal-actions">
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
            <button type="button" onClick={handleCreate} className="btn-primary">Create</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
