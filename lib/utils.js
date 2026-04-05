import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { formatDistanceToNow, format, isToday, isYesterday, isThisWeek } from 'date-fns';

export function cn(...inputs) { return twMerge(clsx(inputs)); }

export function getInitials(name = '') {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

export function formatRelativeTime(date) {
  if (!date) return '';
  const d = new Date(date);
  const now = new Date();
  const diff = now - d;
  if (diff < 60000) return 'just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m`;
  if (isToday(d)) return format(d, 'h:mm a');
  if (isYesterday(d)) return 'Yesterday';
  if (isThisWeek(d)) return format(d, 'EEE');
  return format(d, 'MMM d');
}

export function formatMessageTime(date) {
  if (!date) return '';
  const d = new Date(date);
  return format(d, 'h:mm a');
}

export function formatFullDate(date) {
  if (!date) return '';
  return format(new Date(date), 'MMM d, yyyy');
}

export function formatDistance(date) {
  if (!date) return '';
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export const INDUSTRIES = [
  'Technology', 'Finance', 'Healthcare', 'Education', 'Consulting',
  'Design', 'Marketing', 'Legal', 'Engineering', 'Research',
  'Media', 'Government', 'Non-profit', 'Retail', 'Manufacturing',
];

export const DEPARTMENTS = [
  'Computer Science', 'Electrical Engineering', 'Mechanical Engineering',
  'Civil Engineering', 'Information Technology', 'Data Science',
  'Business Administration', 'Economics', 'Mathematics', 'Physics',
  'Chemistry', 'Biology', 'Architecture', 'Law', 'Medicine',
];

export const SKILLS_LIST = [
  'Python', 'JavaScript', 'React', 'Node.js', 'Machine Learning', 'Data Science',
  'System Design', 'Leadership', 'Product Management', 'UX/UI Design',
  'Cloud Architecture', 'DevOps', 'Finance', 'Marketing', 'Research',
  'Java', 'Go', 'Rust', 'TypeScript', 'SQL', 'MongoDB', 'AWS', 'Azure',
  'Docker', 'Kubernetes', 'GraphQL', 'Flutter', 'iOS', 'Android',
];

export const BADGE_META = {
  verified:      { label: 'Verified',       color: 'text-sky-400',  bg: 'bg-sky-400/10',  icon: '✓' },
  top_mentor:    { label: 'Top Mentor',      color: 'text-amber-400', bg: 'bg-amber-400/10', icon: '⭐' },
  rising_star:   { label: 'Rising Star',     color: 'text-neon-500', bg: 'bg-neon-500/10',  icon: '🚀' },
  open_to_connect: { label: 'Open to Connect', color: 'text-link-400', bg: 'bg-link-400/10', icon: '🔗' },
  recruiter:     { label: 'Recruiter',       color: 'text-rose-400', bg: 'bg-rose-400/10',  icon: '💼' },
};

export function getOnlineColor(status) {
  return {
    online:  'bg-neon-500',
    busy:    'bg-amber-400',
    away:    'bg-amber-400/60',
    offline: 'bg-white/20',
  }[status] ?? 'bg-white/20';
}

export function getOnlineLabel(status) {
  return { online: 'Online', busy: 'Busy', away: 'Away', offline: 'Offline' }[status] ?? 'Offline';
}

export function calculateCompletion(user) {
  let score = 20;
  if (user.image)          score += 10;
  if (user.headline)       score += 10;
  if (user.bio)            score += 10;
  if (user.location)       score += 5;
  if (user.skills?.length) score += 10;
  if (user.experience?.length) score += 15;
  if (user.education?.length)  score += 10;
  if (user.socialLinks?.linkedin) score += 5;
  if (user.graduationYear) score += 5;
  return Math.min(score, 100);
}

export function truncate(str, n = 120) {
  if (!str) return '';
  return str.length > n ? str.slice(0, n) + '…' : str;
}
