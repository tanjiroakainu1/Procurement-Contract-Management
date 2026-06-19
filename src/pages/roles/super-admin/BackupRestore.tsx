import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import AlertMessage from '../../../components/common/AlertMessage';
import { getBackups, saveBackups, type BackupRecord } from '../../../data';

export default function BackupRestore() {
  const [backups, setBackups] = useState(getBackups);
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'info'; message: string } | null>(null);

  const handleBackup = () => {
    setIsBackingUp(true);
    setTimeout(() => {
      const newBackup: BackupRecord = {
        id: `B-${Date.now()}`,
        date: new Date().toLocaleString(),
        size: '246 MB',
        type: 'manual',
      };
      const updated = [newBackup, ...backups];
      setBackups(updated);
      saveBackups(updated);
      setIsBackingUp(false);
      setAlert({ type: 'success', message: 'Backup completed successfully' });
    }, 2000);
  };

  const handleRestore = (id: string) => {
    if (confirm('Are you sure you want to restore from this backup? This will overwrite current data.')) {
      setAlert({ type: 'info', message: `Restoring from backup ${id}...` });
      setTimeout(() => {
        setAlert({ type: 'success', message: `System restored from backup ${id}` });
      }, 1500);
    }
  };

  return (
    <div className="page-shell">
      <PageHeader
        title="Backup & Restore"
        description="Manage system data backups and recovery"
        actions={
          <button onClick={handleBackup} disabled={isBackingUp} className="btn-primary">
            {isBackingUp ? 'Backing up...' : 'Create Backup Now'}
          </button>
        }
      />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <div className="card mb-6">
        <h3 className="mb-2 font-semibold text-slate-900">Backup Schedule</h3>
        <p className="text-sm text-slate-500">Automatic daily backups at 2:00 AM. Last backup: {backups[0]?.date}</p>
        <div className="mt-4 flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" defaultChecked className="h-4 w-4 rounded text-primary-600" />
            Enable automatic backups
          </label>
          <select className="input-field w-auto text-sm">
            <option>Daily at 2:00 AM</option>
            <option>Weekly on Sunday</option>
            <option>Monthly on 1st</option>
          </select>
        </div>
      </div>
      <div className="card">
        <h3 className="mb-4 font-semibold text-slate-900">Backup History</h3>
        <div className="divide-y divide-slate-100">
          {backups.map((backup) => (
            <div key={backup.id} className="flex items-center justify-between py-4">
              <div>
                <p className="font-medium text-slate-900">{backup.id}</p>
                <p className="text-sm text-slate-500">{backup.date} · {backup.size} · {backup.type}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleRestore(backup.id)} className="btn-secondary btn-sm">Restore</button>
                <button className="btn-secondary btn-sm">Download</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
