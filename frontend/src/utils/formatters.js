/**
 * Formats a date string into readable Indonesian date time
 */
export function formatDate(dateString) {
  if (!dateString) return 'Baru saja';
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch (err) {
    return dateString;
  }
}

/**
 * Returns color classes for difficulty levels
 */
export function getDifficultyBadgeClass(difficulty) {
  switch ((difficulty || '').toLowerCase()) {
    case 'easy':
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    case 'hard':
      return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
    case 'medium':
    default:
      return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
  }
}

/**
 * Returns percentage color class
 */
export function getScoreColorClass(percentage) {
  if (percentage >= 80) return 'text-emerald-400 border-emerald-500';
  if (percentage >= 60) return 'text-amber-400 border-amber-500';
  return 'text-rose-400 border-rose-500';
}
