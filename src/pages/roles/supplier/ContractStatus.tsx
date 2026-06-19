import PageHeader from '../../../components/common/PageHeader';
import StatusBadge from '../../../components/common/StatusBadge';
import { getContractsForSupplier } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { formatCurrency } from '../../../utils/currency';

export default function ContractStatus() {
  const { user } = useAuth();
  const contracts = getContractsForSupplier(user?.email ?? '');

  const timeline = [
    { step: 'Quotation Submitted', date: '2024-01-05', completed: true },
    { step: 'Quotation Accepted', date: '2024-01-10', completed: true },
    { step: 'Contract Drafted', date: '2024-01-12', completed: true },
    { step: 'Contract Signed', date: '2024-01-15', completed: true },
    { step: 'Contract Active', date: '2024-01-15', completed: true },
    { step: 'Renewal Due', date: '2025-01-14', completed: false },
  ];

  return (
    <div className="page-shell">
      <PageHeader title="Contract Status" description="Monitor the status of your contracts" />
      {contracts.length === 0 ? (
        <div className="card text-center text-slate-500">No contracts found for your account</div>
      ) : (
        <div className="space-y-6">
          {contracts.map((contract) => (
            <div key={contract.id} className="card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-semibold text-slate-900">{contract.title}</p>
                  <p className="text-sm text-slate-500">{contract.id} · {formatCurrency(contract.value)}</p>
                </div>
                <StatusBadge status={contract.status} />
              </div>
              <div className="relative">
                {timeline.map((item, index) => (
                  <div key={item.step} className="flex gap-4 pb-6 last:pb-0">
                    <div className="flex flex-col items-center">
                      <div className={`h-4 w-4 rounded-full ${item.completed ? 'bg-green-500' : 'bg-slate-300'}`} />
                      {index < timeline.length - 1 && (
                        <div className={`w-0.5 flex-1 ${item.completed ? 'bg-green-500' : 'bg-slate-200'}`} />
                      )}
                    </div>
                    <div className="pb-2">
                      <p className={`text-sm font-medium ${item.completed ? 'text-slate-900' : 'text-slate-400'}`}>{item.step}</p>
                      <p className="text-xs text-slate-500">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
