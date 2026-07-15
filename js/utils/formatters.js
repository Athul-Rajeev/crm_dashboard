// ============================================================
// CRM DASHBOARD — FORMATTERS
// Currency, dates, numbers, time-ago
// ============================================================

export function formatCurrency(value, compact = false) {
  if (compact && Math.abs(value) >= 1000) {
    const suffixes = ['', 'K', 'M', 'B'];
    const tier = Math.floor(Math.log10(Math.abs(value)) / 3);
    const suffix = suffixes[tier] || '';
    const scale = Math.pow(10, tier * 3);
    const scaled = value / scale;
    return '$' + scaled.toFixed(scaled < 10 ? 1 : 0) + suffix;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value, compact = false) {
  if (compact && Math.abs(value) >= 1000) {
    const suffixes = ['', 'K', 'M', 'B'];
    const tier = Math.floor(Math.log10(Math.abs(value)) / 3);
    const suffix = suffixes[tier] || '';
    const scale = Math.pow(10, tier * 3);
    const scaled = value / scale;
    return scaled.toFixed(scaled < 10 ? 1 : 0) + suffix;
  }
  return new Intl.NumberFormat('en-US').format(value);
}

export function formatPercent(value, decimals = 1) {
  return value.toFixed(decimals) + '%';
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatDateShort(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatTime(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export function timeAgo(dateStr) {
  if (!dateStr) return '';
  const now = new Date();
  const date = new Date(dateStr);
  const seconds = Math.floor((now - date) / 1000);

  if (seconds < 60) return 'just now';
  if (seconds < 3600) return Math.floor(seconds / 60) + 'm ago';
  if (seconds < 86400) return Math.floor(seconds / 3600) + 'h ago';
  if (seconds < 604800) return Math.floor(seconds / 86400) + 'd ago';
  if (seconds < 2592000) return Math.floor(seconds / 604800) + 'w ago';
  return formatDateShort(dateStr);
}

export function daysBetween(date1, date2) {
  const d1 = new Date(date1);
  const d2 = new Date(date2 || new Date());
  return Math.floor(Math.abs(d2 - d1) / (1000 * 60 * 60 * 24));
}

export function formatDuration(seconds) {
  if (!seconds) return '0m';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

export function getInitials(name) {
  if (!name) return '?';
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

export function getAvatarColor(name) {
  const colors = ['avatar-blue', 'avatar-green', 'avatar-purple', 'avatar-pink', 'avatar-cyan', 'avatar-warning'];
  let hash = 0;
  for (let i = 0; i < (name || '').length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export function getScoreClass(score) {
  if (score >= 70) return 'score-hot';
  if (score >= 40) return 'score-warm';
  return 'score-cold';
}

export function getPriorityClass(priority) {
  switch (priority) {
    case 'high': return 'priority-high';
    case 'medium': return 'priority-medium';
    case 'low': return 'priority-low';
    default: return '';
  }
}

export function getPriorityLabel(priority) {
  return priority.charAt(0).toUpperCase() + priority.slice(1);
}

export function truncate(str, len = 40) {
  if (!str || str.length <= len) return str || '';
  return str.slice(0, len) + '…';
}
