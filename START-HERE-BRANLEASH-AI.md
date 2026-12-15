# Branleash AI v13 — Start Here (15 Dec 2026)

## v13 — Integrations yahin, SCMS page nahi khulta (15 Dec 2026)
- **Integrations click = sirf Branleash AI ka apna integrations page.**
  Connect buttons ab SCMS page NAHI kholtay — sab kuch isi page par:
  - AI engines (ChatGPT, Gemini, Claude, Perplexity, Mistral, Z.ai,
    DeepSeek, Grok): yahin modal me apni key paste, Test + Save +
    Disconnect; key server par encrypted, browser me kabhi save nahi,
    save ke baad box khaali. Status load par sach: Connected badge ya
    Connect button.
  - Channels (YouTube, TikTok, LinkedIn, Pinterest, Email/Gmail):
    platform ka apna sign-in popup khulta hai, page yahin rehta hai;
    review pending ho to saaf likha aata hai, fake Connected nahi.
  - Meta (WhatsApp, Facebook, Instagram): Embedded Signup / Page login
    yahin se; live customer sending Meta verification ke baad — sach
    likha hai. Config na ho to owner-setup pending saaf message.
  - Folder & cloud: yahin folder choose (browser support ho to), folder
    naam dikhta hai; cloud backup optional, customer ka kharcha,
    calculation + approval pehle.
  - GoHighLevel optional: yahin info + request; patient data kabhi GHL
    me nahi; status sach (Coming Soon / requested), fake connect nahi.
  - **MCP API key bhi yahin banti hai** — Generate / Copy (aik dafa
    dikhti hai) / Revoke sab Branleash AI Integrations page par, same
    server table (sirf hash save hota hai). SCMS bhejna band. MCP
    connection abhi deploy pending hai — saaf likha hai.
  - Sign in na ho to Connect par sign-in prompt, wapas isi page par.
- **Work pipeline + Reports (ai.html):** sidebar + topbar "Reports" se
  khulta hai. Plan approve honay par work record banta hai:
  1 Create (draft/plan tayyar, SCCMS tools sirf subscribed ho to),
  2 Publish (SCMS handoff, approval + calculation gate, live channel
  na ho to Coming Soon sach — jhoota Published kabhi nahi),
  3 Report (kya bana, kahan lagna hai, result, cost — actual cost jab
  sach me maloom ho tabhi). Locked software sirf batayega, operate/
  handoff band + Subscribe.
- **Duplicate buttons khatam:** ai.html topbar me Install/Sign In ka
  sirf aik set.
- **Performance:** static files cache se foran + background fresh,
  HTML hamesha fresh (offline cache fallback), supabase/cdn preconnect,
  Facebook SDK sirf Meta Connect click par, jin pages ko knowledge
  file nahi chahiye wahan load nahi hoti.
- Halki text ka contrast behtar, theme har page, English UI me mixing
  nahi. SQL naya nahi.
- Upload: GitHub repo `Branleash-Ai` → saari files flat → Commit.
  Verify: sw.js me `branleash-ai-v14`, phir Integrations khol kar har
  Connect yahin test karo (SCMS page nahi khulna chahiye), API key
  Generate yahin, ai.html me Reports + aik command approve karke work
  record dekho, "done" bolo.

## Pehle ki history (v12)

## v12 — one-window Integrations (15 Dec 2026)
- Naya page `integrations.html`: customer Branleash AI khole, **🔌 Integrations**
  saaf dikhta hai — har page ke top nav me, ai.html sidebar + drawer + profile
  menu me, aur home/index par card + button.
- Copy saaf: "Integrate once here — works automatically in SCMS, SCCMS,
  GADMS, BMS, CMS (one account, one business)." Locked paid locked rahega,
  Branleash AI complementary (alag subscription nahi), tokens server par
  encrypted (browser me kabhi nahi), disconnect kabhi bhi, bhejne/kharch
  par approval pehle.
- AI engines: Branleash AI/Groq **Live** (built-in); ChatGPT, Gemini, Claude,
  Perplexity, Mistral, Z.ai, DeepSeek, Grok = **Connect** (SCMS Integrations
  deep link, same account/business); Copilot = Coming Soon.
- Channels: WhatsApp, Facebook, Instagram, YouTube, Email/Gmail, TikTok,
  LinkedIn, Pinterest = Connect (SCMS Integrations); Telegram, SMS, X,
  Threads, Snapchat, Discord, LINE = Coming Soon. **Fake Connected kahin
  nahi** — v10 code me connection-status read ka safe pattern nahi tha, is
  liye Connect via SCMS likha hai; page sirf sign-in/business status sach
  check karke dikhata hai.
- MCP/API card: URL + Copy button + guide steps; **deploy pending** saaf
  likha hai (server code ready, deploy ke baad connect hoga). Key customer
  khud SCMS Integrations me banayega, chat me kabhi nahi. Tools read/draft/
  approval only — sending/spending tool nahi.
- Folder/cloud backup card + GHL optional card (patient data kabhi GHL me
  nahi). Single-software buyer ke liye note: usi software ke andar connect
  bhi wahi aik connection hai, duplicate nahi.
- Search filter, dark/light, language selector (en/roman/ur/ar/hi headings,
  baaki English fallback), mobile layout. SQL naya nahi.
- Upload: GitHub repo `Branleash-Ai` → saari files flat → Commit.
  Verify: sw.js me `branleash-ai-v14`, phir site par Integrations khol kar
  Connect buttons + Copy URL test karo, "done" bolo.

## v8 — account yahin banta hai (customer complaint fix)
- Sign-in page par ab sab se pehle **Continue with Google** hai — customer
  apni Gmail se yahin login karega, naya ho to account khud ban jayega.
- Email se **Create Account bhi yahin** hai (naam, business, password +
  strength bar, verification email), aur **Forgot password / reset bhi
  yahin** — SCMS jaane ka koi message nahi raha.
- Branleash AI complementary hai har software ke saath (pack / single /
  trial / free) — alag AI subscription nahi, locked paid locked rahega.
  Ye copy login page par saaf likhi hai.
- English mode me Roman Urdu leak band (install message, errors, guide,
  knowledge, subscription); Roman sirf Roman Urdu select karne par.
  Baaki 10 languages me interface English fallback hai aur select karne
  par ye sach bata diya jata hai; AI jawab/voice selected language me.
- "Connected — 5 softwares" fake label hata: ab "Signed in · 5 softwares
  linked" / "Your softwares" — jo sach hai wahi.
- SQL naya nahi. `branleash-ai-v6.sql` (trial guard) agar abhi tak run
  nahi hua to Supabase SQL Editor me aik dafa Run kar do.
- **Zaroori check (owner):** Supabase → Authentication → URL Configuration
  → Redirect URLs me `https://branleash-ai.vercel.app/**` lazmi ho, warna
  Google login / email verification / password reset wapas nahi aayega.
  Ye check abhi confirm nahi — upload ke baad Google se login test karo.
- Upload: GitHub repo `Branleash-Ai` → saari files flat → Commit.
  Vercel project `branleash-ai` khud deploy karega. Verify: sw.js me
  `branleash-ai-v14`.

One download, one login, one pack subscription — paanchon softwares
(SCMS, SCCMS, GADMS, BMS, CMS) + Branleash AI, jo har software ke har
feature ki full PHD rakhta hai aur kisi bhi language me voice/message
command par kaam karwata hai.

**Branleash AI har software ke saath complementary service hai** — pack ho, sirf aik software ki subscription ho, trial ho ya free services: alag AI subscription nahi hai. AI unhi softwares par kaam karega jo customer ke liye open hain; locked paid features locked rahenge.

## v6 — complementary Branleash AI (v3 interface ke oopar)
- Subscription / home / guide / index par saaf likha hai: Branleash AI har software ke saath complementary, alag AI subscription nahi.
- v3 upload karne ki zaroorat nahi — seedha ye v6 upload karo. SQL naya nahi.

## v3 — full AI machine chat interface (Muse / ChatGPT style)
- Left sidebar: New chat, chat search, softwares, recent chats
  (history save hoti hai, delete bhi), profile.
- Model selector: Branleash AI (Auto), Business Operator, Deep Think,
  Creator, Fast + supporting AI engines ki maloomat.
- Composer: ＋ tools menu (attach photo/file, video, post, campaign,
  game, invoice, leads, deep research, script), Think / Create pills,
  software selector, 15 languages, voice command, voice reply, send/stop.
- Messages: streaming jawab, thinking dots, copy / sunao / retry /
  👍👎 / edit, plan cards with Approve.
- Right AI panel: connected softwares, AI capabilities, aaj ke kaam, trust.
- Dark/light theme, chat export, Ctrl+K search, Ctrl+Shift+O new chat,
  mobile par sidebar drawer.
- Live web search abhi Coming Soon likha hai — fake live nahi.

## Upload order
1. SQL naya nahi hai — `branleash-ai-v2.sql` pehle run ho chuka ho to
   dobara zaroorat nahi (na ho to Supabase SQL Editor me aik dafa Run).
2. GitHub repo `Branleash-Ai` → is zip ki saari files flat upload → Commit.
3. Vercel team `locmedic` → project `branleash-ai` deploy (pehle se ho to
   upload par khud deploy ho jayega).
4. Supabase → Authentication → URL Configuration → Redirect URLs me
   Vercel address `/**` add karo (maslan `https://branleash-ai.vercel.app/**`).
5. Site khol kar Install karo, login karke Branleash AI test karo:
   "Eid post banao aur Friday publish karo, leads follow up karo".
   "done" bolo — backend sw.js verify hoga (`branleash-ai-v14`).

## Rule
AI naukar hai, malik nahi: sending / publishing / spending hamesha
full calculation + customer approval ke baad. Jo connected nahi,
wo Coming Soon — fake live kabhi nahi. Admin panel end me, alag
Owner Panel me; is package me admin nahi hai.

## v6 change (14 Dec 2026)
Har page ke oopar right side saaf teen cheezein: 🌐 Language selector (15 languages, bakiyon softwares jaisa), ⬇ Download / Install button, 🔐 Sign In button. Language choice yaad rehti hai, Urdu/Arabic par RTL. SQL naya nahi — branleash-ai-v2.sql pehle run ho chuka ho to dobara nahi.


## v8 chat speed fix (14 Dec 2026)
Chat stuck/slow root cause: prompt ~6000 chars, ai-draft slices 2000, customer question cut off; integrated ChatGPT/Gemini keys were saved but chat never called them. v8: prompt <=1850 chars with question kept, customer's integrated AI tried first (ai-provider-key action "chat", key stays server-side), Branleash AI (Groq) automatic fallback, instant local answers for simple questions, send-while-busy no longer drops the message, stop cancels thinking, faster reply reveal. No new SQL. If server "chat" action is not deployed yet, chat still works fast via Branleash AI and retries integrated AI after a day.

## v9 — full chat redesign (ChatGPT/Claude study, 14 Dec 2026)
Masla: permanent right panel + sidebar + topbar sab aik saath = clutter,
duplicate buttons (Export/Theme/Panel/Install/SignIn/language), AI bubble
box, 8 bare cards. Study: ChatGPT (sidebar+768px column+pill composer),
Claude (plain AI text, greeting, artifacts drawer), Gemini (chips),
Perplexity (follow-ups), Copilot (drawer). v9: collapsible sidebar
(chats Today/Yesterday/Pinned, pin/rename/delete-confirm, profile menu
bottom), minimal topbar (model, language, Install, Sign In), AI jawab
plain text, user bubble right, hover actions, follow-up chips, software
drawer (permanent panel khatam), composer drag-drop/paste-image/target
chip, markdown headings/tables/code-copy/safe links, thinking elapsed,
scroll-to-bottom, toast, offline banner, draft autosave, dark auto.
Chat engine v8 wala hi (integrated AI first, Groq fallback, instant local).
SQL naya nahi. Verify sw.js `branleash-ai-v14`.

## v15 (15 Dec 2026)
Work & Reports now shows server approvals (ai_approvals) — MCP drafts from your connected AI appear as approval cards with calculation, Approve/Reject. Approving does not send; final sending in SCMS with live channel + full calculation + final send approval. SQL only if approvals do not load: branleash-ai-v15-approvals.sql
