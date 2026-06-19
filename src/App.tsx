import type { ReactNode } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth, getDashboardPath } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import RoleLayout from './components/common/RoleLayout';
import { Home } from './pages/public';
import { Login, Register } from './pages/auth';

import {
  superAdminNav,
  SuperAdminDashboard,
  ManageUsers,
  ManageRoles,
  ProcurementSettings,
  SupplierCategories,
  AllContracts,
  SystemReports,
  BackupRestore,
} from './pages/roles/super-admin';

import {
  procurementManagerNav,
  ProcurementManagerDashboard,
  CreateProcurementRequest,
  ManageProcurement,
  ApproveSuppliers,
  ManageContracts,
  TrackContractStatus,
  ProcurementReports,
} from './pages/roles/procurement-manager';

import {
  contractOfficerNav,
  ContractOfficerDashboard,
  DraftContracts,
  UploadDocuments as OfficerUploadDocuments,
  ReviewTerms,
  TrackRenewals,
  ManageAmendments,
  ComplianceMonitoring,
  ContractReports,
} from './pages/roles/contract-officer';

import {
  supplierNav,
  SupplierDashboard,
  SubmitQuotation,
  ViewContracts,
  UploadDocuments as SupplierUploadDocuments,
  ContractOffers,
  ContractStatus,
  PaymentStatus,
  Notifications,
} from './pages/roles/supplier';

function HomeOrRedirect() {
  const { isAuthenticated, user } = useAuth();
  if (isAuthenticated && user) {
    return <Navigate to={getDashboardPath(user.role)} replace />;
  }
  return <Home />;
}

function NotFoundRedirect() {
  const { isAuthenticated, user } = useAuth();
  if (isAuthenticated && user) {
    return <Navigate to={getDashboardPath(user.role)} replace />;
  }
  return <Navigate to="/" replace />;
}

function GuestOnly({ children }: { children: ReactNode }) {
  const { isAuthenticated, user } = useAuth();
  if (isAuthenticated && user) {
    return <Navigate to={getDashboardPath(user.role)} replace />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
      <Route path="/register" element={<GuestOnly><Register /></GuestOnly>} />
      <Route path="/" element={<HomeOrRedirect />} />

      <Route
        path="/super-admin"
        element={
          <ProtectedRoute allowedRoles={['super-admin']}>
            <RoleLayout navItems={superAdminNav} roleColor="bg-teal-600" />
          </ProtectedRoute>
        }
      >
        <Route index element={<SuperAdminDashboard />} />
        <Route path="users" element={<ManageUsers />} />
        <Route path="roles" element={<ManageRoles />} />
        <Route path="settings" element={<ProcurementSettings />} />
        <Route path="categories" element={<SupplierCategories />} />
        <Route path="contracts" element={<AllContracts />} />
        <Route path="reports" element={<SystemReports />} />
        <Route path="backup" element={<BackupRestore />} />
      </Route>

      <Route
        path="/procurement-manager"
        element={
          <ProtectedRoute allowedRoles={['procurement-manager']}>
            <RoleLayout navItems={procurementManagerNav} roleColor="bg-cyan-600" />
          </ProtectedRoute>
        }
      >
        <Route index element={<ProcurementManagerDashboard />} />
        <Route path="create-request" element={<CreateProcurementRequest />} />
        <Route path="manage" element={<ManageProcurement />} />
        <Route path="approve-suppliers" element={<ApproveSuppliers />} />
        <Route path="contracts" element={<ManageContracts />} />
        <Route path="tracking" element={<TrackContractStatus />} />
        <Route path="reports" element={<ProcurementReports />} />
      </Route>

      <Route
        path="/contract-officer"
        element={
          <ProtectedRoute allowedRoles={['contract-officer']}>
            <RoleLayout navItems={contractOfficerNav} roleColor="bg-emerald-600" />
          </ProtectedRoute>
        }
      >
        <Route index element={<ContractOfficerDashboard />} />
        <Route path="draft" element={<DraftContracts />} />
        <Route path="upload" element={<OfficerUploadDocuments />} />
        <Route path="review" element={<ReviewTerms />} />
        <Route path="renewals" element={<TrackRenewals />} />
        <Route path="amendments" element={<ManageAmendments />} />
        <Route path="compliance" element={<ComplianceMonitoring />} />
        <Route path="reports" element={<ContractReports />} />
      </Route>

      <Route
        path="/supplier"
        element={
          <ProtectedRoute allowedRoles={['supplier']}>
            <RoleLayout navItems={supplierNav} roleColor="bg-sky-600" />
          </ProtectedRoute>
        }
      >
        <Route index element={<SupplierDashboard />} />
        <Route path="quotation" element={<SubmitQuotation />} />
        <Route path="contracts" element={<ViewContracts />} />
        <Route path="documents" element={<SupplierUploadDocuments />} />
        <Route path="offers" element={<ContractOffers />} />
        <Route path="status" element={<ContractStatus />} />
        <Route path="payments" element={<PaymentStatus />} />
        <Route path="notifications" element={<Notifications />} />
      </Route>

      <Route path="*" element={<NotFoundRedirect />} />
    </Routes>
  );
}
