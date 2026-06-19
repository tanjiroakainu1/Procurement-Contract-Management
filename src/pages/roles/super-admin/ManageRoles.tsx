import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import AlertMessage from '../../../components/common/AlertMessage';
import { roleLabels } from '../../../data';

interface RolePermission {
  role: string;
  permissions: string[];
}

const initialRoles: RolePermission[] = [
  { role: 'super-admin', permissions: ['Full system access', 'Manage users and roles', 'Configure settings', 'View all data', 'Backup and restore'] },
  { role: 'procurement-manager', permissions: ['Create procurement requests', 'Approve suppliers', 'Manage contracts', 'Generate reports'] },
  { role: 'contract-officer', permissions: ['Draft contracts', 'Upload documents', 'Track renewals', 'Monitor compliance'] },
  { role: 'supplier', permissions: ['Submit quotations', 'View contracts', 'Upload documents', 'View payment status'] },
];

const allPermissions = [
  'Full system access', 'Manage users and roles', 'Configure settings', 'View all data',
  'Backup and restore', 'Create procurement requests', 'Approve suppliers', 'Manage contracts',
  'Generate reports', 'Draft contracts', 'Upload documents', 'Track renewals',
  'Monitor compliance', 'Submit quotations', 'View contracts', 'View payment status',
];

export default function ManageRoles() {
  const [roles, setRoles] = useState(initialRoles);
  const [selectedRole, setSelectedRole] = useState('super-admin');
  const [alert, setAlert] = useState<{ type: 'success'; message: string } | null>(null);

  const currentRole = roles.find((r) => r.role === selectedRole)!;

  const togglePermission = (permission: string) => {
    setRoles(roles.map((r) => {
      if (r.role !== selectedRole) return r;
      const has = r.permissions.includes(permission);
      return {
        ...r,
        permissions: has
          ? r.permissions.filter((p) => p !== permission)
          : [...r.permissions, permission],
      };
    }));
  };

  const handleSave = () => {
    setAlert({ type: 'success', message: `Permissions updated for ${roleLabels[selectedRole]}` });
  };

  return (
    <div className="page-shell">
      <PageHeader
        title="Manage Roles"
        description="Configure role-based access control permissions"
        actions={<button onClick={handleSave} className="btn-primary">Save Changes</button>}
      />

      {alert && <AlertMessage type="success" message={alert.message} onClose={() => setAlert(null)} />}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card">
          <h3 className="mb-4 font-semibold text-slate-900">Roles</h3>
          <div className="space-y-2">
            {roles.map((r) => (
              <button
                key={r.role}
                type="button"
                onClick={() => setSelectedRole(r.role)}
                className={`btn-select ${selectedRole === r.role ? 'btn-select-active' : 'btn-select-inactive'}`}
              >
                {roleLabels[r.role]}
                <span className="block text-xs font-normal text-slate-400 mt-0.5">
                  {r.permissions.length} permissions
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="card lg:col-span-2">
          <h3 className="mb-4 font-semibold text-slate-900">
            Permissions for {roleLabels[selectedRole]}
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {allPermissions.map((permission) => (
              <label key={permission} className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 cursor-pointer hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={currentRole.permissions.includes(permission)}
                  onChange={() => togglePermission(permission)}
                  className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-slate-700">{permission}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
