# Branleash AI v24 — quality-check fixes

- White-on-white: header/guide/hero controls and dropdown options now carry explicit dark text on light surfaces (light + dark theme); subscription Billing select text is visible.
- Pricing: plan cards show Base $72 / Advance $149 / Pro $199 per month; #pricing anchor scrolls clear of the sticky header (Trust/Terms sections too).
- Logged-out: ai.html sidebar + burger hidden for guests; sidebar appears only after sign-in is confirmed.
- Translate/Hub overlap: no floating Translate/Hub buttons in Branleash AI (language selector is in the header) — checked, nothing to overlap.
- Reviews/video: no empty reviews or fake video section exists in Branleash AI — checked, none added.
- Urdu mixing: guide examples, profile menu, bill/approval/flow messages and follow-up chips are English unless Roman Urdu is the selected language.
- Internal notes: stale internal .md files removed from the package; MCP status corrected to live read/draft/approval; built-in AI label no longer names the provider; draft/owner-pending policy wording removed from customer pages (English; other-language policy strings still carry the old meaning — refresh dictionaries next).
- Cross copy-paste: Branleash AI correctly names all five softwares; no single-software copy found.
- sw.js cache branleash-ai-v24.

Test: upload flat zip; open subscription.html — three prices on cards; open ai.html signed out — no sidebar, sign in — sidebar appears; guide.html header readable in light + dark; check sw.js shows branleash-ai-v24.
