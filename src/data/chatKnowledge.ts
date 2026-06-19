export interface KnowledgeEntry {
  id: string;
  keywords: string[];
  surfaces?: string[];
  answer: string;
  suggestions?: string[];
}

export const systemKnowledge: KnowledgeEntry[] = [
  {
    id: 'what-is-pcms',
    keywords: ['what is pcms', 'what does pcms', 'procurement contract management', 'about pcms', 'about the system', 'this system'],
    answer: `**PCMS** (Procurement Contract Management System) is a full-stack procurement platform with four role-based portals:

• **Super Admin** — system-wide control, users, settings, backup
• **Procurement Manager** — requests, supplier approval, contract oversight
• **Contract Officer** — drafting, documents, compliance, renewals
• **Supplier / Vendor** — quotations, offers, payments, documents

The system uses the **Emerald Blue** theme, **PHP (₱) currency**, live analytics charts, and stores all data in your browser's localStorage.`,
    suggestions: ['Explain the workflow', 'Demo credentials', 'What roles exist?'],
  },
  {
    id: 'workflow',
    keywords: ['workflow', 'flow', 'process', 'lifecycle', 'how does it work', 'stages', 'steps', 'end to end', 'journey'],
    answer: `**PCMS Procurement Workflow** (7 stages):

1️⃣ **Create Request** — Procurement Manager raises a request with budget & department
2️⃣ **Approve Suppliers** — Vendors are reviewed and approved for bidding
3️⃣ **Submit Quotation** — Suppliers submit competitive pricing
4️⃣ **Draft & Review Contract** — Contract Officer drafts agreements & reviews terms
5️⃣ **Activate & Track** — Contracts go live; status tracked (draft → pending → active)
6️⃣ **Compliance & Payments** — Ongoing obligations, documents, payment tracking
7️⃣ **Reports & Oversight** — Analytics, audit logs, system-wide reports

Each stage updates shared data visible across all relevant portals.`,
    suggestions: ['Contract statuses', 'Supplier journey', 'Live system stats'],
  },
  {
    id: 'roles',
    keywords: ['roles', 'role portals', 'four roles', 'which role', 'who can', 'portals', 'user types'],
    answer: `**Four Role Portals in PCMS:**

🔷 **Super Admin** (/super-admin) — Users, roles, settings, categories, all contracts, reports, backup
🔷 **Procurement Manager** (/procurement-manager) — Create/manage requests, approve suppliers, contracts, tracking, reports
🔷 **Contract Officer** (/contract-officer) — Draft contracts, upload docs, review terms, renewals, amendments, compliance
🔷 **Supplier / Vendor** (/supplier) — Submit quotations, view contracts, upload documents, offers, payments, notifications

Each role has a dedicated sidebar, dashboard with charts, and scoped modules.`,
    suggestions: ['Demo credentials', 'How to register', 'My dashboard'],
  },
  {
    id: 'credentials',
    keywords: ['demo', 'credentials', 'login', 'password', 'email', 'quick access', 'test account', 'default account'],
    answer: `**Demo Credentials (Quick Access):**

| Role | Email | Password |
|------|-------|----------|
| Super Admin | admin@system.com | admin123 |
| Procurement Manager | manager@system.com | manager123 |
| Contract Officer | officer@system.com | officer123 |
| Supplier / Vendor | vendor@system.com | vendor123 |

Use the **Quick Access** panel on the login page for one-click access, or click "Fill Form" to auto-populate credentials.`,
    suggestions: ['How to register', 'Which portal for me?', 'After registering'],
  },
  {
    id: 'register',
    keywords: ['register', 'sign up', 'create account', 'new account', 'registration'],
    answer: `**How to Register in PCMS:**

1. Go to **Register** (/register)
2. Fill in: Name, Email, Password, and select your **Role**
3. Submit — you'll be auto-logged in to your role dashboard

Registered accounts are stored locally alongside demo accounts. You can also use demo credentials without registering.`,
    suggestions: ['Available roles', 'Supplier signup', 'Demo credentials'],
  },
  {
    id: 'currency',
    keywords: ['currency', 'php', 'peso', '₱', 'money', 'format', 'amount'],
    answer: `PCMS uses **Philippine Peso (₱ / PHP)** as the default currency throughout the system.

• Dashboard metrics show formatted amounts (e.g., ₱250,000)
• Reports use compact notation for large values (e.g., ₱85K)
• Settings → Currency is set to PHP by default
• All contract values, procurement amounts, and payments display in ₱`,
    suggestions: ['Live system stats', 'Total spent', 'My payments'],
  },
  {
    id: 'data-storage',
    keywords: ['data stored', 'localstorage', 'persist', 'save', 'refresh', 'where is data', 'database'],
    answer: `**Data Storage in PCMS:**

All system data is stored in your browser's **localStorage**:
• Key: \`pcms_system_data\` — contracts, suppliers, requests, etc.
• Key: \`pcms_user\` — current logged-in session

Data **persists after refresh** but is browser-specific. Use **Backup & Restore** (Super Admin) to export/import data.`,
    suggestions: ['Backup & restore', 'Audit logs', 'Live system stats'],
  },
  {
    id: 'supplier-journey',
    keywords: ['supplier journey', 'vendor journey', 'supplier process', 'vendor process', 'supplier workflow'],
    answer: `**Supplier / Vendor Journey:**

1. **Register** or login as vendor@system.com
2. **Dashboard** — view KPIs, charts, quick actions
3. **Submit Quotation** — bid on open procurement requests
4. **Contract Offers** — review and respond to offers
5. **Upload Documents** — certifications, insurance, tax compliance
6. **View Contracts** — monitor active agreements
7. **Payment Status** — track paid, pending, overdue payments
8. **Notifications** — contract expiry, quotation results, document requests`,
    suggestions: ['My payments', 'Required documents', 'Submit quotation'],
  },
  {
    id: 'contract-statuses',
    keywords: ['contract status', 'status stages', 'draft', 'active', 'expired', 'terminated', 'pending approval'],
    answer: `**Contract Status Lifecycle:**

• **Draft** — being prepared by Contract Officer
• **Pending** — awaiting approval
• **Active** — live and enforceable
• **Expired** — past end date
• **Terminated** — ended early

Track all statuses on **Track Contract Status** (Procurement Manager) or **Contract Status** (Supplier).`,
    suggestions: ['Active contracts count', 'Track renewals', 'Compliance monitoring'],
  },
  {
    id: 'request-statuses',
    keywords: ['request status', 'procurement status', 'approved', 'rejected', 'in-progress', 'pending request'],
    answer: `**Procurement Request Statuses:**

• **Pending** — awaiting review
• **Approved** — budget approved, can proceed
• **Rejected** — declined
• **In-Progress** — actively being procured

Manage requests on **Procurement** page. Approved requests can be moved to in-progress.`,
    suggestions: ['Pending requests', 'Create request', 'Total spent'],
  },
  {
    id: 'theme',
    keywords: ['theme', 'emerald', 'blue', 'design', 'color', 'ui', 'emerald blue'],
    answer: `**Emerald Blue Theme** — PCMS design language:

• **Primary:** Emerald green (#059669, #047857)
• **Accent:** Cyan & sky blue (#0891b2, #06b6d4)
• **Gradients:** Emerald → teal → cyan on buttons, headers, charts
• **Role colors:** Teal (Admin), Cyan (Manager), Emerald (Officer), Sky (Supplier)
• **UI:** Glass headers, rounded cards, animated charts, mesh gradients`,
    suggestions: ['What is PCMS?', 'Analytics & charts', 'Role portals'],
  },
  {
    id: 'charts',
    keywords: ['charts', 'analytics', 'dashboard', 'graphs', 'kpi', 'metrics', 'reports visual'],
    answer: `**Analytics & Charts in PCMS:**

Every role dashboard includes interactive **Recharts** visualizations:
• Bar, line, area, pie, and composed charts
• Currency tooltips in ₱
• Compact mode on report pages
• Role-specific metrics (contracts, spend, compliance, payments)

Charts use the emerald-blue palette and update with live localStorage data.`,
    suggestions: ['My dashboard', 'Procurement reports', 'Live system stats'],
  },
  {
    id: 'super-admin-users',
    keywords: ['add user', 'manage user', 'new user', 'create user', 'delete user'],
    surfaces: ['super-admin'],
    answer: `**Manage Users** (Super Admin → Users):

• View all registered and demo users
• **Add User** — name, email, password, role
• **Edit** — update details or change role
• **Delete** — remove user account

All user management actions are stored locally.`,
    suggestions: ['Manage roles', 'Audit logs', 'System settings'],
  },
  {
    id: 'super-admin-backup',
    keywords: ['backup', 'restore', 'export', 'import data'],
    surfaces: ['super-admin'],
    answer: `**Backup & Restore** (Super Admin → Backup):

• View automatic and manual backup records
• **Create Backup** — snapshot current system data
• **Restore** — reload from a previous backup point
• Backups track date, size, and type (auto/manual)

Essential before major changes or testing.`,
    suggestions: ['Data storage', 'Audit logs', 'Live system stats'],
  },
  {
    id: 'super-admin-settings',
    keywords: ['settings', 'approval threshold', 'dual approval', 'auto renewal', 'configuration'],
    surfaces: ['super-admin'],
    answer: `**Procurement Settings** (Super Admin → Settings):

• **Approval Threshold** — ₱ amount requiring elevated approval
• **Auto Renewal Days** — days before expiry to trigger renewal alerts
• **Max Contract Duration** — maximum months for contracts
• **Dual Approval** — require two approvers for high-value items
• **Email Notifications** — toggle notification system
• **Currency** — PHP (₱) default`,
    suggestions: ['Approval threshold', 'Dual approval', 'Live system stats'],
  },
  {
    id: 'pm-create-request',
    keywords: ['create request', 'new request', 'procurement request', 'raise request'],
    surfaces: ['procurement-manager'],
    answer: `**Create Procurement Request:**

1. Go to **New Request** in sidebar
2. Enter: Title, Department, Amount (₱), Description
3. Submit — request appears with **Pending** status
4. Approve/Reject from **Procurement** management page
5. Move approved requests to **In-Progress**`,
    suggestions: ['Approve requests', 'Pending requests', 'Total spent'],
  },
  {
    id: 'pm-suppliers',
    keywords: ['approve supplier', 'supplier approval', 'pending supplier', 'vendor approval'],
    surfaces: ['procurement-manager'],
    answer: `**Approve Suppliers** (Procurement Manager):

• View all suppliers with status: active, pending, suspended
• **Approve** pending suppliers to allow bidding
• **Suspend** underperforming vendors
• Suppliers have ratings (1-5) and categories

Only approved suppliers can submit quotations.`,
    suggestions: ['Supplier ratings', 'Submit quotation', 'Live system stats'],
  },
  {
    id: 'co-draft',
    keywords: ['draft contract', 'create contract', 'new contract'],
    surfaces: ['contract-officer'],
    answer: `**Draft Contracts** (Contract Officer):

• Create new contracts with title, supplier, value (₱), type, dates
• New contracts start as **Draft** status
• Link to procurement requests and quotations
• Progress to pending → active after review and approval`,
    suggestions: ['Upload documents', 'Review terms', 'Contract statuses'],
  },
  {
    id: 'co-compliance',
    keywords: ['compliance', 'obligation', 'at-risk', 'non-compliant', 'monitoring'],
    surfaces: ['contract-officer'],
    answer: `**Compliance Monitoring:**

Track per-contract obligations:
• **Compliant** — on track
• **At-Risk** — approaching deadline
• **Non-Compliant** — overdue or failed

Each item shows obligation description, due date, and linked contract. Review flagged items promptly.`,
    suggestions: ['At-risk compliance', 'Flagged clauses', 'Track renewals'],
  },
  {
    id: 'co-amendments',
    keywords: ['amendment', 'scope extension', 'rate adjustment', 'modify contract'],
    surfaces: ['contract-officer'],
    answer: `**Manage Amendments:**

• Create amendments linked to existing contracts
• Status: pending, approved, rejected
• Track scope changes, rate adjustments, term modifications
• Approved amendments update contract records`,
    suggestions: ['Pending amendments', 'Draft contracts', 'Review terms'],
  },
  {
    id: 'supplier-quotation',
    keywords: ['submit quotation', 'bid', 'quote', 'pricing', 'rfp response'],
    surfaces: ['supplier'],
    answer: `**Submit Quotation** (Supplier):

1. View open procurement requests
2. Select a request to bid on
3. Enter your quoted amount (₱) and notes
4. Submit — status: submitted → under-review → accepted/rejected

Accepted quotations may lead to contract offers.`,
    suggestions: ['Contract offers', 'My payments', 'View contracts'],
  },
  {
    id: 'supplier-documents',
    keywords: ['upload document', 'certification', 'insurance', 'tax compliance', 'required document'],
    surfaces: ['supplier'],
    answer: `**Supplier Documents:**

Upload and track:
• Business License, ISO certificates
• Insurance Certificate
• Tax Compliance Certificate

Statuses: **uploaded**, **verified**, **expired**, **required**

Keep documents current to maintain active supplier status.`,
    suggestions: ['Required documents', 'My documents', 'Compliance monitoring'],
  },
  {
    id: 'supplier-payments',
    keywords: ['payment', 'paid', 'overdue', 'pending payment', 'invoice'],
    surfaces: ['supplier'],
    answer: `**Payment Status** (Supplier):

Track payments by contract:
• **Paid** — completed with paid date
• **Pending** — awaiting payment
• **Processing** — in payment pipeline
• **Overdue** — past due date

All amounts displayed in ₱ with due dates and descriptions.`,
    suggestions: ['My payments', 'View contracts', 'Notifications'],
  },
  {
    id: 'quick-access',
    keywords: ['quick access', 'one click', 'fill form', 'go to dashboard'],
    surfaces: ['guest-login', 'guest-register'],
    answer: `**Quick Access Panel** (Login page):

• Shows all 4 demo role accounts with credentials
• **Go to Dashboard** — instant one-click login
• **Fill Form** — auto-populates email & password fields
• Collapsible on mobile, always visible on desktop`,
    suggestions: ['Demo credentials', 'Which portal for me?', 'Register instead'],
  },
  {
    id: 'login-fail',
    keywords: ['login fail', 'wrong password', 'invalid', 'cannot login', 'access denied'],
    surfaces: ['guest-login'],
    answer: `**Login Troubleshooting:**

• Verify email and password (case-sensitive)
• Use demo credentials from Quick Access panel
• Try **Fill Form** then Sign In
• Register a new account if demo accounts were modified
• Clear localStorage to reset to seed data if needed`,
    suggestions: ['Demo credentials', 'Register instead', 'Quick access panel'],
  },
  {
    id: 'world-procurement',
    keywords: ['procurement business', 'what is procurement', 'procurement mean', 'procurement world'],
    answer: `**Procurement** in the business world is the strategic process of sourcing and acquiring goods, services, or works from external suppliers. It includes:

• **Needs identification** — defining what the organization requires
• **Sourcing** — finding and evaluating suppliers
• **Tendering/RFP** — competitive bidding processes
• **Negotiation** — securing best value and terms
• **Contracting** — formalizing agreements
• **Performance management** — monitoring delivery and compliance

PCMS digitizes this entire lifecycle for your organization.`,
    suggestions: ['What is PCMS?', 'RFP process', 'Supplier negotiation'],
  },
  {
    id: 'world-philippines',
    keywords: ['philippines economy', 'economy of the philippines', 'philippine economy'],
    answer: `**Economy of the Philippines** 🇵🇭

The Philippines has a diverse, consumption-driven economy and is one of Southeast Asia's fastest-growing markets. Key sectors include:

• **Services** — BPO, tourism, retail (largest GDP contributor)
• **Industry** — manufacturing, construction, mining
• **Agriculture** — rice, coconut, fisheries

The currency is the **Philippine Peso (₱ / PHP)** — which PCMS uses by default. Remittances from overseas Filipino workers significantly support the economy.`,
    suggestions: ['PHP currency', 'What is PCMS?', 'Procurement in Philippines'],
  },
  {
    id: 'world-contract-tips',
    keywords: ['contract management tips', 'best practices contract', 'contract management best'],
    answer: `**Contract Management Best Practices:**

1. **Centralize** — single system of record (like PCMS)
2. **Track dates** — start, end, renewal, milestones
3. **Monitor compliance** — obligations, SLAs, certifications
4. **Version control** — amendments with audit trail
5. **Automate alerts** — expiry and renewal notifications
6. **Regular reviews** — quarterly supplier performance checks
7. **Standardize templates** — consistent terms and clauses`,
    suggestions: ['Contract statuses', 'Compliance frameworks', 'Track renewals'],
  },
  {
    id: 'world-oauth',
    keywords: ['oauth', 'single sign-on', 'sso', 'sign on enterprise'],
    answer: `**OAuth & Single Sign-On (SSO)** are enterprise authentication standards:

• **OAuth 2.0** — authorization framework allowing apps to access resources without sharing passwords
• **SSO** — one login for multiple systems (Google Workspace, Azure AD, Okta)

PCMS currently uses local email/password auth with role-based portals. In enterprise deployments, SSO would integrate at the login layer.`,
    suggestions: ['How to register', 'Password security', 'Demo credentials'],
  },
  {
    id: 'world-security',
    keywords: ['password security', 'cybersecurity', 'security best practices', 'secure password'],
    answer: `**Password & Cybersecurity Best Practices:**

• Use **12+ characters** with mixed case, numbers, symbols
• **Never reuse** passwords across systems
• Enable **multi-factor authentication** (MFA)
• Use a **password manager**
• Change passwords after suspected breaches
• In PCMS: use strong passwords when registering new accounts`,
    suggestions: ['Demo credentials', 'Login troubleshooting', 'Data storage'],
  },
  {
    id: 'world-gdpr',
    keywords: ['gdpr', 'data privacy', 'privacy matter', 'data protection'],
    answer: `**GDPR (General Data Protection Regulation)** is the EU's data privacy law requiring:

• Explicit consent for data collection
• Right to access and delete personal data
• Data breach notification within 72 hours
• Privacy by design in systems

For procurement systems like PCMS, privacy matters because supplier data, contracts, and financial records contain sensitive business information. PCMS stores data locally in your browser.`,
    suggestions: ['Data storage', 'Backup & restore', 'Audit logs'],
  },
  {
    id: 'world-vendor-onboarding',
    keywords: ['vendor onboarding', 'supplier onboarding', 'onboarding procurement'],
    answer: `**Vendor/Supplier Onboarding** is the process of registering and qualifying new suppliers:

1. **Registration** — collect business details, tax IDs
2. **Documentation** — licenses, insurance, certifications
3. **Due diligence** — financial and compliance checks
4. **Category assignment** — classify supplier capabilities
5. **Approval** — authorize for bidding (PCMS: Approve Suppliers)
6. **System access** — portal credentials for quotations

In PCMS, suppliers register at /register or use vendor@system.com demo account.`,
    suggestions: ['Supplier journey', 'Approve suppliers', 'Upload documents'],
  },
  {
    id: 'world-rfp',
    keywords: ['rfp', 'request for proposal', 'request for quotation', 'tender'],
    answer: `**RFP (Request for Proposal)** is a formal document soliciting vendor bids:

• Defines requirements, scope, and evaluation criteria
• Sets submission deadlines and format
• Vendors respond with proposals and pricing
• Evaluation committee scores and selects winner

In PCMS: Procurement Manager creates requests → Suppliers submit **Quotations** → Best bid leads to contract drafting.`,
    suggestions: ['Create request', 'Submit quotation', 'Procurement workflow'],
  },
  {
    id: 'world-spend',
    keywords: ['spend analysis', 'spend management', 'procurement spend'],
    answer: `**Spend Analysis** examines organizational purchasing patterns to:

• Identify top suppliers and categories
• Find consolidation opportunities
• Detect maverick (off-contract) spending
• Forecast future budgets
• Negotiate better volume discounts

PCMS provides spend analytics on Procurement Manager and Super Admin dashboards with charts and ₱ totals.`,
    suggestions: ['Total spent', 'Procurement reports', 'Live system stats'],
  },
  {
    id: 'world-negotiation',
    keywords: ['supplier negotiation', 'negotiation tips', 'negotiate supplier', 'vendor negotiation'],
    answer: `**Supplier Negotiation Tips:**

• Research market rates before negotiating
• Bundle purchases for volume discounts
• Define clear SLAs with penalty clauses
• Build long-term relationships over transactional wins
• Always document agreed terms in formal contracts
• Use competitive bidding (multiple quotations) for leverage`,
    suggestions: ['Approve suppliers', 'RFP process', 'Contract management tips'],
  },
  {
    id: 'world-sla',
    keywords: ['sla', 'service level agreement', 'what is sla'],
    answer: `**SLA (Service Level Agreement)** defines expected service performance:

• **Uptime guarantees** — e.g., 99.9% availability
• **Response times** — support ticket resolution windows
• **Quality metrics** — defect rates, delivery times
• **Penalties** — credits or termination rights for breaches

PCMS Contract Officer can **flag SLA clauses** below threshold during Review Terms.`,
    suggestions: ['Review terms', 'Flagged clauses', 'Compliance monitoring'],
  },
  {
    id: 'world-contract-law',
    keywords: ['contract law', 'valid contract', 'elements contract', 'contract basics'],
    answer: `**Basic Elements of a Valid Contract:**

1. **Offer** — clear proposal with specific terms
2. **Acceptance** — unqualified agreement to the offer
3. **Consideration** — something of value exchanged
4. **Capacity** — parties legally able to contract
5. **Legality** — lawful purpose
6. **Mutual assent** — meeting of the minds

PCMS Contract Officer manages drafting, review, and activation of contracts through these stages.`,
    suggestions: ['Draft contracts', 'Review terms', 'Contract statuses'],
  },
  {
    id: 'world-compliance-frameworks',
    keywords: ['compliance frameworks', 'compliance standards', 'iso', 'soc 2'],
    answer: `**Common Compliance Frameworks:**

• **ISO 9001** — Quality management systems
• **ISO 27001** — Information security management
• **SOC 2** — Service organization trust controls
• **GDPR** — EU data protection regulation
• **HIPAA** — US healthcare data protection

PCMS Compliance Monitoring tracks per-contract obligations with compliant, at-risk, and non-compliant statuses.`,
    suggestions: ['Compliance monitoring', 'At-risk compliance', 'Upload documents'],
  },
  {
    id: 'world-bidding',
    keywords: ['bidding tips', 'winning bid', 'win procurement', 'bid tips'],
    answer: `**Tips for Winning Procurement Bids:**

• Read the **full RFP** — missing a requirement = disqualification
• Price **competitively but sustainably** — lowest isn't always best
• Highlight **relevant experience** and certifications
• Submit **all required documents** before deadline
• Follow up **professionally** after submission
• In PCMS: submit quotations early via the Supplier portal`,
    suggestions: ['Submit quotation', 'Required documents', 'Contract offers'],
  },
  {
    id: 'world-net30',
    keywords: ['net 30', 'payment terms', 'invoice payment', 'net 60', 'net 45'],
    answer: `**Net 30 Payment Terms** means the buyer must pay the invoice within **30 days** of the invoice date.

Common variants: Net 15, Net 45, Net 60, 2/10 Net 30 (2% discount if paid within 10 days).

In PCMS, payment terms appear in contract review clauses and payment status tracking shows due dates in ₱.`,
    suggestions: ['Payment status', 'My payments', 'Review terms'],
  },
  {
    id: 'world-smb',
    keywords: ['small business supplier', 'smb supplier', 'government supplier', 'small business government'],
    answer: `**Small Business Supplier Success Guide:**

• Register on procurement portals early (like PCMS Supplier portal)
• Keep **certifications current** (business license, tax compliance)
• Start with **smaller contracts** to build track record
• Network with procurement managers in your category
• Price transparently with clear breakdowns
• Deliver on time to build rating and reputation
• Use PCMS document upload to maintain verified status`,
    suggestions: ['Supplier journey', 'Upload documents', 'Bidding tips'],
  },
  {
    id: 'world-it-governance',
    keywords: ['it governance', 'information technology governance', 'enterprise governance'],
    answer: `**IT Governance** ensures technology investments align with business goals:

• **COBIT** — Control Objectives for Information Technologies
• **ITIL** — IT service management best practices
• Role-based access control (like PCMS 4-portal model)
• Audit trails and compliance monitoring
• Data backup and disaster recovery policies

PCMS Super Admin provides user management, audit logs, settings, and backup for IT governance.`,
    suggestions: ['Audit logs', 'Manage roles', 'Backup & restore'],
  },
  {
    id: 'world-backup',
    keywords: ['data backup best', 'backup best practices', 'disaster recovery'],
    answer: `**Data Backup Best Practices:**

• **3-2-1 Rule** — 3 copies, 2 media types, 1 offsite
• **Automate** daily backups (PCMS has auto + manual)
• **Test restores** regularly to verify integrity
• **Encrypt** sensitive backup files
• **Document** recovery procedures and RTO/RPO targets
• **Monitor** backup job success/failure alerts

PCMS Super Admin → Backup & Restore manages system data snapshots.`,
    suggestions: ['Backup & restore', 'Data storage', 'IT governance'],
  },
  {
    id: 'emerald-ai',
    keywords: ['emerald ai', 'chatbot', 'quick questions', 'ai help', 'floating chat', 'ask anything'],
    answer: `**Emerald AI** 💎 is PCMS's intelligent floating assistant (bottom-right AI button):

• **Quick Questions** — role-specific chips that instantly answer common questions
• **PCMS Knowledge** — workflows, modules, credentials, live data
• **World Knowledge** — procurement, contracts, SLAs, business topics
• **Live Data** — real-time counts from your localStorage (contracts, payments, compliance)
• **Context-aware** — questions change based on your role or page (home, login, register)

Tap any quick question chip or type your own question!`,
    suggestions: ['What is PCMS?', 'Demo credentials', 'Live system stats'],
  },
  {
    id: 'sa-navigation',
    keywords: ['super admin sidebar', 'super admin modules', 'super admin pages', 'admin navigation'],
    surfaces: ['super-admin'],
    answer: `**Super Admin Sidebar Modules:**

• **Dashboard** — system KPIs and charts
• **Users** — add, edit, delete user accounts
• **Roles** — view role permissions
• **Settings** — approval threshold, dual approval, notifications
• **Categories** — manage supplier categories
• **Contracts** — view all contracts system-wide
• **Reports** — system analytics and exports
• **Backup** — create and restore data snapshots`,
    suggestions: ['Add new user', 'System settings', 'Live system stats'],
  },
  {
    id: 'pm-navigation',
    keywords: ['procurement manager sidebar', 'manager modules', 'manager pages', 'manager navigation'],
    surfaces: ['procurement-manager'],
    answer: `**Procurement Manager Sidebar Modules:**

• **Dashboard** — spend KPIs, request charts, quick actions
• **New Request** — create procurement requests
• **Procurement** — approve/reject/start requests
• **Approve Suppliers** — activate or suspend vendors
• **Contracts** — manage contract portfolio
• **Tracking** — monitor contract lifecycle stages
• **Reports** — procurement analytics and exports`,
    suggestions: ['Create request', 'Pending requests', 'Total spent'],
  },
  {
    id: 'co-navigation',
    keywords: ['contract officer sidebar', 'officer modules', 'officer pages', 'officer navigation'],
    surfaces: ['contract-officer'],
    answer: `**Contract Officer Sidebar Modules:**

• **Dashboard** — compliance KPIs, pipeline charts
• **Draft Contracts** — create new agreements
• **Upload Docs** — attach contract documents
• **Review Terms** — approve or flag clauses
• **Renewals** — track expiring contracts
• **Amendments** — manage contract changes
• **Compliance** — monitor obligations
• **Reports** — contract analytics, Compliance Reactor chart`,
    suggestions: ['Draft contracts', 'At-risk compliance', 'Flagged clauses'],
  },
  {
    id: 'su-navigation',
    keywords: ['supplier sidebar', 'vendor modules', 'supplier pages', 'supplier navigation'],
    surfaces: ['supplier'],
    answer: `**Supplier / Vendor Sidebar Modules:**

• **Dashboard** — contract KPIs, payment charts
• **Submit Quote** — bid on procurement requests
• **Contracts** — view your active agreements
• **Documents** — upload certifications & compliance docs
• **Offers** — review and accept contract offers
• **Status** — check contract lifecycle status
• **Payments** — track paid, pending, overdue amounts
• **Notifications** — alerts on offers, payments, documents`,
    suggestions: ['Submit quotation', 'My payments', 'Pending offers'],
  },
  {
    id: 'export-reports',
    keywords: ['export report', 'export pdf', 'export csv', 'download report'],
    answer: `**Exporting Reports in PCMS:**

Report pages (Super Admin, Procurement Manager, Contract Officer) include:
• **Export PDF** — download formatted report
• **Export CSV** — spreadsheet-compatible export

Click the export buttons on any report card. A success alert confirms the export.`,
    suggestions: ['Procurement reports', 'Contract reports', 'System reports'],
  },
  {
    id: 'co-review-terms',
    keywords: ['review terms', 'review clause', 'flag clause', 'approve clause', 'payment terms'],
    surfaces: ['contract-officer'],
    answer: `**Review Terms** (Contract Officer):

Review contract clauses with statuses:
• **Pending** — awaiting your review
• **Approved** — clause accepted
• **Flagged** — issue noted (e.g., SLA below threshold)

Common clauses: Payment Terms (Net 30), Liability Limitation, SLA, Termination Clause.`,
    suggestions: ['Flagged clauses', 'SLA meaning', 'Net 30 terms'],
  },
  {
    id: 'co-renewals',
    keywords: ['track renewal', 'expiring contract', 'renewal horizon', 'contract expir'],
    surfaces: ['contract-officer'],
    answer: `**Track Renewals** (Contract Officer):

• View contracts approaching end date
• **Renewal Horizon** chart groups by expiry window
• Auto-renewal alert setting (Super Admin → Settings → Auto Renewal Days)
• Suppliers receive expiry notifications`,
    suggestions: ['Active contracts', 'Compliance monitoring', 'Contract reports'],
  },
  {
    id: 'co-upload-docs',
    keywords: ['upload contract document', 'contract document', 'upload pdf', 'attach document'],
    surfaces: ['contract-officer'],
    answer: `**Upload Contract Documents** (Contract Officer):

• Select a contract and upload files (PDF, DOCX)
• Documents show name, size, upload date
• Linked to specific contract IDs
• Visible in document audit reports`,
    suggestions: ['Draft contracts', 'Review terms', 'Contract reports'],
  },
  {
    id: 'su-offers',
    keywords: ['contract offer', 'accept offer', 'reject offer', 'offer expir', 'pending offer'],
    surfaces: ['supplier'],
    answer: `**Contract Offers** (Supplier):

• Receive offers with title, value (₱), duration
• Status: **pending**, **accepted**, **rejected**
• Each offer has received date and expiry date
• Accept before expiry to proceed with contract`,
    suggestions: ['Pending offers', 'View contracts', 'Notifications'],
  },
  {
    id: 'su-notifications',
    keywords: ['notification', 'unread', 'alert', 'contract expir', 'quotation accepted'],
    surfaces: ['supplier'],
    answer: `**Supplier Notifications:**

Alert types:
• **Warning** — contract expiring, documents required
• **Success** — quotation accepted
• **Info** — new procurement requests to review

View all on **Notifications** page. Unread items appear highlighted.`,
    suggestions: ['Unread alerts', 'Submit quotation', 'Required documents'],
  },
  {
    id: 'sa-categories',
    keywords: ['supplier categor', 'add category', 'manage categor', 'it technology', 'office supplies'],
    surfaces: ['super-admin'],
    answer: `**Supplier Categories** (Super Admin):

Default categories: IT & Technology, Office Supplies, Security, Facilities, Automotive, Professional Services, Construction, Healthcare.

• **Add** new categories
• **Edit** or remove existing ones
• Suppliers are assigned categories during approval`,
    suggestions: ['Approve suppliers', 'All contracts', 'Live system stats'],
  },
  {
    id: 'sa-roles-permissions',
    keywords: ['role permission', 'what can each role', 'role access', 'permissions'],
    surfaces: ['super-admin'],
    answer: `**Role Permissions in PCMS:**

• **Super Admin** — full system: users, settings, all data, backup
• **Procurement Manager** — requests, suppliers, contracts, tracking, reports
• **Contract Officer** — drafting, documents, review, renewals, compliance
• **Supplier** — quotations, own contracts, documents, payments, notifications

Each role only sees their scoped sidebar modules.`,
    suggestions: ['Manage roles', 'What roles exist?', 'Add new user'],
  },
  {
    id: 'pm-reject',
    keywords: ['reject request', 'decline request', 'deny procurement'],
    surfaces: ['procurement-manager'],
    answer: `**Reject a Procurement Request:**

1. Go to **Procurement** (Manage Procurement)
2. Find the pending request
3. Click **Reject** on the request row
4. Status changes to **Rejected**

Rejected requests won't proceed to supplier bidding.`,
    suggestions: ['Approve requests', 'Request statuses', 'Pending requests'],
  },
  {
    id: 'pm-manage',
    keywords: ['manage procurement', 'procurement page', 'procurement list'],
    surfaces: ['procurement-manager'],
    answer: `**Manage Procurement Page:**

• View all procurement requests in a table
• Click a row for full **Request Details** modal
• **Approve** or **Reject** pending requests
• **Start** moves approved requests to in-progress
• Filter by status visually`,
    suggestions: ['Create request', 'Pending requests', 'Request statuses'],
  },
  {
    id: '31-modules',
    keywords: ['31 modules', 'how many pages', 'how many modules', 'system modules'],
    answer: `**PCMS has 31 modules** across 4 role portals:

• Super Admin: 8 pages
• Procurement Manager: 7 pages
• Contract Officer: 8 pages
• Supplier: 8 pages

Plus public pages: Home, Login, Register, and Emerald AI on every screen.`,
    suggestions: ['What roles exist?', 'Emerald AI chatbot', 'What is PCMS?'],
  },
  {
    id: 'developer-credit',
    keywords: ['who built', 'who developed', 'developer', 'raminder', 'jangao', 'who made', 'who created pcms', 'architect'],
    answer: `**PCMS Developer — Raminder Jangao** ✦

**Role:** Lead Developer & System Architect
**Edition:** Emerald Blue Edition

Raminder Jangao designed and built PCMS end-to-end:

• **4 Role Portals** — Super Admin, Procurement Manager, Contract Officer, Supplier
• **Emerald Blue Theme** — emerald, teal, cyan design system
• **Emerald AI Chatbot** — 190+ quick questions, live data, world knowledge
• **31 Modules** — dashboards, charts, workflows, reports
• **Tech Stack** — React 18, TypeScript, Tailwind CSS, Vite, Recharts

*"Architecting intelligent procurement experiences"*`,
    suggestions: ['What is PCMS?', 'Emerald Blue theme', 'Emerald AI chatbot'],
  },
];
