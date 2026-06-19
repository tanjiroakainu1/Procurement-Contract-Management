import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../../components/common/PageHeader';
import AlertMessage from '../../../components/common/AlertMessage';
import { addProcurementRequest, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { AMOUNT_LABEL } from '../../../utils/currency';

export default function CreateProcurementRequest() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [form, setForm] = useState({
    title: '', department: '', amount: '', description: '', priority: 'medium', requiredBy: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.department || !form.amount) {
      setAlert({ type: 'error', message: 'Please fill in all required fields' });
      return;
    }
    const newRequest = {
      id: `PR-${Date.now()}`,
      title: form.title,
      department: form.department,
      amount: Number(form.amount),
      status: 'pending' as const,
      createdAt: new Date().toISOString().split('T')[0],
      requestedBy: user?.name ?? 'Unknown',
    };
    addProcurementRequest(newRequest);
    if (user) addAuditLog('Procurement Request Created', user.email, `Created ${newRequest.id}: ${newRequest.title}`);
    setAlert({ type: 'success', message: `Procurement request "${form.title}" created successfully` });
    setTimeout(() => navigate('/procurement-manager/manage'), 1500);
  };

  return (
    <div className="page-shell">
      <PageHeader title="Create Procurement Request" description="Submit a new procurement request for approval" />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <form onSubmit={handleSubmit} className="card max-w-2xl space-y-4">
        <div>
          <label className="label">Request Title *</label>
          <input className="input-field" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g., New Server Equipment" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Department *</label>
            <select className="input-field" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>
              <option value="">Select department</option>
              <option value="IT">IT</option>
              <option value="Admin">Admin</option>
              <option value="Marketing">Marketing</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
            </select>
          </div>
          <div>
            <label className="label">{AMOUNT_LABEL} *</label>
            <input type="number" className="input-field" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Priority</label>
            <select className="input-field" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
          <div>
            <label className="label">Required By</label>
            <input type="date" className="input-field" value={form.requiredBy} onChange={(e) => setForm({ ...form, requiredBy: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="label">Description</label>
          <textarea className="input-field min-h-[100px]" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe the procurement need..." />
        </div>
        <div className="btn-actions pt-2">
          <button type="submit" className="btn-primary">Submit Request</button>
          <button type="button" onClick={() => navigate('/procurement-manager')} className="btn-secondary">Cancel</button>
        </div>
      </form>
    </div>
  );
}
