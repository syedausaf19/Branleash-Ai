# Branleash One — One Window Mechanism (14 Dec 2026)

Owner order samjha gaya hai, dobara poochne ki zaroorat nahi:
**Admin panel end me hoga** (alag Owner Panel, public softwares me nahi).
Pehle Branleash AI interface + one-download/one-subscription mechanism,
phir saray softwares live, phir 3 months khud company channels par use
kar ke credibility, phir launch par customer trust.

## Mechanism — customer ke liye aik window

1. **One click, one download:** customer sirf **Branleash** install karta
   hai (desktop/mobile PWA). Paanch alag downloads nahi.
2. **One login:** same email/Google + same business — SCMS, SCCMS, GADMS,
   BMS, CMS sab me wahi account. Security ki wajah se har software pehli
   dafa sign-in maang sakta hai; token kabhi link me nahi jata.
3. **Login ke baad choose:** home screen par paanchon software cards +
   **Branleash AI** card. Jis par click kare, wahi khul jata hai.
4. **Free services:** har software ki free services/trial bina subscription
   ke milti hain. Paid features par 🔒 lock + Subscribe.
5. **One subscription pack:** Base/Advance/Pro pack ki aik subscription
   paanchon softwares khol deti hai (pack trial paanchon per-software rows
   banata hai, taake maujooda lock system seedha kaam kare). Sirf aik
   software ki subscription sirf wahi kholegi, baaki 4 locked rahenge.
   Pack price owner set karega — code me hard-code nahi, payment se pehle
   full price + calculation dikhega.
6. **Branleash AI window:** ChatGPT/Muse jaisi chat screen — sidebar me
   softwares + recent chats, beech me chat, neeche composer, voice
   command bhi. Customer English/Roman Urdu me command deta hai
   ("Eid post banao aur Friday publish karo"), AI plan card banata hai:
   kaun sa software, kya steps, cost calculation kahan confirm hoga.
   **Approve** dabane par command us software ke Hub me waiting chala
   jata hai; final approval wahan hoti hai. Sending/spending approval ke
   baghair kabhi nahi. General sawalon ka jawab Branleash AI (Groq,
   ai-draft) deta hai; command routing local hai, fee nahi.

## Files

- `finalize-branleash-ai-v2.zip` — 19 flat files, repo **`Branleash-Ai`**
  (index, login, home chooser, ai chat, subscription pack, guide,
  manifest/sw/icons — one download PWA).
- `branleash-ai-v2.sql` — pack subscriptions + AI commands tables, RLS
  own-business, anon revoked. Customer sirf **trial** row bana sakta hai;
  paid `active` sirf payment webhook (service_role) karega.

## Upload order (final)

1. Pehle maujooda final locked set: `branleash-link-subscription-v1.sql`
   Run, phir SCMS v127 / SCCMS v33 (do hisso me) / GADMS v12 / BMS v9 /
   CMS v9 upload (ye paanchon live verify ho chuke hain) + BMS/CMS Vercel deploy. Purane v125/v126 waghera SKIP.
2. Supabase SQL Editor me `branleash-ai-v2.sql` Run (aik dafa).
3. GitHub repo `Branleash-Ai` → zip files flat upload → Commit.
4. Vercel team `locmedic` → Import `branleash` → project naam chota
   `branleash` → Deploy.
5. Supabase → Authentication → URL Configuration → Redirect URLs me
   `https://branleash-ai.vercel.app/**` add (agar Vercel address alag aaye
   to wahi address). Site URL waisa hi rehne dein.
6. Site khol kar **Download/Install** karein, login kar ke chooser +
   Branleash AI test karein. "done" kahein — backend sw.js verify hoga
   (`branleash-ai-v2`).

## 3 months credibility program (launch se pehle)

Saray softwares live honay ke baad **3 months sirf company khud** in
paanchon ko apne company channels operate karne ke liye use karegi —
customer ko bechne se pehle working proof:

- **Month 1 — Operate:** HiFive Matrix ke apne channels (Facebook Page,
  Instagram, TikTok, YouTube, LinkedIn) SCMS se; content SCCMS se;
  leads CMS me; hisaab BMS me; aik demo game/app GADMS se.
- **Month 2 — Prove:** har hafta proof log — kitni posts, kitne replies/
  leads, kitna time bacha, kya masla aaya aur kasay fix hua. Screenshots
  + numbers, koi fake claim nahi.
- **Month 3 — Trust pack:** case study page ("Hum khud 3 months se yehi
  use kar rahe hain"), real results, reviews, phir commercial launch.
- Rule: jo cheez connection-phase me hai (payment, Meta customer
  sending, store publishing) wo proof me bhi "coming soon" hi likhi
  jayegi — credibility jhoot se nahi, asal kaam se banegi.

## Admin panel — end me

Admin/Owner Panel sab se end me final hoga: alag owner-only backend,
sirf owner login, paanchon softwares + pack prices + AI commands wahan
se command honge. Public softwares/Branleash One me admin panel nahi hai.

## v2 — Branleash AI full PHD (14 Dec 2026)
- `branleash-knowledge.js`: paanchon softwares ke tamam 190 pages
  (SCMS 31, SCCMS 37, GADMS 43, BMS 41, CMS 38) + 43 command features,
  English + Roman Urdu + Urdu-script + Arabic/Hindi command words.
- Multi-software chain plan: aik command kai softwares me step-by-step
  (maslan SCCMS post → SCMS publish → CMS leads), har step ka approval
  gate (send/spend/publish = calculation + final approval).
- Voice command 15 languages me + voice reply (browser speech).
- `knowledge.html`: har feature searchable, click = wo software khulta hai.
- Asal live addresses: BMS bms-one-delta.vercel.app,
  CMS cms-sigma-indol.vercel.app (purane locmedic wale theek kiye).

## v3 — full AI machine chat interface (14 Dec 2026)
Customer ko lagna chahiye ke ye aik full AI machine hai, bakiyon ki
tarha: Muse/ChatGPT jaisa chat — left sidebar (new chat, search,
softwares, recent chats history, profile), model selector (Auto /
Business Operator / Deep Think / Creator / Fast + supporting AI
engines), ＋ tools menu (attach, video, post, campaign, game, invoice,
leads, deep research, script), Think/Create pills, streaming jawab,
thinking indicator, message actions (copy/sunao/retry/feedback/edit),
right AI panel (connected softwares, capabilities, aaj ke kaam, trust),
dark/light, export, voice command + voice reply, 15 languages.
Live web search Coming Soon labelled hai. SQL naya nahi (v2 wala hi).
Verify: sw.js `branleash-ai-v3`.

## v4 — Branleash AI complementary service (14 Dec 2026)
Owner correction: Branleash AI sab softwares ke liye complementary service hai. Pack subscription, single-software subscription, trial aur free services — har surat me Branleash AI saath milta hai, is ki alag subscription nahi hai. AI sirf un softwares/features par kaam karega jo customer ke liye open hain; unsubscribed softwares ke paid features locked rahenge. Supporting-AI/message usage jahan lage, wahan prepaid wallet + full calculation + approval pehle hoga. Copy subscription/home/guide/index/AI knowledge me update kar di gayi hai. Verify: sw.js `branleash-ai-v6`. SQL naya nahi.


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
SQL naya nahi. Verify sw.js `branleash-ai-v9`.
