/**
 * Client-side security utilities for input sanitization, XSS/SQLi payload detection,
 * strict HTTPS allowlisting, and safe display encoding.
 *
 * Note: Client-side SQLi/XSS validation provides defense-in-depth UX protection;
 * any backend database layer must always enforce parameterized queries / prepared statements.
 */

const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '/': '&#x2F;',
  '`': '&#x60;',
  '=': '&#x3D;',
};

const XSS_PATTERNS = [
  /<\s*script\b/i,
  /<\s*\/\s*script\s*>/i,
  /<\s*(iframe|object|embed|svg|math|meta|link|base)\b/i,
  /\bon[a-z]+\s*=/i,
  /(?:javascript|vbscript|data\s*:\s*text\/html)\s*:/i,
  /expression\s*\(/i,
  /\b(?:document\.cookie|document\.write|window\.location|eval\s*\()\b/i,
];

const SQLI_PATTERNS = [
  /(?:'|"|`)?\s*(?:\bor\b|\band\b)\s+(?:\d+\s*=\s*\d+|'[^']*'\s*=\s*'[^']*'|true|false)\b/i,
  /\bunion\s+(?:all\s+)?select\b/i,
  /;\s*(?:drop|delete|insert|update|alter|truncate|create|exec|execute)\b/i,
  /(?:--|\/\*|\*\/|#\s*$)/m,
  /\b(?:xp_cmdshell|information_schema|waitfor\s+delay|benchmark\s*\(|sleep\s*\()\b/i,
];

export function escapeHtml(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/[&<>"'`=/]/g, (char) => HTML_ESCAPE_MAP[char]);
}

export function sanitizeText(value, maxLength = 500) {
  if (typeof value !== 'string') return '';

  return value
    // Strip ASCII control chars except newline/tab, plus zero-width obfuscation chars
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200D\uFEFF]/g, '')
    // Remove HTML tags
    .replace(/<[^>]*>/g, '')
    // Neutralize dangerous URI schemes
    .replace(/(?:javascript|vbscript|data\s*:\s*text\/html)\s*:/gi, '')
    .slice(0, maxLength);
}

export function detectXssPayload(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  for (const pattern of XSS_PATTERNS) {
    if (pattern.test(value)) {
      return 'Potentially unsafe script or HTML event pattern detected and blocked.';
    }
  }
  return null;
}

export function detectSqlInjection(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  for (const pattern of SQLI_PATTERNS) {
    if (pattern.test(value)) {
      return 'Restricted SQL syntax pattern detected and rejected by input firewall.';
    }
  }
  return null;
}

export function safeExternalUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return '#';
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') return '#';
    if (!parsed.hostname || parsed.username || parsed.password) return '#';
    return parsed.toString();
  } catch {
    return '#';
  }
}

export function validateContactBrief({ name, scope, notes }, allowedScopes = []) {
  const errors = [];

  if (!allowedScopes.includes(scope)) {
    errors.push('Invalid focus area selection.');
  }

  for (const [label, fieldValue] of [
    ['Name', name],
    ['Project details', notes],
  ]) {
    const xssIssue = detectXssPayload(fieldValue);
    if (xssIssue) {
      errors.push(`${label}: ${xssIssue}`);
    }
    const sqliIssue = detectSqlInjection(fieldValue);
    if (sqliIssue) {
      errors.push(`${label}: ${sqliIssue}`);
    }
  }

  const cleanName = sanitizeText(name, 80).trim();
  const cleanNotes = sanitizeText(notes, 600).trim();

  return {
    ok: errors.length === 0,
    errors,
    sanitized: {
      name: cleanName,
      scope: allowedScopes.includes(scope) ? scope : allowedScopes[0] || '',
      notes: cleanNotes,
    },
  };
}
