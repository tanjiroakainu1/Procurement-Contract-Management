import type {
  Contract,
  Supplier,
  ProcurementRequest,
  Quotation,
  Notification,
  AuditLog,
} from '../types';
import { DEFAULT_CURRENCY } from '../utils/currency';

export interface ProcurementSettings {
  approvalThreshold: number;
  autoRenewalDays: number;
  maxContractDuration: number;
  requireDualApproval: boolean;
  emailNotifications: boolean;
  currency: string;
}

export interface ContractDocument {
  id: string;
  name: string;
  contractId: string;
  size: string;
  uploadedAt: string;
}

export interface Amendment {
  id: string;
  contractId: string;
  title: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface ComplianceItem {
  contractId: string;
  title: string;
  obligation: string;
  dueDate: string;
  status: 'compliant' | 'at-risk' | 'non-compliant';
}

export interface ReviewItem {
  contractId: string;
  title: string;
  clause: string;
  status: 'pending' | 'approved' | 'flagged';
  notes: string;
}

export interface ContractOffer {
  id: string;
  title: string;
  value: number;
  duration: string;
  status: 'pending' | 'accepted' | 'rejected';
  receivedAt: string;
  expiresAt: string;
  supplierEmail: string;
}

export interface Payment {
  id: string;
  contractId: string;
  description: string;
  amount: number;
  dueDate: string;
  paidDate: string;
  status: 'paid' | 'pending' | 'overdue' | 'processing';
  supplierEmail: string;
}

export interface SupplierDocument {
  id: string;
  name: string;
  type: string;
  status: 'uploaded' | 'verified' | 'expired' | 'required';
  uploadedAt: string;
  supplierEmail: string;
}

export interface BackupRecord {
  id: string;
  date: string;
  size: string;
  type: 'auto' | 'manual';
}

export interface SystemData {
  contracts: Contract[];
  suppliers: Supplier[];
  procurementRequests: ProcurementRequest[];
  quotations: Quotation[];
  notifications: Notification[];
  auditLogs: AuditLog[];
  supplierCategories: string[];
  settings: ProcurementSettings;
  contractDocuments: ContractDocument[];
  amendments: Amendment[];
  complianceItems: ComplianceItem[];
  reviewTerms: ReviewItem[];
  contractOffers: ContractOffer[];
  payments: Payment[];
  supplierDocuments: SupplierDocument[];
  backups: BackupRecord[];
}

const STORAGE_KEY = 'pcms_system_data';

function buildSeedData(): SystemData {
  return {
    contracts: [
      { id: 'C-001', title: 'IT Infrastructure Services', supplier: 'TechSupply Co.', value: 250000, status: 'active', startDate: '2024-01-15', endDate: '2025-01-14', type: 'Service' },
      { id: 'C-002', title: 'Office Supplies Agreement', supplier: 'OfficeMax Ltd.', value: 45000, status: 'pending', startDate: '2024-06-01', endDate: '2025-05-31', type: 'Supply' },
      { id: 'C-003', title: 'Security Services Contract', supplier: 'SecureGuard Inc.', value: 180000, status: 'active', startDate: '2023-09-01', endDate: '2024-08-31', type: 'Service' },
      { id: 'C-004', title: 'Cleaning Services', supplier: 'CleanPro Services', value: 32000, status: 'draft', startDate: '2024-07-01', endDate: '2025-06-30', type: 'Service' },
      { id: 'C-005', title: 'Vehicle Fleet Maintenance', supplier: 'AutoCare Solutions', value: 95000, status: 'expired', startDate: '2023-01-01', endDate: '2023-12-31', type: 'Maintenance' },
    ],
    suppliers: [
      { id: 'S-001', name: 'TechSupply Co.', category: 'IT & Technology', rating: 4.5, status: 'active', email: 'vendor@system.com' },
      { id: 'S-002', name: 'OfficeMax Ltd.', category: 'Office Supplies', rating: 4.2, status: 'active', email: 'contact@officemax.com' },
      { id: 'S-003', name: 'SecureGuard Inc.', category: 'Security', rating: 4.8, status: 'active', email: 'info@secureguard.com' },
      { id: 'S-004', name: 'CleanPro Services', category: 'Facilities', rating: 3.9, status: 'pending', email: 'hello@cleanpro.com' },
      { id: 'S-005', name: 'AutoCare Solutions', category: 'Automotive', rating: 4.0, status: 'suspended', email: 'support@autocare.com' },
    ],
    procurementRequests: [
      { id: 'PR-001', title: 'New Server Equipment', department: 'IT', amount: 85000, status: 'approved', createdAt: '2024-05-10', requestedBy: 'John Manager' },
      { id: 'PR-002', title: 'Office Furniture', department: 'Admin', amount: 22000, status: 'pending', createdAt: '2024-05-15', requestedBy: 'Jane Doe' },
      { id: 'PR-003', title: 'Marketing Campaign Materials', department: 'Marketing', amount: 15000, status: 'in-progress', createdAt: '2024-05-18', requestedBy: 'Mike Smith' },
      { id: 'PR-004', title: 'Training Program', department: 'HR', amount: 35000, status: 'rejected', createdAt: '2024-05-20', requestedBy: 'Lisa Brown' },
    ],
    quotations: [
      { id: 'Q-001', procurementId: 'PR-001', supplierId: 'S-001', amount: 82000, status: 'accepted', submittedAt: '2024-05-12' },
      { id: 'Q-002', procurementId: 'PR-002', supplierId: 'S-002', amount: 21500, status: 'under-review', submittedAt: '2024-05-16' },
      { id: 'Q-003', procurementId: 'PR-003', supplierId: 'S-001', amount: 14200, status: 'submitted', submittedAt: '2024-05-19' },
    ],
    notifications: [
      { id: 'N-001', title: 'Contract Expiring Soon', message: 'Security Services Contract expires in 30 days', type: 'warning', read: false, createdAt: '2024-05-20' },
      { id: 'N-002', title: 'Quotation Accepted', message: 'Your quotation for PR-001 has been accepted', type: 'success', read: false, createdAt: '2024-05-18' },
      { id: 'N-003', title: 'New Procurement Request', message: 'PR-002 requires your review', type: 'info', read: true, createdAt: '2024-05-15' },
      { id: 'N-004', title: 'Document Upload Required', message: 'Please upload compliance certificates', type: 'warning', read: false, createdAt: '2024-05-14' },
    ],
    auditLogs: [
      { id: 'A-001', action: 'User Login', user: 'admin@system.com', timestamp: '2024-05-20 09:15:00', details: 'Successful login' },
      { id: 'A-002', action: 'Contract Created', user: 'officer@system.com', timestamp: '2024-05-20 08:30:00', details: 'Created contract C-004' },
      { id: 'A-003', action: 'Settings Updated', user: 'admin@system.com', timestamp: '2024-05-19 16:45:00', details: 'Updated procurement approval threshold' },
      { id: 'A-004', action: 'Supplier Approved', user: 'manager@system.com', timestamp: '2024-05-19 14:20:00', details: 'Approved supplier S-004' },
    ],
    supplierCategories: [
      'IT & Technology', 'Office Supplies', 'Security', 'Facilities',
      'Automotive', 'Professional Services', 'Construction', 'Healthcare',
    ],
    settings: {
      approvalThreshold: 50000,
      autoRenewalDays: 30,
      maxContractDuration: 36,
      requireDualApproval: true,
      emailNotifications: true,
      currency: 'PHP',
    },
    contractDocuments: [
      { id: 'F-001', name: 'IT_Infrastructure_Agreement.pdf', contractId: 'C-001', size: '2.4 MB', uploadedAt: '2024-05-15' },
      { id: 'F-002', name: 'Security_Services_SOW.docx', contractId: 'C-003', size: '1.1 MB', uploadedAt: '2024-05-10' },
    ],
    amendments: [
      { id: 'A-001', contractId: 'C-001', title: 'Scope Extension', description: 'Add cloud migration services to existing IT contract', status: 'pending', createdAt: '2024-05-18' },
      { id: 'A-002', contractId: 'C-003', title: 'Rate Adjustment', description: 'Annual 3% rate increase per contract terms', status: 'approved', createdAt: '2024-05-10' },
    ],
    complianceItems: [
      { contractId: 'C-001', title: 'IT Infrastructure Services', obligation: 'Quarterly security audit', dueDate: '2024-06-30', status: 'compliant' },
      { contractId: 'C-001', title: 'IT Infrastructure Services', obligation: 'Insurance certificate renewal', dueDate: '2024-05-25', status: 'at-risk' },
      { contractId: 'C-003', title: 'Security Services Contract', obligation: 'Monthly incident report', dueDate: '2024-05-31', status: 'compliant' },
      { contractId: 'C-003', title: 'Security Services Contract', obligation: 'Background check updates', dueDate: '2024-04-30', status: 'non-compliant' },
    ],
    reviewTerms: [
      { contractId: 'C-002', title: 'Office Supplies Agreement', clause: 'Payment Terms - Net 30', status: 'pending', notes: '' },
      { contractId: 'C-002', title: 'Office Supplies Agreement', clause: 'Liability Limitation', status: 'pending', notes: '' },
      { contractId: 'C-004', title: 'Cleaning Services', clause: 'Service Level Agreement', status: 'flagged', notes: 'SLA below standard threshold' },
      { contractId: 'C-004', title: 'Cleaning Services', clause: 'Termination Clause', status: 'approved', notes: 'Standard 30-day notice' },
    ],
    contractOffers: [
      { id: 'O-001', title: 'Cloud Services Extension', value: 45000, duration: '12 months', status: 'pending', receivedAt: '2024-05-18', expiresAt: '2024-06-18', supplierEmail: 'vendor@system.com' },
      { id: 'O-002', title: 'Hardware Maintenance Agreement', value: 28000, duration: '24 months', status: 'pending', receivedAt: '2024-05-15', expiresAt: '2024-06-15', supplierEmail: 'vendor@system.com' },
      { id: 'O-003', title: 'Software License Renewal', value: 15000, duration: '12 months', status: 'accepted', receivedAt: '2024-04-20', expiresAt: '2024-05-20', supplierEmail: 'vendor@system.com' },
    ],
    payments: [
      { id: 'P-001', contractId: 'C-001', description: 'Q1 2024 Services', amount: 62500, dueDate: '2024-04-15', paidDate: '2024-04-12', status: 'paid', supplierEmail: 'vendor@system.com' },
      { id: 'P-002', contractId: 'C-001', description: 'Q2 2024 Services', amount: 62500, dueDate: '2024-07-15', paidDate: '', status: 'pending', supplierEmail: 'vendor@system.com' },
      { id: 'P-003', contractId: 'C-001', description: 'Q1 2024 Hardware', amount: 12000, dueDate: '2024-03-30', paidDate: '2024-03-28', status: 'paid', supplierEmail: 'vendor@system.com' },
      { id: 'P-004', contractId: 'C-001', description: 'Additional Support Hours', amount: 3500, dueDate: '2024-05-01', paidDate: '', status: 'processing', supplierEmail: 'vendor@system.com' },
    ],
    supplierDocuments: [
      { id: 'D-001', name: 'Business License', type: 'Certification', status: 'verified', uploadedAt: '2024-01-10', supplierEmail: 'vendor@system.com' },
      { id: 'D-002', name: 'Insurance Certificate', type: 'Insurance', status: 'uploaded', uploadedAt: '2024-03-15', supplierEmail: 'vendor@system.com' },
      { id: 'D-003', name: 'Tax Compliance Certificate', type: 'Tax', status: 'required', uploadedAt: '', supplierEmail: 'vendor@system.com' },
      { id: 'D-004', name: 'ISO 9001 Certificate', type: 'Certification', status: 'expired', uploadedAt: '2023-06-01', supplierEmail: 'vendor@system.com' },
    ],
    backups: [
      { id: 'B-001', date: '2024-05-20 02:00:00', size: '245 MB', type: 'auto' },
      { id: 'B-002', date: '2024-05-19 02:00:00', size: '243 MB', type: 'auto' },
      { id: 'B-003', date: '2024-05-18 14:30:00', size: '241 MB', type: 'manual' },
      { id: 'B-004', date: '2024-05-17 02:00:00', size: '240 MB', type: 'auto' },
    ],
  };
}

function loadData(): SystemData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data: SystemData = JSON.parse(raw);
      if (data.settings.currency !== DEFAULT_CURRENCY) {
        data.settings.currency = DEFAULT_CURRENCY;
        saveData(data);
      }
      return data;
    }
  } catch {
    /* use seed */
  }
  const seed = buildSeedData();
  saveData(seed);
  return seed;
}

function saveData(data: SystemData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function updateData(mutator: (data: SystemData) => void) {
  const data = loadData();
  mutator(data);
  saveData(data);
}

export function addAuditLog(action: string, user: string, details: string) {
  updateData((data) => {
    data.auditLogs.unshift({
      id: `A-${Date.now()}`,
      action,
      user,
      timestamp: new Date().toLocaleString(),
      details,
    });
  });
}

// Contracts
export const getContracts = () => loadData().contracts;
export const saveContracts = (contracts: Contract[]) => updateData((d) => { d.contracts = contracts; });
export const addContract = (contract: Contract) => updateData((d) => { d.contracts.unshift(contract); });

// Suppliers
export const getSuppliers = () => loadData().suppliers;
export const saveSuppliers = (suppliers: Supplier[]) => updateData((d) => { d.suppliers = suppliers; });
export const getSupplierByEmail = (email: string) => getSuppliers().find((s) => s.email.toLowerCase() === email.toLowerCase());

// Procurement
export const getProcurementRequests = () => loadData().procurementRequests;
export const saveProcurementRequests = (requests: ProcurementRequest[]) => updateData((d) => { d.procurementRequests = requests; });
export const addProcurementRequest = (request: ProcurementRequest) => updateData((d) => { d.procurementRequests.unshift(request); });

// Quotations
export const getQuotations = () => loadData().quotations;
export const saveQuotations = (quotations: Quotation[]) => updateData((d) => { d.quotations = quotations; });
export const addQuotation = (quotation: Quotation) => updateData((d) => { d.quotations.unshift(quotation); });

// Notifications
export const getNotifications = () => loadData().notifications;
export const saveNotifications = (notifications: Notification[]) => updateData((d) => { d.notifications = notifications; });

// Audit logs
export const getAuditLogs = () => loadData().auditLogs;

// Categories
export const getSupplierCategories = () => loadData().supplierCategories;
export const saveSupplierCategories = (categories: string[]) => updateData((d) => { d.supplierCategories = categories; });

// Settings
export const getSettings = () => loadData().settings;
export const saveSettings = (settings: ProcurementSettings) => updateData((d) => { d.settings = settings; });

// Documents
export const getContractDocuments = () => loadData().contractDocuments;
export const saveContractDocuments = (docs: ContractDocument[]) => updateData((d) => { d.contractDocuments = docs; });

// Amendments
export const getAmendments = () => loadData().amendments;
export const saveAmendments = (amendments: Amendment[]) => updateData((d) => { d.amendments = amendments; });

// Compliance
export const getComplianceItems = () => loadData().complianceItems;
export const saveComplianceItems = (items: ComplianceItem[]) => updateData((d) => { d.complianceItems = items; });

// Review terms
export const getReviewTerms = () => loadData().reviewTerms;
export const saveReviewTerms = (items: ReviewItem[]) => updateData((d) => { d.reviewTerms = items; });

// Offers
export const getContractOffers = () => loadData().contractOffers;
export const saveContractOffers = (offers: ContractOffer[]) => updateData((d) => { d.contractOffers = offers; });

// Payments
export const getPayments = () => loadData().payments;
export const savePayments = (payments: Payment[]) => updateData((d) => { d.payments = payments; });

// Supplier documents
export const getSupplierDocuments = () => loadData().supplierDocuments;
export const saveSupplierDocuments = (docs: SupplierDocument[]) => updateData((d) => { d.supplierDocuments = docs; });

// Backups
export const getBackups = () => loadData().backups;
export const saveBackups = (backups: BackupRecord[]) => updateData((d) => { d.backups = backups; });

// Supplier helpers
export function getContractsForSupplier(email: string) {
  const supplier = getSupplierByEmail(email);
  if (!supplier) return [];
  return getContracts().filter((c) => c.supplier === supplier.name);
}

export function getQuotationsForSupplier(email: string) {
  const supplier = getSupplierByEmail(email);
  if (!supplier) return [];
  return getQuotations().filter((q) => q.supplierId === supplier.id);
}

export function getOffersForSupplier(email: string) {
  return getContractOffers().filter((o) => o.supplierEmail.toLowerCase() === email.toLowerCase());
}

export function updateContractOffer(id: string, updates: Partial<ContractOffer>) {
  updateData((d) => {
    d.contractOffers = d.contractOffers.map((o) => (o.id === id ? { ...o, ...updates } : o));
  });
}

export function getPaymentsForSupplier(email: string) {
  return getPayments().filter((p) => p.supplierEmail.toLowerCase() === email.toLowerCase());
}

export function getSupplierDocsForSupplier(email: string) {
  return getSupplierDocuments().filter((d) => d.supplierEmail.toLowerCase() === email.toLowerCase());
}
