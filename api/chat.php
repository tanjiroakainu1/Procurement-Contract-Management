<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'error' => 'POST required']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
$message = trim($input['message'] ?? '');
$test = $input['test'] ?? false;

if ($test || $message === 'ping') {
    echo json_encode([
        'success' => true,
        'answer' => 'Emerald AI PHP API is online and ready! 🟢',
        'source' => 'general',
    ]);
    exit;
}

if ($message === '') {
    echo json_encode(['success' => false, 'error' => 'Empty message']);
    exit;
}

// Try Wikipedia for general knowledge
$wikiAnswer = searchWikipedia($message);
if ($wikiAnswer) {
    echo json_encode([
        'success' => true,
        'answer' => $wikiAnswer,
        'source' => 'wikipedia',
        'suggestions' => ['Tell me more', 'How does this relate to procurement?', 'What is PCMS?'],
    ]);
    exit;
}

// DuckDuckGo instant answer fallback
$ddgAnswer = searchDuckDuckGo($message);
if ($ddgAnswer) {
    echo json_encode([
        'success' => true,
        'answer' => $ddgAnswer,
        'source' => 'general',
    ]);
    exit;
}

// Built-in general knowledge responses
$builtin = getBuiltinAnswer($message);
if ($builtin) {
    echo json_encode([
        'success' => true,
        'answer' => $builtin,
        'source' => 'general',
    ]);
    exit;
}

echo json_encode([
    'success' => true,
    'answer' => "I searched external sources but couldn't find a detailed answer for \"" . htmlspecialchars($message) . "\". Try being more specific, or ask me about **PCMS** — I have extensive built-in knowledge about our procurement system!",
    'source' => 'general',
]);

function searchWikipedia(string $query): ?string
{
    $searchTerm = extractSearchTerm($query);
    $url = 'https://en.wikipedia.org/api/rest_v1/page/summary/' . rawurlencode($searchTerm);

    $ctx = stream_context_create(['http' => ['timeout' => 8, 'user_agent' => 'PCMS-EmeraldAI/1.0']]);
    $response = @file_get_contents($url, false, $ctx);
    if (!$response) return null;

    $data = json_decode($response, true);
    if (!isset($data['extract'])) return null;

    $title = $data['title'] ?? $searchTerm;
    $extract = $data['extract'];
    $pageUrl = $data['content_urls']['desktop']['page'] ?? '';

    $answer = "**{$title}** (via Wikipedia)\n\n{$extract}";
    if ($pageUrl) {
        $answer .= "\n\n📖 Read more: {$pageUrl}";
    }
    return $answer;
}

function searchDuckDuckGo(string $query): ?string
{
    $url = 'https://api.duckduckgo.com/?q=' . rawurlencode($query) . '&format=json&no_redirect=1&skip_disambig=1';
    $ctx = stream_context_create(['http' => ['timeout' => 6, 'user_agent' => 'PCMS-EmeraldAI/1.0']]);
    $response = @file_get_contents($url, false, $ctx);
    if (!$response) return null;

    $data = json_decode($response, true);
    $abstract = $data['AbstractText'] ?? '';
    if ($abstract === '') return null;

    $source = $data['AbstractSource'] ?? 'DuckDuckGo';
    return "**{$source}**\n\n{$abstract}";
}

function extractSearchTerm(string $query): string
{
    $q = strtolower($query);
    $q = preg_replace('/^(what is|what are|who is|who are|tell me about|explain|define|how does|describe)\s+/i', '', $q);
    $q = preg_replace('/\?+$/', '', $q);
    $q = trim($q);

    $map = [
        'procurement' => 'Procurement',
        'contract management' => 'Contract management',
        'philippines economy' => 'Economy of the Philippines',
        'economy of the philippines' => 'Economy of the Philippines',
        'gdpr' => 'General Data Protection Regulation',
        'sla' => 'Service-level agreement',
        'rfp' => 'Request for proposal',
        'net 30' => 'Payment terms',
        'oauth' => 'OAuth',
        'vendor onboarding' => 'Supplier onboarding',
        'spend analysis' => 'Spend analysis',
        'it governance' => 'Information technology governance',
        'contract law' => 'Contract',
        'password security' => 'Password',
        'bidding' => 'Competitive bidding',
        'single sign-on' => 'Single sign-on',
    ];

    foreach ($map as $key => $val) {
        if (strpos($q, $key) !== false) return $val;
    }

    return ucwords($q);
}

function getBuiltinAnswer(string $query): ?string
{
    $q = strtolower($query);

    $answers = [
        'procurement' => "**Procurement** is the process of finding and acquiring goods, services, or works from external sources. It involves needs assessment, supplier selection, negotiation, purchase, and contract management. PCMS digitizes this entire lifecycle.",
        'best practices for contract management' => "**Contract Management Best Practices:**\n• Centralize all contracts in one system (like PCMS)\n• Track key dates: start, end, renewal, milestones\n• Monitor compliance obligations\n• Maintain version control for amendments\n• Use automated alerts for expirations\n• Regular performance reviews with suppliers",
        'password security' => "**Password Security Best Practices:**\n• Use 12+ characters with mixed case, numbers, symbols\n• Never reuse passwords across systems\n• Enable multi-factor authentication when available\n• Use a password manager\n• Change passwords after any suspected breach",
        'net 30' => "**Net 30** means payment is due within 30 days of the invoice date. It's a common commercial payment term. In PCMS, payment terms like this appear in contract review clauses.",
        'tips for supplier negotiation' => "**Supplier Negotiation Tips:**\n• Research market rates before negotiating\n• Bundle purchases for volume discounts\n• Define clear SLAs and penalties\n• Build long-term relationships\n• Always get terms in writing via formal contracts",
        'bidding tips' => "**Winning Procurement Bids:**\n• Read the full RFP requirements carefully\n• Price competitively but sustainably\n• Highlight relevant experience and certifications\n• Submit all required documents on time\n• Follow up professionally after submission",
        'compliance frameworks' => "**Common Compliance Frameworks:**\n• **ISO 9001** — Quality management\n• **ISO 27001** — Information security\n• **SOC 2** — Service organization controls\n• **GDPR** — EU data protection\n• **HIPAA** — Healthcare data (US)\n\nPCMS tracks compliance obligations per contract.",
    ];

    foreach ($answers as $key => $answer) {
        if (strpos($q, $key) !== false) return $answer;
    }

    return null;
}
