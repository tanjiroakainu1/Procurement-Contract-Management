/**
 * Vercel serverless function — Emerald AI external knowledge API
 * Route: POST /api/chat
 */

const TERM_MAP = {
  procurement: 'Procurement',
  'contract management': 'Contract management',
  'philippines economy': 'Economy of the Philippines',
  'economy of the philippines': 'Economy of the Philippines',
  gdpr: 'General Data Protection Regulation',
  sla: 'Service-level agreement',
  rfp: 'Request for proposal',
  'net 30': 'Payment terms',
  oauth: 'OAuth',
  'vendor onboarding': 'Supplier onboarding',
  'spend analysis': 'Spend analysis',
  'it governance': 'Information technology governance',
  'contract law': 'Contract',
  'password security': 'Password',
  bidding: 'Competitive bidding',
  'single sign-on': 'Single sign-on',
};

const BUILTIN_ANSWERS = [
  {
    key: 'procurement',
    answer:
      '**Procurement** is the process of finding and acquiring goods, services, or works from external sources. It involves needs assessment, supplier selection, negotiation, purchase, and contract management. PCMS digitizes this entire lifecycle.',
  },
  {
    key: 'best practices for contract management',
    answer:
      '**Contract Management Best Practices:**\n• Centralize all contracts in one system (like PCMS)\n• Track key dates: start, end, renewal, milestones\n• Monitor compliance obligations\n• Maintain version control for amendments\n• Use automated alerts for expirations\n• Regular performance reviews with suppliers',
  },
  {
    key: 'password security',
    answer:
      '**Password Security Best Practices:**\n• Use 12+ characters with mixed case, numbers, symbols\n• Never reuse passwords across systems\n• Enable multi-factor authentication when available\n• Use a password manager\n• Change passwords after any suspected breach',
  },
  {
    key: 'net 30',
    answer:
      "**Net 30** means payment is due within 30 days of the invoice date. It's a common commercial payment term. In PCMS, payment terms like this appear in contract review clauses.",
  },
  {
    key: 'tips for supplier negotiation',
    answer:
      '**Supplier Negotiation Tips:**\n• Research market rates before negotiating\n• Bundle purchases for volume discounts\n• Define clear SLAs and penalties\n• Build long-term relationships\n• Always get terms in writing via formal contracts',
  },
  {
    key: 'bidding tips',
    answer:
      '**Winning Procurement Bids:**\n• Read the full RFP requirements carefully\n• Price competitively but sustainably\n• Highlight relevant experience and certifications\n• Submit all required documents on time\n• Follow up professionally after submission',
  },
  {
    key: 'compliance frameworks',
    answer:
      '**Common Compliance Frameworks:**\n• **ISO 9001** — Quality management\n• **ISO 27001** — Information security\n• **SOC 2** — Service organization controls\n• **GDPR** — EU data protection\n• **HIPAA** — Healthcare data (US)\n\nPCMS tracks compliance obligations per contract.',
  },
];

function extractSearchTerm(query) {
  let q = query.toLowerCase();
  q = q.replace(/^(what is|what are|who is|who are|tell me about|explain|define|how does|describe)\s+/i, '');
  q = q.replace(/\?+$/g, '').trim();

  for (const [key, val] of Object.entries(TERM_MAP)) {
    if (q.includes(key)) return val;
  }

  return q.replace(/\b\w/g, (c) => c.toUpperCase());
}

function getBuiltinAnswer(query) {
  const q = query.toLowerCase();
  for (const { key, answer } of BUILTIN_ANSWERS) {
    if (q.includes(key)) return answer;
  }
  return null;
}

async function searchWikipedia(query) {
  const searchTerm = extractSearchTerm(query);
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(searchTerm)}`;

  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'PCMS-EmeraldAI/1.0 (Vercel)' },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;

    const data = await res.json();
    if (!data.extract) return null;

    let answer = `**${data.title ?? searchTerm}** (via Wikipedia)\n\n${data.extract}`;
    const pageUrl = data.content_urls?.desktop?.page;
    if (pageUrl) answer += `\n\n📖 Read more: ${pageUrl}`;
    return answer;
  } catch {
    return null;
  }
}

async function searchDuckDuckGo(query) {
  const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_redirect=1&skip_disambig=1`;

  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'PCMS-EmeraldAI/1.0 (Vercel)' },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;

    const data = await res.json();
    if (!data.AbstractText) return null;

    return `**${data.AbstractSource ?? 'DuckDuckGo'}**\n\n${data.AbstractText}`;
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'POST required' });
  }

  const { message = '', test = false } = req.body ?? {};
  const trimmed = String(message).trim();

  if (test || trimmed === 'ping') {
    return res.status(200).json({
      success: true,
      answer: 'Emerald AI API is online and ready on Vercel! 🟢',
      source: 'general',
    });
  }

  if (!trimmed) {
    return res.status(400).json({ success: false, error: 'Empty message' });
  }

  const wikiAnswer = await searchWikipedia(trimmed);
  if (wikiAnswer) {
    return res.status(200).json({
      success: true,
      answer: wikiAnswer,
      source: 'wikipedia',
      suggestions: ['Tell me more', 'How does this relate to procurement?', 'What is PCMS?'],
    });
  }

  const ddgAnswer = await searchDuckDuckGo(trimmed);
  if (ddgAnswer) {
    return res.status(200).json({
      success: true,
      answer: ddgAnswer,
      source: 'general',
    });
  }

  const builtin = getBuiltinAnswer(trimmed);
  if (builtin) {
    return res.status(200).json({
      success: true,
      answer: builtin,
      source: 'general',
    });
  }

  return res.status(200).json({
    success: true,
    answer: `I searched external sources but couldn't find a detailed answer for "${trimmed}". Try being more specific, or ask me about **PCMS** — I have extensive built-in knowledge about our procurement system!`,
    source: 'general',
  });
}
