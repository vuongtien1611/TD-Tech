// Locale configuration for the static build. Edit here to enable/disable languages or change their review status.
// status: 'approved' → indexable, no draft note.  'draft' → noindex + small footer note (demo/review stage).
// enabled:false → the locale is not built and not shown in the switcher.
export const DEFAULT_LOCALE = 'vi';
export const SHOW_DRAFT_NOTE = true; // small, discreet note in the footer of draft locales (set false for production)
export const LOCALES = {
  vi: { code: 'vi', short: 'VI', label: 'Tiếng Việt', dir: '', og: 'vi_VN', status: 'approved', enabled: true },
  en: { code: 'en', short: 'EN', label: 'English', dir: 'en/', og: 'en_US', status: 'draft', enabled: true },
  ja: { code: 'ja', short: 'JA', label: '日本語', dir: 'ja/', og: 'ja_JP', status: 'draft', enabled: true }
};
export const ENABLED = Object.values(LOCALES).filter((l) => l.enabled);
