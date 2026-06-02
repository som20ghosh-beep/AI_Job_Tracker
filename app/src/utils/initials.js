/**
 * Extract initials from a resume name.
 * Takes first letter of each word, uppercase, max 4 chars.
 * e.g., "Full Stack V2" → "FSV2"
 *       "React Specialist" → "RS"
 */
export function getResumeInitials(resumeName) {
  if (!resumeName) return '';
  return resumeName
    .split(/\s+/)
    .map(word => {
      // If the word is a version number like "V2", keep as-is
      if (/^[A-Z]\d+$/i.test(word)) return word.toUpperCase();
      return word.charAt(0).toUpperCase();
    })
    .join('')
    .slice(0, 4);
}

/**
 * Get the favicon URL for a given portal
 */
export function getPortalFaviconUrl(portal) {
  const domains = {
    LinkedIn: 'linkedin.com',
    Naukri: 'naukri.com',
    Indeed: 'indeed.in',
  };
  const domain = domains[portal];
  if (domain) {
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
  }
  return null; // "Other" uses globe emoji
}

/**
 * Portal options with their display info
 */
export const PORTALS = ['LinkedIn', 'Naukri', 'Indeed', 'Other'];

/**
 * Kanban column definitions
 */
export const COLUMNS = [
  { id: 'scrapper', title: 'JOB SCRAPPER', accent: 'var(--accent-cyan)' },
  { id: 'applied', title: 'APPLIED', accent: 'var(--accent-primary)' },
  { id: 'done', title: 'INTERVIEW SCHEDULE', accent: 'var(--accent-purple)' },
  { id: 'yes', title: 'FOLLOW UP', accent: 'var(--accent-green)' },
  { id: 'followup', title: 'NO-RESPONSE / POSITION CLOSED', accent: 'var(--accent-red)' },
];
