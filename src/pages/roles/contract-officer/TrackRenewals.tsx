import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import StatusBadge from '../../../components/common/StatusBadge';
import AlertMessage from '../../../components/common/AlertMessage';
import { getContracts } from '../../../data';

export default function TrackRenewals() {
  const [contracts] = useState(getContracts);
  const [alert, setAlert] = useState<string | null>(null);

  const renewalContracts = contracts.map((c) => {
    const endDate = new Date(c.endDate);
    const today = new Date();
    const daysLeft = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return { ...c, daysLeft, renewalStatus: daysLeft < 0 ? 'expired' : daysLeft < 90 ? 'due-soon' : 'active' };
  }).sort((a, b) => a.daysLeft - b.daysLeft);

  const handleRenewal = (id: string) => {
    setAlert(`Renewal request initiated for contract ${id}`);
    setTimeout(() => setAlert(null), 3000);
  };

  const handleExtend = (id: string) => {
    setAlert(`Extension request submitted for contract ${id}`);
    setTimeout(() => setAlert(null), 3000);
  };

  return (
    <div className="page-shell">
      <PageHeader title="Track Contract Renewals" description="Monitor expiring contracts and manage renewals" />
      {alert && <AlertMessage type="success" message={alert} onClose={() => setAlert(null)} />}
      <div className="space-y-3">
        {renewalContracts.map((contract) => (
          <div key={contract.id} className={`card border-l-4 ${
            contract.renewalStatus === 'expired' ? 'border-l-red-500' :
            contract.renewalStatus === 'due-soon' ? 'border-l-yellow-500' : 'border-l-green-500'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-900">{contract.title}</p>
                <p className="text-sm text-slate-500">{contract.id} · {contract.supplier}</p>
                <p className="mt-1 text-sm">
                  {contract.daysLeft < 0
                    ? <span className="text-red-600 font-medium">Expired {Math.abs(contract.daysLeft)} days ago</span>
                    : <span className="text-slate-600">{contract.daysLeft} days remaining</span>
                  }
                </p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={contract.status} />
                <div className="flex gap-2">
                  <button onClick={() => handleRenewal(contract.id)} className="btn-primary btn-sm">Renew</button>
                  <button onClick={() => handleExtend(contract.id)} className="btn-secondary btn-sm">Extend</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
