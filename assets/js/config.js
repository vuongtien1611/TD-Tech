/* TD TECH – runtime configuration (no secrets here: this file is public). */
window.TDT_CONFIG = {
  hotline: '0972.644.264',
  hotlineTel: '0972644264',
  zaloUrl: 'https://zalo.me/0972644264',
  siteUrl: '', // set the official domain for canonical / OG URLs when known
  /* RFQ backend endpoint (e.g. '/wp-json/tdtech/v1/rfq'). Empty = no backend yet, nothing is sent. */
  rfqEndpoint: '',
  /* While rfqEndpoint is empty: 'notice' = keep the form visible with an upfront warning; 'cta-only' = hide the fields and show only call/Zalo. */
  rfqOfflineMode: 'notice',
  maxUploadBytes: 25 * 1024 * 1024,
  allowedExt: ['pdf', 'dwg', 'zip'],
  /* Profile PDFs per language. Never link a file that does not exist; unavailable languages fall back to the Vietnamese PDF with a visible note. */
  profiles: {
    vi: { available: true, file: 'assets/documents/Ho_So_Nang_Luc_TD_TECH_vi.pdf' },
    en: { available: false, file: null }, // set available:true + file when an official English PDF exists
    ja: { available: false, file: null }
  }
};
