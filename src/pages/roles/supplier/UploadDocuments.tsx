import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import AlertMessage from '../../../components/common/AlertMessage';
import { getSupplierDocuments, getSupplierDocsForSupplier, saveSupplierDocuments, type SupplierDocument } from '../../../data';
import { useAuth } from '../../../context/AuthContext';

export default function UploadDocuments() {
  const { user } = useAuth();
  const email = user?.email ?? '';
  const [documents, setDocuments] = useState(() => getSupplierDocsForSupplier(email));
  const [alert, setAlert] = useState<string | null>(null);
  const [docType, setDocType] = useState('');

  const refresh = () => setDocuments(getSupplierDocsForSupplier(email));

  const handleUpload = () => {
    if (!docType || !email) {
      setAlert('Please select document type');
      return;
    }
    const newDoc: SupplierDocument = {
      id: `D-${Date.now()}`,
      name: `${docType} Document`,
      type: docType,
      status: 'uploaded',
      uploadedAt: new Date().toISOString().split('T')[0],
      supplierEmail: email,
    };
    saveSupplierDocuments([newDoc, ...getSupplierDocuments()]);
    refresh();
    setDocType('');
    setAlert('Document uploaded successfully');
    setTimeout(() => setAlert(null), 3000);
  };

  const statusColors: Record<string, string> = {
    uploaded: 'bg-cyan-100 text-cyan-800',
    verified: 'bg-emerald-100 text-emerald-800',
    expired: 'bg-red-100 text-red-800',
    required: 'bg-sky-100 text-sky-800',
  };

  return (
    <div className="page-shell">
      <PageHeader title="Upload Documents" description="Upload required supplier documents and certifications" />
      {alert && <AlertMessage type="success" message={alert} onClose={() => setAlert(null)} />}
      <div className="card mb-6">
        <h3 className="mb-4 font-semibold text-slate-900">Upload New Document</h3>
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="label">Document Type</label>
            <select className="input-field" value={docType} onChange={(e) => setDocType(e.target.value)}>
              <option value="">Select type...</option>
              <option value="Certification">Certification</option>
              <option value="Insurance">Insurance</option>
              <option value="Tax">Tax Document</option>
              <option value="Legal">Legal Document</option>
              <option value="Financial">Financial Statement</option>
            </select>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="label">File</label>
            <input type="file" className="input-field" accept=".pdf,.doc,.docx,.jpg,.png" />
          </div>
          <button onClick={handleUpload} className="btn-primary">Upload</button>
        </div>
      </div>
      <div className="card">
        <h3 className="mb-4 font-semibold text-slate-900">My Documents</h3>
        <div className="divide-y divide-slate-100">
          {documents.map((doc) => (
            <div key={doc.id} className="flex items-center justify-between py-4">
              <div>
                <p className="font-medium text-slate-900">{doc.name}</p>
                <p className="text-sm text-slate-500">{doc.type} {doc.uploadedAt && `· Uploaded ${doc.uploadedAt}`}</p>
              </div>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${statusColors[doc.status]}`}>
                {doc.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
