import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import DataTable from '../../../components/common/DataTable';
import Modal from '../../../components/common/Modal';
import AlertMessage from '../../../components/common/AlertMessage';
import {
  roleLabels,
  getUsers,
  addUserByAdmin,
  updateUserByAdmin,
  deleteUserByAdmin,
} from '../../../data';
import type { User, UserRole } from '../../../types';

export default function ManageUsers() {
  const [users, setUsers] = useState(getUsers);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [form, setForm] = useState({ name: '', email: '', role: 'procurement-manager' as UserRole });

  const refreshUsers = () => setUsers(getUsers());

  const handleAdd = () => {
    setEditingUser(null);
    setForm({ name: '', email: '', role: 'procurement-manager' });
    setShowModal(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setForm({ name: user.name, email: user.email, role: user.role });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      const deleted = deleteUserByAdmin(id);
      if (deleted) {
        refreshUsers();
        setAlert({ type: 'success', message: 'User deleted successfully' });
      } else {
        setAlert({ type: 'error', message: 'Default system accounts cannot be deleted' });
      }
    }
  };

  const handleSave = () => {
    if (!form.name || !form.email) {
      setAlert({ type: 'error', message: 'Please fill in all fields' });
      return;
    }

    if (editingUser) {
      updateUserByAdmin(editingUser.id, form);
      refreshUsers();
      setAlert({ type: 'success', message: 'User updated successfully' });
    } else {
      addUserByAdmin(form);
      refreshUsers();
      setAlert({ type: 'success', message: 'User created successfully (default password: password123)' });
    }
    setShowModal(false);
  };

  return (
    <div className="page-shell">
      <PageHeader
        title="Manage Users"
        description="Create, edit, and manage system users"
        actions={<button onClick={handleAdd} className="btn-primary">Add User</button>}
      />

      {alert && <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}

      <DataTable
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'email', label: 'Email' },
          { key: 'role', label: 'Role', render: (u) => roleLabels[u.role] },
        ]}
        data={users}
        actions={(user) => (
          <div className="btn-actions">
            <button type="button" onClick={() => handleEdit(user)} className="btn-link-primary">Edit</button>
            <button type="button" onClick={() => handleDelete(user.id)} className="btn-link-danger">Delete</button>
          </div>
        )}
      />

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingUser ? 'Edit User' : 'Add User'}>
        <div className="space-y-4">
          <div>
            <label className="label">Name</label>
            <input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="label">Email</label>
            <input className="input-field" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="label">Role</label>
            <select className="input-field" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}>
              {Object.entries(roleLabels).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
          <div className="modal-actions">
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
            <button type="button" onClick={handleSave} className="btn-primary">{editingUser ? 'Update' : 'Create'}</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
