import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import AlertMessage from '../../../components/common/AlertMessage';
import { getSettings, saveSettings, addAuditLog } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { THRESHOLD_LABEL, formatCurrency } from '../../../utils/currency';

export default function ProcurementSettings() {
  const { user } = useAuth();
  const [settings, setSettings] = useState(getSettings);
  const [alert, setAlert] = useState<{ type: 'success'; message: string } | null>(null);

  const handleSave = () => {
    saveSettings({ ...settings, currency: 'PHP' });
    if (user) addAuditLog('Settings Updated', user.email, 'Procurement settings saved');
    setAlert({ type: 'success', message: 'Procurement settings saved successfully' });
  };

  return (
    <div className="page-shell">
      <PageHeader
        title="Procurement Settings"
        description="Configure system-wide procurement parameters"
        actions={<button onClick={handleSave} className="btn-primary">Save Settings</button>}
      />

      {alert && <AlertMessage type="success" message={alert.message} onClose={() => setAlert(null)} />}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card space-y-4">
          <h3 className="font-semibold text-slate-900">Approval Settings</h3>
          <div>
            <label className="label">{THRESHOLD_LABEL}</label>
            <input
              type="number"
              className="input-field"
              value={settings.approvalThreshold}
              onChange={(e) => setSettings({ ...settings, approvalThreshold: Number(e.target.value) })}
            />
            <p className="mt-1 text-xs text-slate-500">
              Contracts above {formatCurrency(settings.approvalThreshold)} require additional approval
            </p>
          </div>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={settings.requireDualApproval}
              onChange={(e) => setSettings({ ...settings, requireDualApproval: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-primary-600"
            />
            <span className="text-sm text-slate-700">Require dual approval for high-value contracts</span>
          </label>
        </div>

        <div className="card space-y-4">
          <h3 className="font-semibold text-slate-900">Contract Settings</h3>
          <div>
            <label className="label">Auto-Renewal Reminder (days before expiry)</label>
            <input
              type="number"
              className="input-field"
              value={settings.autoRenewalDays}
              onChange={(e) => setSettings({ ...settings, autoRenewalDays: Number(e.target.value) })}
            />
          </div>
          <div>
            <label className="label">Max Contract Duration (months)</label>
            <input
              type="number"
              className="input-field"
              value={settings.maxContractDuration}
              onChange={(e) => setSettings({ ...settings, maxContractDuration: Number(e.target.value) })}
            />
          </div>
        </div>

        <div className="card space-y-4">
          <h3 className="font-semibold text-slate-900">Notification Settings</h3>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-primary-600"
            />
            <span className="text-sm text-slate-700">Enable email notifications</span>
          </label>
        </div>

        <div className="card space-y-4">
          <h3 className="font-semibold text-slate-900">General Settings</h3>
          <div>
            <label className="label">System Currency</label>
            <div className="input-field flex items-center bg-slate-50 text-slate-700">
              PHP — Philippine Peso (₱)
            </div>
            <p className="mt-1 text-xs text-slate-500">All amounts across the system are displayed in Philippine Peso</p>
          </div>
        </div>
      </div>
    </div>
  );
}
