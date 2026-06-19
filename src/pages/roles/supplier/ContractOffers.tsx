import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import StatusBadge from '../../../components/common/StatusBadge';
import AlertMessage from '../../../components/common/AlertMessage';
import Modal from '../../../components/common/Modal';
import { getOffersForSupplier, updateContractOffer, type ContractOffer } from '../../../data';
import { useAuth } from '../../../context/AuthContext';
import { formatCurrency } from '../../../utils/currency';

export default function ContractOffers() {
  const { user } = useAuth();
  const email = user?.email ?? '';
  const [offers, setOffers] = useState(() => getOffersForSupplier(email));
  const [alert, setAlert] = useState<string | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<ContractOffer | null>(null);

  const handleResponse = (id: string, response: 'accepted' | 'rejected') => {
    updateContractOffer(id, { status: response });
    setOffers(getOffersForSupplier(email));
    setSelectedOffer(null);
    setAlert(`Offer ${id} ${response}`);
    setTimeout(() => setAlert(null), 3000);
  };

  return (
    <div className="page-shell">
      <PageHeader title="Contract Offers" description="Review and respond to contract offers" />
      {alert && <AlertMessage type="success" message={alert} onClose={() => setAlert(null)} />}
      <div className="space-y-4">
        {offers.length === 0 ? (
          <div className="card text-center text-slate-500">No contract offers at this time</div>
        ) : (
          offers.map((offer) => (
            <div key={offer.id} className="card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-slate-900">{offer.title}</p>
                  <p className="text-sm text-slate-500">{offer.id} · {offer.duration} · {formatCurrency(offer.value)}</p>
                  <p className="text-xs text-slate-400 mt-1">Received: {offer.receivedAt} · Expires: {offer.expiresAt}</p>
                </div>
                <StatusBadge status={offer.status} />
              </div>
              {offer.status === 'pending' && (
                <div className="mt-4 btn-actions">
                  <button type="button" onClick={() => setSelectedOffer(offer)} className="btn-secondary btn-sm">View Details</button>
                  <button type="button" onClick={() => handleResponse(offer.id, 'accepted')} className="btn-success btn-sm">Accept</button>
                  <button type="button" onClick={() => handleResponse(offer.id, 'rejected')} className="btn-danger btn-sm">Reject</button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <Modal
        isOpen={!!selectedOffer}
        onClose={() => setSelectedOffer(null)}
        title={selectedOffer?.title ?? 'Offer Details'}
      >
        {selectedOffer && (
          <>
            <div className="space-y-2 text-sm text-slate-600">
              <p><strong>Value:</strong> {formatCurrency(selectedOffer.value)}</p>
              <p><strong>Duration:</strong> {selectedOffer.duration}</p>
            </div>
            <div className="modal-actions">
              <button type="button" onClick={() => setSelectedOffer(null)} className="btn-secondary">Close</button>
              <button type="button" onClick={() => handleResponse(selectedOffer.id, 'accepted')} className="btn-success">Accept Offer</button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
