import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import StatusBadge from '../../../components/common/StatusBadge';
import AlertMessage from '../../../components/common/AlertMessage';
import Modal from '../../../components/common/Modal';
import { getReviewTerms, saveReviewTerms, type ReviewItem } from '../../../data';

export default function ReviewTerms() {
  const [reviews, setReviews] = useState(getReviewTerms);
  const [alert, setAlert] = useState<string | null>(null);
  const [selectedReview, setSelectedReview] = useState<ReviewItem | null>(null);
  const [notes, setNotes] = useState('');

  const handleReview = (contractId: string, clause: string, status: 'approved' | 'flagged') => {
    const updated = reviews.map((r) =>
      r.contractId === contractId && r.clause === clause ? { ...r, status, notes } : r
    );
    setReviews(updated);
    saveReviewTerms(updated);
    setSelectedReview(null);
    setNotes('');
    setAlert(`Clause "${clause}" marked as ${status}`);
    setTimeout(() => setAlert(null), 3000);
  };

  return (
    <div className="page-shell">
      <PageHeader title="Review Contract Terms" description="Review and approve contract clauses and terms" />
      {alert && <AlertMessage type="success" message={alert} onClose={() => setAlert(null)} />}
      <div className="space-y-3">
        {reviews.map((review) => (
          <div key={`${review.contractId}-${review.clause}`} className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-medium text-slate-900">{review.clause}</p>
                <p className="text-sm text-slate-500">{review.contractId} - {review.title}</p>
                {review.notes && <p className="mt-2 text-sm text-slate-600 italic">{review.notes}</p>}
              </div>
              <StatusBadge status={review.status} />
            </div>
            {review.status === 'pending' && (
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => { setSelectedReview(review); setNotes(''); }}
                  className="btn-secondary btn-sm"
                >
                  Add Notes & Review
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <Modal
        isOpen={!!selectedReview}
        onClose={() => setSelectedReview(null)}
        title={selectedReview ? `Review: ${selectedReview.clause}` : 'Review'}
      >
        {selectedReview && (
          <>
            <textarea
              className="input-field min-h-[100px]"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add review notes..."
            />
            <div className="modal-actions">
              <button type="button" onClick={() => setSelectedReview(null)} className="btn-secondary">Cancel</button>
              <button
                type="button"
                onClick={() => handleReview(selectedReview.contractId, selectedReview.clause, 'flagged')}
                className="btn-warning"
              >
                Flag Issue
              </button>
              <button
                type="button"
                onClick={() => handleReview(selectedReview.contractId, selectedReview.clause, 'approved')}
                className="btn-success"
              >
                Approve
              </button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
