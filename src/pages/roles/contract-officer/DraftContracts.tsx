import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import Modal from '../../../components/common/Modal';
import AlertMessage from '../../../components/common/AlertMessage';
import { getContracts, saveContracts } from '../../../data';
import { AMOUNT_LABEL, formatCurrency } from '../../../utils/currency';
import type { Contract } from '../../../types';

export default function DraftContracts() {
  const [contracts, setContracts] = useState(() => getContracts().filter((c) => c.status === 'draft' || c.status === 'pending'));
  const [showEditor, setShowEditor] = useState(false);
  const [alert, setAlert] = useState<string | null>(null);
  const [draft, setDraft] = useState({ title: '', supplier: '', terms: '', value: '' });

  const refresh = () => setContracts(getContracts().filter((c) => c.status === 'draft' || c.status === 'pending'));

  const handleSaveDraft = () => {
    if (!draft.title) {
      setAlert('Title is required');
      return;
    }
    const all = getContracts();
    const newContract: Contract = {
      id: `C-${Date.now()}`,
      title: draft.title,
      supplier: draft.supplier,
      value: Number(draft.value) || 0,
      status: 'draft',
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      type: 'Service',
    };
    saveContracts([newContract, ...all]);
    refresh();
    setShowEditor(false);
    setDraft({ title: '', supplier: '', terms: '', value: '' });
    setAlert('Draft saved successfully');
    setTimeout(() => setAlert(null), 3000);
  };

  const handleSubmit = (id: string) => {
    const all = getContracts();
    saveContracts(all.map((c) => (c.id === id ? { ...c, status: 'pending' as const } : c)));
    refresh();
    setAlert('Contract submitted for approval');
    setTimeout(() => setAlert(null), 3000);
  };

  return (
    <div className="page-shell">
      <PageHeader title="Draft Contracts" description="Create and edit contract drafts" actions={<button onClick={() => setShowEditor(true)} className="btn-primary">New Draft</button>} />
      {alert && <AlertMessage type="success" message={alert} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'id', label: 'ID' },
          { key: 'title', label: 'Title' },
          { key: 'supplier', label: 'Supplier' },
          { key: 'value', label: 'Value', render: (c) => formatCurrency(c.value) },
          { key: 'status', label: 'Status', render: (c) => <StatusBadge status={c.status} /> },
        ]}
        data={contracts}
        actions={(c) => (
          c.status === 'draft' ? (
            <button type="button" onClick={() => handleSubmit(c.id)} className="btn-primary btn-sm">Submit for Approval</button>
          ) : null
        )}
      />
      <Modal isOpen={showEditor} onClose={() => setShowEditor(false)} title="Draft New Contract" size="lg">
        <div className="space-y-4">
          <div>
            <label className="label">Contract Title</label>
            <input className="input-field" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Supplier</label>
              <input className="input-field" value={draft.supplier} onChange={(e) => setDraft({ ...draft, supplier: e.target.value })} />
            </div>
            <div>
              <label className="label">{AMOUNT_LABEL}</label>
              <input type="number" className="input-field" value={draft.value} onChange={(e) => setDraft({ ...draft, value: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="label">Terms & Conditions</label>
            <textarea className="input-field min-h-[150px]" value={draft.terms} onChange={(e) => setDraft({ ...draft, terms: e.target.value })} placeholder="Enter contract terms..." />
          </div>
          <div className="modal-actions">
            <button type="button" onClick={() => setShowEditor(false)} className="btn-secondary">Cancel</button>
            <button type="button" onClick={handleSaveDraft} className="btn-primary">Save Draft</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
