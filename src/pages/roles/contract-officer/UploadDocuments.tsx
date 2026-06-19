import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import AlertMessage from '../../../components/common/AlertMessage';
import { getContracts, getContractDocuments, saveContractDocuments, type ContractDocument } from '../../../data';

export default function UploadDocuments() {
  const [files, setFiles] = useState(getContractDocuments);
  const [selectedContract, setSelectedContract] = useState('');
  const [alert, setAlert] = useState<string | null>(null);
  const contracts = getContracts();

  const handleUpload = () => {
    if (!selectedContract) {
      setAlert('Please select a contract');
      return;
    }
    const newFile: ContractDocument = {
      id: `F-${Date.now()}`,
      name: `Document_${Date.now()}.pdf`,
      contractId: selectedContract,
      size: '1.5 MB',
      uploadedAt: new Date().toISOString().split('T')[0],
    };
    const updated = [newFile, ...files];
    setFiles(updated);
    saveContractDocuments(updated);
    setAlert('Document uploaded successfully');
    setTimeout(() => setAlert(null), 3000);
  };

  const handleDelete = (id: string) => {
    const updated = files.filter((f) => f.id !== id);
    setFiles(updated);
    saveContractDocuments(updated);
    setAlert('Document deleted');
    setTimeout(() => setAlert(null), 3000);
  };

  return (
    <div className="page-shell">
      <PageHeader title="Upload Contract Documents" description="Manage contract-related documents" />
      {alert && <AlertMessage type="success" message={alert} onClose={() => setAlert(null)} />}
      <div className="card mb-6">
        <h3 className="mb-4 font-semibold text-slate-900">Upload New Document</h3>
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="label">Select Contract</label>
            <select className="input-field" value={selectedContract} onChange={(e) => setSelectedContract(e.target.value)}>
              <option value="">Choose contract...</option>
              {contracts.map((c) => (
                <option key={c.id} value={c.id}>{c.id} - {c.title}</option>
              ))}
            </select>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="label">File</label>
            <input type="file" className="input-field" accept=".pdf,.doc,.docx" />
          </div>
          <button onClick={handleUpload} className="btn-primary">Upload</button>
        </div>
      </div>
      <div className="card">
        <h3 className="mb-4 font-semibold text-slate-900">Uploaded Documents</h3>
        <div className="divide-y divide-slate-100">
          {files.map((file) => (
            <div key={file.id} className="flex items-center justify-between py-4">
              <div>
                <p className="font-medium text-slate-900">{file.name}</p>
                <p className="text-sm text-slate-500">{file.contractId} · {file.size} · {file.uploadedAt}</p>
              </div>
              <div className="flex gap-2">
                <button className="btn-secondary btn-sm">Download</button>
                <button onClick={() => handleDelete(file.id)} className="btn-danger btn-sm">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
