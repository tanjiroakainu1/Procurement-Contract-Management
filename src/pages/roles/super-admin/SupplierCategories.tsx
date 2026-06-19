import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import Modal from '../../../components/common/Modal';
import AlertMessage from '../../../components/common/AlertMessage';
import { getSupplierCategories, saveSupplierCategories } from '../../../data';

export default function SupplierCategories() {
  const [categories, setCategories] = useState(getSupplierCategories);
  const [showModal, setShowModal] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const persist = (updated: string[]) => {
    setCategories(updated);
    saveSupplierCategories(updated);
  };

  const categoryData = categories.map((name, i) => ({ id: `cat-${i}`, name }));

  const handleAdd = () => {
    setEditingIndex(null);
    setNewCategory('');
    setShowModal(true);
  };

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setNewCategory(categories[index]);
    setShowModal(true);
  };

  const handleDelete = (index: number) => {
    if (confirm('Delete this category?')) {
      persist(categories.filter((_, i) => i !== index));
      setAlert({ type: 'success', message: 'Category deleted' });
    }
  };

  const handleSave = () => {
    if (!newCategory.trim()) {
      setAlert({ type: 'error', message: 'Category name is required' });
      return;
    }
    if (editingIndex !== null) {
      const updated = [...categories];
      updated[editingIndex] = newCategory;
      persist(updated);
      setAlert({ type: 'success', message: 'Category updated' });
    } else {
      persist([...categories, newCategory]);
      setAlert({ type: 'success', message: 'Category added' });
    }
    setShowModal(false);
  };

  return (
    <div className="page-shell">
      <PageHeader title="Supplier Categories" description="Manage supplier classification categories" actions={<button onClick={handleAdd} className="btn-primary">Add Category</button>} />
      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
      <DataTable
        columns={[{ key: 'name', label: 'Category Name' }]}
        data={categoryData}
        actions={(item) => {
          const index = parseInt(item.id.split('-')[1]);
          return (
            <div className="btn-actions">
              <button type="button" onClick={() => handleEdit(index)} className="btn-link-primary">Edit</button>
              <button type="button" onClick={() => handleDelete(index)} className="btn-link-danger">Delete</button>
            </div>
          );
        }}
      />
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingIndex !== null ? 'Edit Category' : 'Add Category'}>
        <div className="space-y-4">
          <div>
            <label className="label">Category Name</label>
            <input className="input-field" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} />
          </div>
          <div className="modal-actions">
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
            <button type="button" onClick={handleSave} className="btn-primary">Save</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
