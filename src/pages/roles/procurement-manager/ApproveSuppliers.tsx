import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import StatusBadge from '../../../components/common/StatusBadge';
import AlertMessage from '../../../components/common/AlertMessage';
import { getSuppliers, saveSuppliers } from '../../../data';
import type { Supplier } from '../../../types';

export default function ApproveSuppliers() {
  const [suppliers, setSuppliers] = useState(getSuppliers);
  const [alert, setAlert] = useState<string | null>(null);

  const handleAction = (id: string, action: 'active' | 'suspended') => {
    const updated = suppliers.map((s) => (s.id === id ? { ...s, status: action } : s));
    setSuppliers(updated);
    saveSuppliers(updated);
    const supplier = suppliers.find((s) => s.id === id);
    setAlert(`Supplier "${supplier?.name}" ${action === 'active' ? 'approved' : 'suspended'}`);
    setTimeout(() => setAlert(null), 3000);
  };

  return (
    <div className="page-shell">
      <PageHeader title="Approve Suppliers" description="Review and approve supplier selections" />
      {alert && <AlertMessage type="success" message={alert} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[
          { key: 'name', label: 'Supplier' },
          { key: 'category', label: 'Category' },
          { key: 'email', label: 'Email' },
          { key: 'rating', label: 'Rating', render: (s: Supplier) => `${s.rating}/5.0` },
          { key: 'status', label: 'Status', render: (s) => <StatusBadge status={s.status} /> },
        ]}
        data={suppliers}
        actions={(s) => (
          <div className="btn-actions">
            {s.status !== 'active' && (
              <button type="button" onClick={() => handleAction(s.id, 'active')} className="btn-success btn-sm">Approve</button>
            )}
            {s.status === 'active' && (
              <button type="button" onClick={() => handleAction(s.id, 'suspended')} className="btn-danger btn-sm">Suspend</button>
            )}
          </div>
        )}
      />
    </div>
  );
}
