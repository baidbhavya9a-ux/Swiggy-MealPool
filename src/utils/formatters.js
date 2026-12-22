export function formatINR(amount) {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function generateOrderId() {
  const num = Math.floor(100000 + Math.random() * 899999);
  const tag = String.fromCharCode(65 + Math.floor(Math.random() * 26));
  return `MP-${tag}${num}`;
}

export function formatShortTime(isoString) {
  if (!isoString) return 'Just now';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Just now';
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
}

export function formatShortDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

export function getGreeting(windowId) {
  if (windowId === 'evening') return 'Good evening!';
  if (windowId === 'dinner') return 'Dinner time!';
  return 'Good afternoon!';
}

export function pluralize(count, singular, plural) {
  return `${count} ${count === 1 ? singular : plural || `${singular}s`}`;
}

