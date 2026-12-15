# Branleash AI v23 — quality-check fixes

- branleash-one.js: install/sign-in labels (BL_LABELS) added in fa, bn, es, fr, pt, tr, id, zh, ru, de — was English fallback in 10 languages. All 15 + Roman Urdu now present.
- voice-webinar.html: standard header (language selector + theme + install/sign-in now appear), branleash-one.css loaded, dark-mode styles, all strings data-i18n (vw_* keys, 15 languages + Roman Urdu), Roman-Urdu mixing paragraph replaced with translated note, dynamic Delete/Saved follow selected language.
- guide.html + integrations.html: 👑 head panel was hard-coded English — now head_* keys in 15 languages + Roman Urdu.
- oauth-connect.html: page text follows selected language (15 languages, RTL for ur/ar/fa); standalone auth page kept (no install/sign-in injection).
- sw.js cache branleash-ai-v23.

Test: upload flat zip, open voice-webinar.html — header with 🌐 selector appears; switch to French/German — whole page changes; dark toggle works. Check sw.js shows branleash-ai-v23.
