import type { ChatContext, ChatResponse } from '../types/chat';
import { systemKnowledge } from '../data/chatKnowledge';
import { getComplianceRate } from '../utils/contractOfficerMetrics';
import {
  getContracts,
  getSuppliers,
  getProcurementRequests,
  getQuotations,
  getAuditLogs,
  getSettings,
  getAmendments,
  getComplianceItems,
  getReviewTerms,
  getPayments,
  getSupplierDocuments,
  getContractOffers,
  getBackups,
  getNotifications,
  getContractsForSupplier,
  roleAccounts,
  roleLabels,
  formatCurrency,
  formatCurrencyCompact,
} from '../data';

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^\w\s₱]/g, ' ').replace(/\s+/g, ' ').trim();
}

function scoreMatch(message: string, keywords: string[]): number {
  const norm = normalize(message);
  let score = 0;
  for (const kw of keywords) {
    const nkw = normalize(kw);
    if (norm.includes(nkw)) {
      score += nkw.split(' ').length * 2;
    } else {
      const words = nkw.split(' ').filter((w) => w.length > 3);
      const matched = words.filter((w) => norm.includes(w)).length;
      if (matched > 0) score += matched;
    }
  }
  return score;
}

function buildLiveSnapshot(context: ChatContext): string {
  const contracts = getContracts();
  const suppliers = getSuppliers();
  const requests = getProcurementRequests();
  const settings = getSettings();
  const amendments = getAmendments();
  const compliance = getComplianceItems();
  const reviewTerms = getReviewTerms();
  const payments = getPayments();
  const offers = getContractOffers();
  const backups = getBackups();
  const logs = getAuditLogs();

  const activeContracts = contracts.filter((c) => c.status === 'active').length;
  const pendingRequests = requests.filter((r) => r.status === 'pending').length;
  const approvedSpend = requests.filter((r) => r.status === 'approved').reduce((s, r) => s + r.amount, 0);
  const atRisk = compliance.filter((c) => c.status === 'at-risk').length;
  const nonCompliant = compliance.filter((c) => c.status === 'non-compliant').length;
  const pendingAmendments = amendments.filter((a) => a.status === 'pending').length;
  const flaggedClauses = reviewTerms.filter((r) => r.status === 'flagged').length;
  const pendingSuppliers = suppliers.filter((s) => s.status === 'pending').length;

  let supplierSection = '';
  if (context.userEmail) {
    const myPaymentsFixed = payments.filter((p) => p.supplierEmail.toLowerCase() === context.userEmail?.toLowerCase());
    const myDocs = getSupplierDocuments().filter((d) => d.supplierEmail.toLowerCase() === context.userEmail?.toLowerCase());
    const myOffers = offers.filter((o) => o.supplierEmail.toLowerCase() === context.userEmail?.toLowerCase());
    const pendingPay = myPaymentsFixed.filter((p) => p.status === 'pending' || p.status === 'processing').length;
    const requiredDocs = myDocs.filter((d) => d.status === 'required' || d.status === 'expired').length;

    supplierSection = `
**Your Supplier Data:**
• Payments tracked: ${myPaymentsFixed.length} (${pendingPay} pending/processing)
• Documents: ${myDocs.length} total, ${requiredDocs} need attention
• Contract offers: ${myOffers.length} (${myOffers.filter((o) => o.status === 'pending').length} pending)`;
  }

  return `**📊 Live System Snapshot** (real-time from your data):

• **Contracts:** ${contracts.length} total — ${activeContracts} active, ${contracts.filter((c) => c.status === 'draft').length} draft, ${contracts.filter((c) => c.status === 'expired').length} expired
• **Procurement Requests:** ${requests.length} — ${pendingRequests} pending, ${requests.filter((r) => r.status === 'approved').length} approved
• **Approved Spend:** ${formatCurrencyCompact(approvedSpend)}
• **Suppliers:** ${suppliers.length} — ${pendingSuppliers} pending approval
• **Quotations:** ${getQuotations().length}
• **Compliance:** ${atRisk} at-risk, ${nonCompliant} non-compliant
• **Amendments:** ${pendingAmendments} pending
• **Flagged Clauses:** ${flaggedClauses}
• **Backups:** ${backups.length} records
• **Audit Logs:** ${logs.length} entries
• **Settings:** Approval threshold ${formatCurrency(settings.approvalThreshold)}, dual approval ${settings.requireDualApproval ? 'ON' : 'OFF'}
${supplierSection}`;
}

function answerLiveDataQuery(message: string, context: ChatContext): ChatResponse | null {
  const norm = normalize(message);
  const liveTriggers = ['live', 'current', 'right now', 'how many', 'count', 'statistics', 'stats', 'snapshot', 'total', 'pending', 'at-risk', 'at risk', 'my payment', 'my document', 'overdue', 'unread', 'compliance rate', 'supplier data', 'expiring'];

  if (!liveTriggers.some((t) => norm.includes(t))) return null;

  if (norm.includes('total supplier') || norm.includes('how many supplier') || (norm.includes('supplier') && norm.includes('registered'))) {
    const total = getSuppliers().length;
    const pending = getSuppliers().filter((s) => s.status === 'pending').length;
    return {
      content: `There are **${total} suppliers** in PCMS — **${pending}** pending approval, **${total - pending}** active/suspended/other.`,
      source: 'live-data',
      confidence: 0.93,
      suggestions: ['Pending suppliers', 'Approve suppliers', 'Live system stats'],
    };
  }

  if (norm.includes('pending supplier')) {
    const pending = getSuppliers().filter((s) => s.status === 'pending').length;
    const list = getSuppliers().filter((s) => s.status === 'pending').map((s) => `• **${s.name}** (${s.category})`).join('\n');
    return {
      content: `**${pending} suppliers pending approval:**\n\n${list || 'None pending.'}`,
      source: 'live-data',
      confidence: 0.93,
      suggestions: ['Approve suppliers', 'Supplier categories', 'Live system stats'],
    };
  }

  if (norm.includes('total contract value') || norm.includes('contract value') && norm.includes('total')) {
    const total = getContracts().reduce((s, c) => s + c.value, 0);
    return {
      content: `Total value of all contracts is **${formatCurrency(total)}** across ${getContracts().length} contracts.`,
      source: 'live-data',
      confidence: 0.93,
      suggestions: ['Active contracts', 'All contracts', 'Live system stats'],
    };
  }

  if (norm.includes('compliance rate')) {
    const rate = getComplianceRate(getComplianceItems());
    return {
      content: `Current **compliance rate** is **${rate}%** based on obligation tracking across all contracts.`,
      source: 'live-data',
      confidence: 0.93,
      suggestions: ['At-risk compliance', 'Non-compliant items', 'Compliance monitoring'],
    };
  }

  if (norm.includes('non-compliant') || norm.includes('non compliant')) {
    const items = getComplianceItems().filter((c) => c.status === 'non-compliant');
    const list = items.map((i) => `• **${i.title}** — ${i.obligation} (due ${i.dueDate})`).join('\n');
    return {
      content: `**${items.length} non-compliant obligations:**\n\n${list || 'All obligations compliant.'}`,
      source: 'live-data',
      confidence: 0.92,
      suggestions: ['At-risk compliance', 'Compliance rate', 'Compliance monitoring'],
    };
  }

  if (norm.includes('approved request')) {
    const approved = getProcurementRequests().filter((r) => r.status === 'approved').length;
    return {
      content: `There are **${approved} approved procurement requests** in the system.`,
      source: 'live-data',
      confidence: 0.92,
      suggestions: ['Pending requests', 'Total spent', 'Create request'],
    };
  }

  if (norm.includes('expiring') || norm.includes('expire soon')) {
    const soon = getContracts().filter((c) => {
      const end = new Date(c.endDate).getTime();
      return end < Date.now() + 365 * 24 * 60 * 60 * 1000 && c.status === 'active';
    });
    const list = soon.map((c) => `• **${c.title}** — ends ${c.endDate}`).join('\n');
    return {
      content: `**${soon.length} active contracts** expiring within 12 months:\n\n${list || 'None in this window.'}`,
      source: 'live-data',
      confidence: 0.9,
      suggestions: ['Track renewals', 'Active contracts', 'Contract reports'],
    };
  }

  if (context.userEmail && norm.includes('overdue')) {
    const overdue = getPayments().filter((p) => p.supplierEmail.toLowerCase() === context.userEmail!.toLowerCase() && p.status === 'overdue');
    const list = overdue.map((p) => `• **${p.description}** — ${formatCurrency(p.amount)} (due ${p.dueDate})`).join('\n');
    return {
      content: overdue.length ? `**${overdue.length} overdue payments:**\n\n${list}` : 'You have **no overdue payments**. ✅',
      source: 'live-data',
      confidence: 0.93,
      suggestions: ['My payments', 'Payment status', 'Notifications'],
    };
  }

  if (context.userEmail && norm.includes('pending offer')) {
    const pending = getContractOffers().filter((o) => o.supplierEmail.toLowerCase() === context.userEmail!.toLowerCase() && o.status === 'pending');
    const list = pending.map((o) => `• **${o.title}** — ${formatCurrency(o.value)} (expires ${o.expiresAt})`).join('\n');
    return {
      content: pending.length ? `**${pending.length} pending offers:**\n\n${list}` : 'You have **no pending contract offers** right now.',
      source: 'live-data',
      confidence: 0.93,
      suggestions: ['Accept offer', 'Contract offers', 'View contracts'],
    };
  }

  if (context.userEmail && norm.includes('unread')) {
    const unread = getNotifications().filter((n) => !n.read).length;
    return {
      content: `You have **${unread} unread notifications** in the system.`,
      source: 'live-data',
      confidence: 0.9,
      suggestions: ['Notifications', 'Contract offers', 'Required documents'],
    };
  }

  if (context.userEmail && (norm.includes('supplier data') || norm.includes('my summary') || norm.includes('summary of my'))) {
    const email = context.userEmail.toLowerCase();
    const myContracts = getContractsForSupplier(email);
    const myPayments = getPayments().filter((p) => p.supplierEmail.toLowerCase() === email);
    const myDocs = getSupplierDocuments().filter((d) => d.supplierEmail.toLowerCase() === email);
    const myOffers = getContractOffers().filter((o) => o.supplierEmail.toLowerCase() === email);
    return {
      content: `**Your Supplier Summary:**
• Active contracts: ${myContracts.filter((c) => c.status === 'active').length} of ${myContracts.length}
• Payments: ${myPayments.length} (${myPayments.filter((p) => p.status === 'pending').length} pending)
• Documents: ${myDocs.length} (${myDocs.filter((d) => d.status === 'required' || d.status === 'expired').length} need attention)
• Offers: ${myOffers.filter((o) => o.status === 'pending').length} pending`,
      source: 'live-data',
      confidence: 0.95,
      suggestions: ['My payments', 'Required documents', 'Pending offers'],
    };
  }

  if (context.userEmail && norm.includes('active contract') && context.surface === 'supplier') {
    const active = getContractsForSupplier(context.userEmail).filter((c) => c.status === 'active').length;
    return {
      content: `You have **${active} active contracts** as a supplier.`,
      source: 'live-data',
      confidence: 0.93,
      suggestions: ['View contracts', 'Contract status', 'My payments'],
    };
  }

  if (norm.includes('pending request') || norm.includes('how many request')) {
    const pending = getProcurementRequests().filter((r) => r.status === 'pending').length;
    return {
      content: `There are **${pending} pending procurement requests** in the system right now.\n\n${buildLiveSnapshot(context)}`,
      source: 'live-data',
      confidence: 0.95,
      suggestions: ['Total spent', 'Create request', 'Approve requests'],
    };
  }

  if (norm.includes('active contract') || norm.includes('how many contract')) {
    const active = getContracts().filter((c) => c.status === 'active').length;
    return {
      content: `There are **${active} active contracts** currently in PCMS.\n\n${buildLiveSnapshot(context)}`,
      source: 'live-data',
      confidence: 0.95,
      suggestions: ['Contract statuses', 'Track renewals', 'All contracts'],
    };
  }

  if (norm.includes('total spent') || norm.includes('approved spend')) {
    const spent = getProcurementRequests().filter((r) => r.status === 'approved').reduce((s, r) => s + r.amount, 0);
    return {
      content: `Total **approved procurement spend** is **${formatCurrency(spent)}**.\n\n${buildLiveSnapshot(context)}`,
      source: 'live-data',
      confidence: 0.95,
      suggestions: ['Pending requests', 'Procurement reports', 'Active contracts'],
    };
  }

  if (norm.includes('approval threshold')) {
    const s = getSettings();
    return {
      content: `The current **approval threshold** is **${formatCurrency(s.approvalThreshold)}**. Dual approval is ${s.requireDualApproval ? '**enabled**' : '**disabled**'}. Auto-renewal alert: ${s.autoRenewalDays} days before expiry.`,
      source: 'live-data',
      confidence: 0.95,
      suggestions: ['System settings', 'Dual approval', 'Live system stats'],
    };
  }

  if (norm.includes('at-risk') || norm.includes('at risk')) {
    const items = getComplianceItems().filter((c) => c.status === 'at-risk');
    const list = items.map((i) => `• **${i.title}** — ${i.obligation} (due ${i.dueDate})`).join('\n');
    return {
      content: `**${items.length} compliance items at-risk:**\n\n${list || 'None currently at-risk.'}\n\n${buildLiveSnapshot(context)}`,
      source: 'live-data',
      confidence: 0.92,
      suggestions: ['Compliance monitoring', 'Flagged clauses', 'Non-compliant items'],
    };
  }

  if (norm.includes('pending amendment')) {
    const pending = getAmendments().filter((a) => a.status === 'pending');
    const list = pending.map((a) => `• **${a.title}** on ${a.contractId}`).join('\n');
    return {
      content: `**${pending.length} pending amendments:**\n\n${list || 'No pending amendments.'}`,
      source: 'live-data',
      confidence: 0.92,
      suggestions: ['Manage amendments', 'Draft contracts', 'Live system stats'],
    };
  }

  if (norm.includes('flagged')) {
    const flagged = getReviewTerms().filter((r) => r.status === 'flagged');
    const list = flagged.map((r) => `• **${r.title}** — ${r.clause}${r.notes ? ` (${r.notes})` : ''}`).join('\n');
    return {
      content: `**${flagged.length} flagged clauses** need review:\n\n${list || 'No flagged clauses.'}`,
      source: 'live-data',
      confidence: 0.92,
      suggestions: ['Review terms', 'Draft contracts', 'Compliance monitoring'],
    };
  }

  if (context.userEmail && (norm.includes('my payment') || norm.includes('payment status'))) {
    const myPayments = getPayments().filter((p) => p.supplierEmail.toLowerCase() === context.userEmail!.toLowerCase());
    const list = myPayments.map((p) => `• **${p.description}** — ${formatCurrency(p.amount)} — ${p.status} (due ${p.dueDate})`).join('\n');
    return {
      content: `**Your Payments (${myPayments.length}):**\n\n${list}`,
      source: 'live-data',
      confidence: 0.95,
      suggestions: ['Required documents', 'Contract offers', 'Notifications'],
    };
  }

  if (context.userEmail && norm.includes('my document')) {
    const myDocs = getSupplierDocuments().filter((d) => d.supplierEmail.toLowerCase() === context.userEmail!.toLowerCase());
    const list = myDocs.map((d) => `• **${d.name}** (${d.type}) — ${d.status}`).join('\n');
    return {
      content: `**Your Documents (${myDocs.length}):**\n\n${list}`,
      source: 'live-data',
      confidence: 0.95,
      suggestions: ['Required documents', 'Upload documents', 'Compliance monitoring'],
    };
  }

  if (norm.includes('live') || norm.includes('statistic') || norm.includes('snapshot') || norm.includes('current')) {
    return {
      content: buildLiveSnapshot(context),
      source: 'live-data',
      confidence: 0.9,
      suggestions: ['Pending requests', 'Active contracts', 'At-risk compliance'],
    };
  }

  return null;
}

function answerDashboardQuery(surface: string): ChatResponse | null {
  const dashboards: Record<string, string> = {
    'super-admin': `**Super Admin Dashboard** shows:
• System-wide KPIs: users, contracts, suppliers, audit activity
• Interactive charts: contract distribution, spend trends, supplier ratings
• Quick actions: Manage Users, View Contracts, System Reports, Backup Data
• Full sidebar: Users, Roles, Settings, Categories, Contracts, Reports, Backup`,
    'procurement-manager': `**Procurement Manager Dashboard** shows:
• KPIs: total requests, approved count, spend, active contracts
• Charts: request status breakdown, spend by department, supplier performance
• Quick actions: Create Request, Approve Suppliers, Manage Contracts, View Reports
• Sidebar: New Request, Procurement, Approve Suppliers, Contracts, Tracking, Reports`,
    'contract-officer': `**Contract Officer Dashboard** shows:
• KPIs: drafts, active contracts, renewals due, compliance score
• Charts: contract pipeline, compliance status, renewal timeline
• Quick actions: Draft Contract, Upload Documents, Track Renewals, Compliance Check
• Sidebar: Draft, Upload Docs, Review Terms, Renewals, Amendments, Compliance, Reports`,
    supplier: `**Supplier Dashboard** shows:
• KPIs: active contracts, pending quotations, open offers, payment summary
• Charts: contract values, payment status, document compliance
• Quick actions: Submit Quotation, View Contracts, Upload Documents, View Offers
• Sidebar: Submit Quote, Contracts, Documents, Offers, Status, Payments, Notifications`,
  };

  const content = dashboards[surface];
  if (!content) return null;
  return { content, source: 'knowledge', confidence: 0.88, suggestions: ['Live system stats', 'Quick questions', 'Workflow'] };
}

export function resolveSystemAnswer(message: string, context: ChatContext): ChatResponse {
  const norm = normalize(message);

  if (norm.includes('dashboard') || norm.includes('my portal')) {
    const dash = answerDashboardQuery(context.surface);
    if (dash) return dash;
  }

  if (norm.includes('sidebar') || norm.includes('navigation') || norm.includes('modules') && norm.includes('sidebar')) {
    const nav = answerNavigationQuery(context.surface);
    if (nav) return nav;
  }

  const live = answerLiveDataQuery(message, context);
  if (live) return live;

  let best: { entry: (typeof systemKnowledge)[0]; score: number } | null = null;

  for (const entry of systemKnowledge) {
    const score = scoreMatch(message, entry.keywords);
    if (entry.surfaces && entry.surfaces.length > 0) {
      const onSurface = entry.surfaces.includes(context.surface);
      if (onSurface && score > 0) {
        if (!best || score + 2 > best.score) best = { entry, score: score + 2 };
        continue;
      }
    }
    if (score > 0 && (!best || score > best.score)) {
      best = { entry, score };
    }
  }

  if (best && best.score >= 2) {
    const confidence = Math.min(0.98, 0.5 + best.score * 0.08);
    return {
      content: best.entry.answer,
      source: 'knowledge',
      confidence,
      suggestions: best.entry.suggestions,
    };
  }

  if (norm.includes('hello') || norm.includes('hi ') || norm === 'hi' || norm.includes('hey')) {
    const name = context.userName ? `, **${context.userName}**` : '';
    const role = context.userRole ? roleLabels[context.userRole] : 'visitor';
    return {
      content: `Hello${name}! 👋 I'm **Emerald AI**, your PCMS assistant. You're currently in the **${role}** context. I can help with system guides, live data, and general knowledge. Try a quick question below!`,
      source: 'system',
      confidence: 0.85,
      suggestions: getContextSuggestions(context),
    };
  }

  if (norm.includes('thank')) {
    return {
      content: `You're welcome! Feel free to ask anything about PCMS or the world beyond. I'm here 24/7. 💎`,
      source: 'system',
      confidence: 0.8,
    };
  }

  return {
    content: '',
    source: 'system',
    confidence: 0,
    suggestions: getContextSuggestions(context),
  };
}

function answerNavigationQuery(surface: string): ChatResponse | null {
  const navAnswers: Record<string, string> = {
    'super-admin': systemKnowledge.find((e) => e.id === 'sa-navigation')?.answer ?? '',
    'procurement-manager': systemKnowledge.find((e) => e.id === 'pm-navigation')?.answer ?? '',
    'contract-officer': systemKnowledge.find((e) => e.id === 'co-navigation')?.answer ?? '',
    supplier: systemKnowledge.find((e) => e.id === 'su-navigation')?.answer ?? '',
  };
  const content = navAnswers[surface];
  if (!content) return null;
  return { content, source: 'knowledge', confidence: 0.9, suggestions: ['My dashboard', 'Live system stats', 'Quick questions'] };
}

function getContextSuggestions(context: ChatContext): string[] {
  const map: Record<string, string[]> = {
    'guest-home': ['What is PCMS?', 'Demo credentials', 'Emerald AI chatbot', 'Workflow'],
    'guest-login': ['All demo accounts', 'Quick access panel', 'Which portal for me?'],
    'guest-register': ['Registration steps', 'Supplier signup', 'Available roles'],
    'super-admin': ['Sidebar modules', 'Live system stats', 'Add new user', 'Backup & restore'],
    'procurement-manager': ['Create request', 'Pending requests', 'Sidebar guide', 'Total spent'],
    'contract-officer': ['At-risk compliance', 'Flagged clauses', 'Sidebar guide', 'Compliance rate'],
    supplier: ['My payments', 'Pending offers', 'Sidebar guide', 'Required documents'],
  };
  return map[context.surface] ?? ['What is PCMS?', 'Workflow', 'Demo credentials'];
}

export function getGreeting(context: ChatContext): string {
  const label = context.userRole ? roleLabels[context.userRole] : 'PCMS';
  const hour = new Date().getHours();
  const timeGreet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  return `${timeGreet}! I'm **Emerald AI** 💎 — your intelligent guide for **${label}**. I have quick questions tailored to your role — tap any chip below or ask me anything!`;
}

export function getRoleAccountsSummary(): string {
  return roleAccounts
    .map((a) => `• **${roleLabels[a.role]}:** ${a.email} / ${a.password}`)
    .join('\n');
}
