import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import AlertMessage from '../../../components/common/AlertMessage';
import { getProcurementRequests, addQuotation, getSupplierByEmail } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { AMOUNT_LABEL, formatCurrency } from '../../../utils/currency';

export default function SubmitQuotation() {
  const { user } = useAuth();
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [form, setForm] = useState({
    procurementId: '', amount: '', deliveryDays: '', notes: '', validUntil: '',
  });

  const openRequests = getProcurementRequests().filter((r) => r.status === 'approved' || r.status === 'in-progress');
  const supplier = user ? getSupplierByEmail(user.email) : undefined;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.procurementId || !form.amount) {
      setAlert({ type: 'error', message: 'Please fill in all required fields' });
      return;
    }
    if (!supplier) {
      setAlert({ type: 'error', message: 'Supplier profile not found for your account' });
      return;
    }
    addQuotation({
      id: `Q-${Date.now()}`,
      procurementId: form.procurementId,
      supplierId: supplier.id,
      amount: Number(form.amount),
      status: 'submitted',
      submittedAt: new Date().toISOString().split('T')[0],
    });
    setAlert({ type: 'success', message: 'Quotation submitted successfully' });
    setForm({ procurementId: '', amount: '', deliveryDays: '', notes: '', validUntil: '' });
  };

  return (
    <div className="page-shell">
      <PageHeader title="Submit Quotation" description="Submit quotations and proposals for procurement requests" />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <div className="grid gap-8 lg:grid-cols-2">
        <form onSubmit={handleSubmit} className="card space-y-4">
          <h3 className="font-semibold text-slate-900">Quotation Details</h3>
          <div>
            <label className="label">Procurement Request *</label>
            <select className="input-field" value={form.procurementId} onChange={(e) => setForm({ ...form, procurementId: e.target.value })}>
              <option value="">Select request...</option>
              {openRequests.map((r) => (
                <option key={r.id} value={r.id}>{r.id} - {r.title} ({formatCurrency(r.amount)})</option>
              ))}
            </select>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">{AMOUNT_LABEL} *</label>
              <input type="number" className="input-field" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
            </div>
            <div>
              <label className="label">Delivery (days)</label>
              <input type="number" className="input-field" value={form.deliveryDays} onChange={(e) => setForm({ ...form, deliveryDays: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="label">Valid Until</label>
            <input type="date" className="input-field" value={form.validUntil} onChange={(e) => setForm({ ...form, validUntil: e.target.value })} />
          </div>
          <div>
            <label className="label">Proposal Notes</label>
            <textarea className="input-field min-h-[100px]" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Describe your proposal..." />
          </div>
          <div>
            <label className="label">Attach Proposal Document</label>
            <input type="file" className="input-field" accept=".pdf,.doc,.docx" />
          </div>
          <button type="submit" className="btn-primary">Submit Quotation</button>
        </form>
        <div className="card">
          <h3 className="mb-4 font-semibold text-slate-900">Open Procurement Requests</h3>
          <div className="space-y-3">
            {openRequests.map((r) => (
              <div key={r.id} className="rounded-lg border border-slate-200 p-4">
                <p className="font-medium text-slate-900">{r.title}</p>
                <p className="text-sm text-slate-500">{r.id} · {r.department} · Budget: {formatCurrency(r.amount)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
