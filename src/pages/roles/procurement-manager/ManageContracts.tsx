import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import Modal from '../../../components/common/Modal';
import AlertMessage from '../../../components/common/AlertMessage';
import { getContracts, saveContracts } from '../../../data';
import { AMOUNT_LABEL, formatCurrency } from '../../../utils/currency';
import type { Contract } from '../../../types';

export default function ManageContracts() {
  const [contracts, setContracts] = useState(getContracts);
  const [showModal, setShowModal] = useState(false);
  const [alert, setAlert] = useState<string | null>(null);
  const [form, setForm] = useState({ title: '', supplier: '', value: '', type: 'Service', startDate: '', endDate: '' });

  const handleCreate = () => {
    if (!form.title || !form.supplier || !form.value) {
      setAlert('Please fill in all required fields');
      return;
    }
    const newContract: Contract = {
      id: `C-${String(contracts.length + 1).padStart(3, '0')}`,
      title: form.title,
      supplier: form.supplier,
      value: Number(form.value),
      status: 'draft',
      startDate: form.startDate,
      endDate: form.endDate,
      type: form.type,
    };
    const updated = [newContract, ...contracts];
    setContracts(updated);
    saveContracts(updated);
    setShowModal(false);
    setForm({ title: '', supplier: '', value: '', type: 'Service', startDate: '', endDate: '' });
    setAlert('Contract created successfully');
    setTimeout(() => setAlert(null), 3000);
  };

  return (
    <div className="page-shell">
      <PageHeader title="Manage Contracts" description="Create and manage procurement contracts" actions={<button onClick={() => setShowModal(true)} className="btn-primary">Create Contract</button>} />
      {alert && <AlertMessage type="success" message={alert} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'id', label: 'ID' },
          { key: 'title', label: 'Title' },
          { key: 'supplier', label: 'Supplier' },
          { key: 'value', label: 'Value', render: (c) => formatCurrency(c.value) },
          { key: 'status', label: 'Status', render: (c) => <StatusBadge status={c.status} /> },
          { key: 'endDate', label: 'End Date' },
        ]}
        data={contracts}
      />
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create Contract" size="lg">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label">Contract Title</label>
            <input className="input-field" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div>
            <label className="label">Supplier</label>
            <input className="input-field" value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })} />
          </div>
          <div>
            <label className="label">{AMOUNT_LABEL}</label>
            <input type="number" className="input-field" value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} />
          </div>
          <div>
            <label className="label">Type</label>
            <select className="input-field" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="Service">Service</option>
              <option value="Supply">Supply</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>
          <div>
            <label className="label">Start Date</label>
            <input type="date" className="input-field" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
          </div>
          <div>
            <label className="label">End Date</label>
            <input type="date" className="input-field" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
          </div>
        </div>
        <div className="modal-actions">
          <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
          <button type="button" onClick={handleCreate} className="btn-primary">Create</button>
        </div>
      </Modal>
    </div>
  );
}
