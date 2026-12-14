/* Branleash One — one download, one account, one pack subscription.
   Five softwares + Branleash AI in one window. Business, On Your Command.
   Sending / spending always needs the customer's approval first.
   No password or token is ever put in a link. */
(function () {
"use strict";
var SB_URL = "https://knobvpnvbvdgogkmldby.supabase.co";
var SB_KEY = "sb_publishable_X6wRW5Z4zvMg-bndKplOcA_s9CcRtIa";
var APPS = {
  SCMS:  { icon:"📣", name:"SCMS",  full:"Social & Marketing", url:"https://marketing-outreach-lac.vercel.app",
           free:["14-day trial","Campaign calculation","Planner preview","Guide & AI drafting"],
           links:{dashboard:"/dashboard.html",campaigns:"/campaigns.html",planner:"/planner.html",composer:"/composer.html",inbox:"/inbox.html",channels:"/channels.html"} },
  SCCMS: { icon:"🎬", name:"SCCMS", full:"Content Creation", url:"https://sccms-one.vercel.app",
           free:["Free templates","Design studio","Video editor (browser)","Export PNG / MP4"],
           links:{dashboard:"/dashboard.html",templates:"/templates.html",editor:"/editor.html",ai:"/ai-tools.html",export:"/export.html"} },
  GADMS: { icon:"🎮", name:"GADMS", full:"Game App Development & Management", url:"https://gadms.vercel.app",
           free:["Playable templates","Character designer","Graphics studio","Export game / app file"],
           links:{dashboard:"/dashboard.html",play:"/play.html",builder:"/builder.html",characters:"/characters.html",graphics:"/graphics.html",publishing:"/publishing.html",apps:"/apps.html"} },
  BMS:   { icon:"🏢", name:"BMS",   full:"Business Management", url:"https://bms-one-delta.vercel.app",
           free:["Module preview","Dashboard","Reports preview","Guide"],
           links:{dashboard:"/dashboard.html",modules:"/modules.html",accounting:"/accounting.html",inventory:"/inventory.html",pos:"/pos.html",hrms:"/hrms.html",booking:"/booking.html"} },
  CMS:   { icon:"🤝", name:"CMS",   full:"Customer Management", url:"https://cms-sigma-indol.vercel.app",
           free:["Customer list preview","Pipeline preview","Forms preview","Guide"],
           links:{dashboard:"/dashboard.html",customers:"/customers.html",deals:"/deals.html",segments:"/segments.html",automation:"/automation.html",tickets:"/tickets.html"} }
};
function appUrl(k, page) {
  var base = APPS[k].url;
  try { var o = localStorage.getItem("branleash_url_" + k);
    if (o && /^https:\/\/[a-z0-9.-]+\.vercel\.app$/i.test(o)) base = o; } catch (e) {}
  if(page && /\.html$/.test(page)) return base.replace(/\/$/,"")+"/"+page;
  return base.replace(/\/$/, "") + (page && APPS[k].links[page] ? APPS[k].links[page] : "/dashboard.html");
}
var sbPromise = null;
function client() {
  if (!sbPromise) sbPromise = new Promise(function (res, rej) {
    if (window.supabase) return res(window.supabase.createClient(SB_URL, SB_KEY));
    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    s.onload = function () { res(window.supabase.createClient(SB_URL, SB_KEY)); };
    s.onerror = rej; document.head.appendChild(s);
    setTimeout(function(){ rej(new Error("Connection slow hai — dobara try karein")); }, 12000);
  });
  return sbPromise;
}
async function session() { var sb = await client(); var r = await sb.auth.getSession(); return r.data.session || null; }
async function businessId() {
  var sb = await client(); var u = await sb.auth.getUser();
  if (!u.data || !u.data.user) return null;
  var r = await sb.from("businesses").select("id").eq("owner_id", u.data.user.id).limit(1);
  if (r.data && r.data[0]) return r.data[0].id;
  var m = await sb.from("business_members").select("business_id").eq("auth_user_id", u.data.user.id).limit(1);
  return (m.data && m.data[0]) ? m.data[0].business_id : null;
}
/* Access: one pack subscription opens all five. A single-software
   subscription opens only that software. Free services stay open.
   Branleash AI is complementary with every software (no separate AI sub).
   Paid activation is server-side only (payment webhook) — the browser
   can read access, never grant it. */
async function access() {
  var out = { pack:false, packPlan:null, apps:{}, signedIn:false, tablesReady:true };
  Object.keys(APPS).forEach(function (k) { out.apps[k] = false; });
  try {
    var s = await session(); if (!s) return out;
    out.signedIn = true;
    if (s.user && s.user.email === "syedausaf1991@gmail.com") {
      out.pack = true; out.packPlan = "owner";
      Object.keys(APPS).forEach(function (k) { out.apps[k] = true; }); return out;
    }
    var bid = await businessId(); if (!bid) return out;
    var sb = await client(); var now = new Date().toISOString();
    var p = await sb.from("branleash_pack_subscriptions").select("plan,status,expires_at")
      .eq("business_id", bid).in("status", ["trial","active"]).order("created_at",{ascending:false}).limit(1);
    if (p.error) out.tablesReady = false;
    if (p.data && p.data[0] && (!p.data[0].expires_at || p.data[0].expires_at > now)) {
      out.pack = true; out.packPlan = p.data[0].plan;
      Object.keys(APPS).forEach(function (k) { out.apps[k] = true; });
    }
    var q = await sb.from("software_subscriptions").select("app,status,expires_at")
      .eq("business_id", bid).in("status", ["trial","active"]);
    (q.data || []).forEach(function (r) {
      if (!r.expires_at || r.expires_at > now) out.apps[r.app] = true;
    });
  } catch (e) { out.tablesReady = false; }
  return out;
}
/* Branleash AI brain: full knowledge of all five softwares
   (branleash-knowledge.js — every page + curated intents).
   Understands English, Roman Urdu, Urdu script, Arabic, Hindi and
   mixed commands; builds a multi-software chain plan, e.g.
   "Eid post banao aur Friday publish karo, leads CMS me lao"
   -> SCCMS create -> SCMS publish -> CMS leads.
   Never executes sending/spending itself. */
var LANGS = [
 {code:"en",label:"English",voice:"en-US"},{code:"ur",label:"اردو (Urdu)",voice:"ur-PK"},
 {code:"roman-ur",label:"Roman Urdu",voice:"ur-PK"},{code:"ar",label:"العربية (Arabic)",voice:"ar-SA"},
 {code:"hi",label:"हिन्दी (Hindi)",voice:"hi-IN"},{code:"bn",label:"বাংলা (Bengali)",voice:"bn-BD"},
 {code:"tr",label:"Türkçe",voice:"tr-TR"},{code:"fa",label:"فارسی (Persian)",voice:"fa-IR"},
 {code:"ps",label:"پښتو (Pashto)",voice:"ps-AF"},{code:"pa",label:"ਪੰਜਾਬੀ (Punjabi)",voice:"pa-IN"},
 {code:"es",label:"Español",voice:"es-ES"},{code:"fr",label:"Français",voice:"fr-FR"},
 {code:"de",label:"Deutsch",voice:"de-DE"},{code:"id",label:"Bahasa Indonesia",voice:"id-ID"},
 {code:"ms",label:"Bahasa Melayu",voice:"ms-MY"}];
function detectLang(text){
  var t=String(text||"");
  if(/[\u0600-\u06FF]/.test(t)){
    if(/[ٹڈڑےھں]/.test(t)) return "ur";
    if(/[پچگژ]/.test(t)) return "fa";
    return "ar";
  }
  if(/[\u0900-\u097F]/.test(t)) return "hi";
  if(/[\u0980-\u09FF]/.test(t)) return "bn";
  var low=" "+t.toLowerCase()+" ";
  var roman=[" banao "," karo "," bhejo "," chahiye "," mujhe "," mera "," meri "," kasay "," kaisay "," kyun "," nahi "," aur "," ke liye "," wala "," dikhao "," batao "," lagao "," kholo "," check karo "];
  var hits=roman.filter(function(w){return low.indexOf(w)>-1}).length;
  return hits>=1 ? "roman-ur" : "en";
}
function norm(t){return " "+String(t||"").toLowerCase().replace(/[^\p{L}\p{N} ]/gu," ").replace(/\s+/g," ")+" ";}
var KB_EN={"SCCMS/templates.html": ["Create design / post / template", ["Open SCCMS Templates, choose a relevant template", "Change text, photo and colours to your brand", "Check the preview", "Export and send to SCMS to publish (approval first)"]], "SCCMS/editor.html": ["Edit video", ["Drop video/photo/music into SCCMS Pro Editor", "Set trim, split, titles, transitions, colour and audio on the timeline", "Choose aspect ratio (Reel/YouTube/square)", "Export MP4, then publish via SCMS (approval first)"]], "SCCMS/ai-tools.html": ["Create AI image / video / avatar", ["Choose type in SCCMS AI Tools (image/video/avatar)", "Write a prompt or speak it", "See the full credits calculation, approve it", "Export the result and send to SCMS/GADMS"]], "SCCMS/voiceover.html": ["Create voiceover / subtitles", ["Write the script or upload the video", "Choose language and voice (Urdu RTL supported)", "Approve the credits calculation", "Export voice/subtitles"]], "SCCMS/channels.html": ["Design studio / brand kit / bulk create", ["Choose size/type in Design Studio", "Set brand colours/logo once, auto in every design", "Bulk Create: 300 designs at once from CSV", "Export PNG/WebP/JPG/SVG/PDF/PPTX/ZIP"]], "SCCMS/export.html": ["Export content / save to folder", ["Choose format on the Export page", "Save to your device/folder", "Send a publish handoff to SCMS if you want"]], "SCMS/campaigns.html": ["WhatsApp / Email / SMS campaign", ["Choose opt-in contacts only (verified numbers)", "Draft the message with Branleash AI, check preview", "FULL calculation: people \u00d7 rate, wallet balance, balance after", "Only after you approve will it send/queue \u2014 within warm-up limits"]], "SCMS/planner.html": ["Schedule social post / planner", ["Choose channel + date/time in Planner", "Attach SCCMS content, write caption with AI", "Check the preview", "Approve \u2014 it publishes on time (on connected channels)"]], "SCMS/inbox.html": ["Inbox / customer replies", ["See new messages in Inbox", "AI drafts a reply, you check it", "Approve and send (24-hour window rules)"]], "SCMS/contacts.html": ["Import / clean / verify contacts", ["Upload/import contacts", "Duplicates and invalid numbers auto-clean", "Verify who is on WhatsApp", "Only opt-in contacts go into campaigns"]], "SCMS/channels.html": ["Connect a channel", ["Choose the channel on Channels page", "One-click: platform sign-in \u2192 Allow \u2192 done", "Anything not connected says Coming Soon, never fake-live"]], "SCMS/composer.html": ["Write message / caption with AI", ["Tell Composer what to write, in any language", "AI fixes draft + spelling + alignment", "Copy it or put it in campaign/planner"]], "SCMS/reports.html": ["View marketing report / ROI", ["Choose campaign/channel in Reports", "See sent, replies, leads and cost", "Export CSV or set email report"]], "SCMS/integrations.html": ["GHL / cloud backup integration", ["See Cloud Backup / GHL panels on Integrations page", "Cloud backup is your choice, you pay storage, price + approval first", "GHL is optional; patient records never go to GHL"]], "GADMS/play.html": ["Make a game (from template)", ["Choose game type in Play Templates", "Set name, colours and levels your way", "Play the preview", "Export and download the playable game file"]], "GADMS/apps.html": ["Make a mobile app", ["Choose app type in App Builder", "Set screens, name and icon", "Check the preview", "Export app file; store publishing after approval + store account"]], "GADMS/characters.html": ["Design a character", ["Choose player/fighter in Character Designer", "Set skin, hair, kit, number, height and skills", "Animate poses (run/kick/punch/celebrate)", "Export player card PNG, use in game"]], "GADMS/graphics.html": ["Make game graphics / scene", ["Choose scene in Graphics Studio", "Apply effects and presets", "Export PNG", "SCCMS can also make trailer/poster"]], "GADMS/publishing.html": ["Publish on store / store kit", ["Store Kit: prepare description, privacy policy, screenshots", "See cost: Play $25 once, Apple $99/year (approx, check official)", "See break-even calculation", "Approve \u2014 publishing after store account"]], "GADMS/monetisation.html": ["Earn from game / monetisation", ["Choose model on Monetisation page (ads/IAP/premium)", "See expected cost and break-even", "Approve \u2014 ads/IAP go live after store connection"]], "GADMS/collab.html": ["Build game/app with team", ["Invite with roles in Team Collaboration", "Divide work on the task board", "Track progress with versions and comments"]], "BMS/campaigns.html": ["Create invoice / bill", ["Choose customer + items in Sales & Invoices", "Check tax/discount, total is auto", "Create invoice, send WhatsApp/print (approval first)", "Receivable updates in CMS/BMS report"]], "BMS/inventory.html": ["Check stock / inventory", ["Search item in Inventory", "See stock level and low-stock alerts", "Stock auto-updates from purchase/sale entries"]], "BMS/pos.html": ["POS counter sale", ["Scan/select items in POS", "Choose payment method", "Print/WhatsApp the receipt", "Stock and accounts auto-update"]], "BMS/hrms.html": ["Staff / attendance / leave", ["See staff list in HRMS", "Approve attendance/leave", "Data will be ready for payroll"]], "BMS/payroll.html": ["Run salary / payroll", ["Choose month in Payroll", "Salary auto-calculates from attendance", "Check full calculation and approve", "Create payslips"]], "BMS/accounting.html": ["Accounts / accounting / expense", ["Enter income/expense in Accounting", "See ledger, trial balance, tax summary", "FBR e-invoicing is connection-phase (Coming Soon)"]], "BMS/booking.html": ["Appointment / booking", ["Choose service + time in Booking", "Send confirmation draft to customer (approval first)", "Booking saves in calendar"]], "BMS/reports.html": ["View business report", ["Choose period in Reports", "See sales, profit, stock and staff summary", "Export CSV"]], "BMS/branches.html": ["Manage branches", ["Add/select branch in Multi-branch", "Each branch stock/sales separate, report in one place"]], "BMS/support-desk.html": ["Support tickets (business)", ["Open ticket in Support Desk", "AI drafts reply, you approve", "Track status"]], "CMS/customers.html": ["Customer add / search / 360", ["Add/search in Customers", "Customer 360: deals, notes, timeline in one place", "Duplicate phone auto-blocks"]], "CMS/deals.html": ["Pipeline / deals / forecast", ["Drag deal stage in Pipeline", "Weighted forecast auto from probability", "Set expected close date"]], "CMS/tasks.html": ["Follow-up / reminders", ["See overdue/today/this-week in Tasks", "Snooze or mark done", "Customer timeline updates"]], "CMS/segments.html": ["Create segment / campaign audience", ["Choose segment rules (city, interest, opt-in)", "See count and calculation", "Approve and send to SCMS campaign"]], "CMS/forms.html": ["Create lead form", ["Choose fields in Forms builder", "Check preview", "Leads from the form auto-arrive in CMS"]], "CMS/automation.html": ["Set automation rule", ["Choose trigger + action in Automation", "Draft first, no sending without approval", "Rule on/off stays in your control"]], "CMS/tickets.html": ["Customer ticket / support", ["See issue in Tickets, check SLA time", "Approve AI draft reply and send"]], "CMS/sources.html": ["Import contacts (CMS)", ["Import wizard: paste/upload file", "Preview first: how many new, duplicate, invalid", "Import only after you confirm, opt-in default No"]], "SCMS/subscription.html": ["Subscription / pack / price", ["One pack subscription opens all five softwares", "One software subscription opens only that one, other 4 locked", "Price is owner-set, full calculation before payment"]], "SCMS/team.html": ["Add team members", ["Invite by email on Team page", "Set role/permissions", "Unlimited team users in every package"]], "SCMS/guide.html": ["Guide / learn / help", ["Everything is step-by-step in the Guide", "Or ask me, I will explain here"]]};
var ORDER={SCCMS:1,GADMS:2,SCMS:3,CMS:4,BMS:5};
function plan(text, forcedApp){
  var kb=window.BranleashKB; if(!kb) return null;
  var t=norm(text), scored=[];
  var df={}; kb.intents.forEach(function(it){ var seenW={};
    it[4].split(" ").forEach(function(w){w=w.toLowerCase(); if(w&&!seenW[w]){seenW[w]=1;df[w]=(df[w]||0)+1}}); });
  var PHRASES=[[" ai video ","SCCMS","ai-tools.html",14],[" ai image ","SCCMS","ai-tools.html",14],
   [" ai photo ","SCCMS","ai-tools.html",14],[" follow up ","CMS","tasks.html",8],
   [" hot leads ","CMS","customers.html",10],[" lead score ","CMS","customers.html",10],
   [" brand kit ","SCCMS","channels.html",8],[" bulk create ","SCCMS","channels.html",8],
   [" business card ","SCCMS","channels.html",8],[" voice over ","SCCMS","voiceover.html",8],
   [" point of sale ","BMS","pos.html",8],[" play store ","GADMS","publishing.html",10],
   [" app store ","GADMS","publishing.html",10],[" cloud backup ","SCMS","integrations.html",10]];
  var STOP={"banao":1,"banana":1,"karo":1,"karna":1,"bhi":1,"hai":1,"how":1,"to":1,"in":1,"ko":1,"ka":1,"ki":1,"ke":1,"par":1,"aur":1,"app":1,"بناؤ":1,"کرو":1,"بھی":1,"ہے":1,"کے":1,"لیے":1,"اور":1,"میری":1};
  kb.intents.forEach(function(it){
    var score=0, seenW={};
    it[4].split(" ").forEach(function(w){ w=w.toLowerCase();
      if(w && !seenW[w] && !STOP[w] && t.indexOf(" "+w+" ")>-1){
        seenW[w]=1; score+=Math.min(w.length,10)/(df[w]||1); } });
    PHRASES.forEach(function(ph){ if(ph[1]===it[0]&&ph[2]===it[1]&&t.indexOf(ph[0])>-1) score+=ph[3]; });
    if(score>0){var en=KB_EN[it[0]+"/"+it[1]]||{};
      var lead=/Lead scoring/.test(it[2]);
      scored.push({app:it[0],page:it[1],title:it[2],approval:it[3],steps:it[5],score:score,
        titleEn:lead?"Lead scoring / hot leads":(en[0]||it[2]),
        stepsEn:lead?["Press Recalculate scores","Get Hot/Warm/Cold with reasons","Follow up Hot leads first"]:(en[1]||it[5])});}
  });
  /* page-title knowledge: "open payroll", "templates kholo" etc. */
  Object.keys(kb.pages).forEach(function(app){
    kb.pages[app].forEach(function(pg){
      var title=pg[1].toLowerCase();
      var dupIntent=kb.intents.some(function(it){return it[0]===app&&it[1]===pg[0]});
      if(!dupIntent && title.length>8 && t.indexOf(" "+title+" ")>-1)
        scored.push({app:app,page:pg[0],title:"Open "+pg[1]+" in "+app,approval:"none",
          steps:["Open "+app+" → "+pg[1],"Wahan kaam karo, main guide kar dunga"],score:title.length});
    });
  });
  if(t.indexOf(" play store ")>-1||t.indexOf(" app store ")>-1)
    scored=scored.filter(function(x){return !(x.app==="SCMS"&&x.page==="planner.html")});
  if(forcedApp) scored=scored.filter(function(x){return x.app===forcedApp});
  if(!scored.length) return null;
  scored.sort(function(a,b){return b.score-a.score});
  /* chain: best intent per app, workflow order, max 4 softwares */
  var top=scored[0].score, seen={}, seenPage={}, chain=[];
  scored.forEach(function(x){
    var isTop = x===scored[0];
    if(!isTop && x.score<Math.max(3.6,top*0.25)) return;
    if(seenPage[x.app+x.page]) return;
    if((seen[x.app]||0)>=1 && x.score<top*0.4) return;
    if((seen[x.app]||0)>=2 || chain.length>=5) return;
    seen[x.app]=(seen[x.app]||0)+1; seenPage[x.app+x.page]=1; chain.push(x); });
  if(!chain.length) return null;
  chain.sort(function(a,b){return (ORDER[a.app]||9)-(ORDER[b.app]||9)});
  var needsApproval=chain.some(function(x){return ["send","spend","publish"].indexOf(x.approval)>-1});
  return { app:chain[0].app, page:chain[0].page, title:chain[0].title,
           steps:chain[0].steps, chain:chain, language:detectLang(text),
           needsApproval:needsApproval, prompt:String(text||"") };
}
function route(text){ return plan(text); }
function knowledgeSummary(){
  var kb=window.BranleashKB; if(!kb) return "";
  return Object.keys(kb.apps).map(function(k){
    return k+" ("+APPS[k].full+"): "+kb.apps[k].does+" Pages: "+
      kb.pages[k].map(function(p){return p[1]}).join(", ")+". Honest: "+kb.apps[k].honest;
  }).join("\n");
}
async function saveCommand(planObj, prompt) {
  var sb = await client(); var bid = await businessId();
  if (!bid) throw new Error("Sign in first — same Branleash account for all five softwares.");
  var chain = planObj.chain && planObj.chain.length ? planObj.chain : [planObj];
  var base = { business_id:bid, prompt:prompt, target_app:planObj.app, action:planObj.title,
              status:"waiting_approval",
              calculation:{ note:"Final calculation is shown in the software before any spend.",
                            chain:chain.map(function(c){return {app:c.app,page:c.page,title:c.title,approval:c.approval}}),
                            needs_approval:!!planObj.needsApproval } };
  var ext = Object.assign({}, base, { language:planObj.language||detectLang(prompt),
              plan:{ chain:chain } });
  var r = await sb.from("branleash_ai_commands").insert(ext).select().single();
  if (r.error) { /* v2 SQL not run yet — save with v1 columns */
    r = await sb.from("branleash_ai_commands").insert(base).select().single();
  }
  if (r.error) throw new Error("Kaam save nahi ho saka — sign in check karke dobara try karein.");
  for (var i=0;i<chain.length;i++){
    var c=chain[i];
    var h = await sb.from("branleash_handoffs").insert({
      business_id:bid, from_app:"SCMS", to_app:c.app, kind:"ai_command",
      title:c.title, detail:prompt,
      payload:{ command_id:r.data.id, page:c.page, approval:c.approval, step:i+1, of:chain.length },
      status:"waiting"
    });
    if (h.error) throw new Error(h.error.message);
  }
  return r.data;
}
async function askAI(prompt, lang) {
  var sb = await client(); var s = await session();
  if (!s) return null;
  var language = lang || detectLang(prompt);
  var system = "You are Branleash AI by HiFive Matrix. Slogan: Business, On Your Command. "+
    "You operate five softwares for the customer and know every feature:\n"+knowledgeSummary()+
    "\nRules: reply in the SAME language/script the customer used (detected: "+language+"). "+
    "Give a short clear plan naming the exact software and page. Never claim a message was sent, "+
    "published or money spent — sending/publishing/spending needs customer approval after full calculation. "+
    "Opt-in only, no bulk DM. Anything not connected is Coming Soon, never fake-live. "+
    "One pack subscription opens all five; one software subscription opens only that one, others locked, free services open. Branleash AI is complementary with every software — no separate AI subscription.";
  var cust=String(prompt).slice(0,1500);
  var sysBudget=Math.max(1200,6000-cust.length-40);
  var full=system.slice(0,sysBudget)+"\n\nCustomer: "+cust;
  var r = await Promise.race([
    sb.functions.invoke("ai-draft", { body:{ prompt:full, language:language } }),
    new Promise(function(_,rej){ setTimeout(function(){rej(new Error("timeout"))},25000); }) ]);
  if (r.error) return null;
  return (r.data && (r.data.text || r.data.draft || r.data.answer)) || null;
}
/* Install (one download) */
var deferred = null;
window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; });
async function install() {
  if (deferred) { deferred.prompt(); var c = await deferred.userChoice; deferred = null; return c.outcome; }
  return "manual";
}
if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(function(){});

/* ===== v5: top actions har page par saaf — 🌐 Language (oopar, bakiyon jaisa),
   ⬇ Download / Install, 🔐 Sign In. Pehle language neeche composer me chhupa tha. ===== */
var BL_LABELS={
 "en":{dl:"⬇ Download / Install",si:"🔐 Sign In",so:"✅ Signed in · Sign Out",inst:"✅ Installed",
  manual:"Install ke liye: Chrome address bar ke right side install icon dabao, ya browser menu (⋮) → Install App / Add to Home Screen. Aik install = paanchon softwares + Branleash AI."},
 "roman-ur":{dl:"⬇ Download / Install karo",si:"🔐 Sign In karo",so:"✅ Signed in · Sign Out",inst:"✅ Installed hai",
  manual:"Install ke liye: Chrome address bar ke right side install icon dabao, ya browser menu (⋮) → Install App / Add to Home Screen. Aik install = paanchon softwares + Branleash AI."},
 "ur":{dl:"⬇ ڈاؤن لوڈ / انسٹال",si:"🔐 سائن ان",so:"✅ سائن ان · سائن آؤٹ",inst:"✅ انسٹال ہو گیا",
  manual:"انسٹال کے لیے براؤزر مینو (⋮) سے Install App / Add to Home Screen دبائیں۔"},
 "ar":{dl:"⬇ تنزيل / تثبيت",si:"🔐 تسجيل الدخول",so:"✅ مسجل · خروج",inst:"✅ تم التثبيت",
  manual:"للتثبيت: قائمة المتصفح (⋮) ← Install App / Add to Home Screen."},
 "hi":{dl:"⬇ डाउनलोड / इंस्टॉल",si:"🔐 साइन इन",so:"✅ साइन इन · साइन आउट",inst:"✅ इंस्टॉल हो गया",
  manual:"इंस्टॉल के लिए ब्राउज़र मेनू (⋮) से Install App / Add to Home Screen दबाएँ।"}};
/* v6 i18n: main UI har page par selected language me (en/roman-ur/ur/ar/hi
   full dictionary; baaki 10 languages me AI jawab/voice usi language me,
   interface labels English fallback — honest, fake claim nahi). */
var BL_I18N={
en:{softwares:"Softwares",one_sub:"One Subscription",ai_knowledge:"AI Knowledge",guide:"Guide",talk_ai:"✨ Talk to Branleash AI",open_soft:"Open softwares",hero_h:"Five softwares. One window. One command.",hero_p:"Download Branleash once, sign in once, and choose your software — marketing, content, game & app, business management and customers. Or simply tell Branleash AI what to do, and approve before anything is sent or spent.",choose_h:"Choose your software after login",how_h:"How it works",linked_h:"Everything is linked",see_pack:"See the one-subscription pack",free_inside:"Free services inside",my_h:"Which software do you want to open?",command_ai:"✨ Command Branleash AI",free_h:"Free services — no subscription needed",sign_h:"Sign in once",email:"Email",password:"Password",google:"Continue with Google",sub_h:"One pack. SCMS + SCCMS + GADMS + BMS + CMS.",billing:"Billing",monthly:"Monthly",yearly:"Yearly (discount shown before payment)",what_opens:"What opens with what",guide_h:"One download, five softwares — step by step",honest_h:"Honest status",know_h:"Every feature of all five softwares — one place.",search_ph:"e.g. payroll, template, game, campaign, lead score…",new_chat:"＋ New chat",recent:"Recent chats",all_soft:"⬢ All softwares & free services",one_pack:"👑 One subscription pack",user_guide:"📖 User Guide",welcome_h:"Assalam-o-Alaikum, what shall we do today?",connected_soft:"Connected softwares",aaj_kaam:"Today's work",trust:"Trust",export:"⬇ Export",ai_panel:"⬢ AI Panel",msg_ph:"Message Branleash AI… e.g. Make an Eid post and publish Friday 7pm"},
"roman-ur":{softwares:"Softwares",one_sub:"Aik Subscription",ai_knowledge:"AI Knowledge",guide:"Guide",talk_ai:"✨ Branleash AI se baat karo",open_soft:"Softwares kholo",hero_h:"Paanch softwares. Aik window. Aik command.",hero_p:"Branleash aik dafa download karo, aik dafa sign in karo, aur apna software choose karo — marketing, content, game & app, business management aur customers. Ya sirf Branleash AI ko batao kya karna hai, aur bhejne/kharch se pehle approve karo.",choose_h:"Login ke baad apna software choose karo",how_h:"Ye kaisay kaam karta hai",linked_h:"Sab kuch linked hai",see_pack:"Aik-subscription pack dekho",free_inside:"Free services andar hain",my_h:"Konsa software kholna hai?",command_ai:"✨ Branleash AI ko command do",free_h:"Free services — subscription ki zaroorat nahi",sign_h:"Aik dafa sign in karo",email:"Email",password:"Password",google:"Google se continue karo",sub_h:"Aik pack. SCMS + SCCMS + GADMS + BMS + CMS.",billing:"Billing",monthly:"Monthly",yearly:"Yearly (discount payment se pehle dikhega)",what_opens:"Kis se kya khulta hai",guide_h:"Aik download, paanch softwares — step by step",honest_h:"Sach wala status",know_h:"Paanchon softwares ka har feature — aik jagah.",search_ph:"maslan payroll, template, game, campaign, lead score…",new_chat:"＋ Nayi chat",recent:"Recent chats",all_soft:"⬢ Tamam softwares & free services",one_pack:"👑 Aik subscription pack",user_guide:"📖 User Guide",welcome_h:"Assalam-o-Alaikum, aaj kya kaam karna hai?",connected_soft:"Connected softwares",aaj_kaam:"Aaj ke kaam",trust:"Trust",export:"⬇ Export",ai_panel:"⬢ AI Panel",msg_ph:"Branleash AI ko message… maslan Eid post banao aur Friday 7pm publish karo"},
ur:{softwares:"سافٹ ویئر",one_sub:"ایک سبسکرپشن",ai_knowledge:"AI معلومات",guide:"رہنما",talk_ai:"✨ Branleash AI سے بات کریں",open_soft:"سافٹ ویئر کھولیں",hero_h:"پانچ سافٹ ویئر۔ ایک ونڈو۔ ایک کمانڈ۔",hero_p:"Branleash ایک بار ڈاؤن لوڈ کریں، ایک بار سائن ان کریں، اور اپنا سافٹ ویئر چنیں — یا Branleash AI کو بتائیں کیا کرنا ہے، بھیجنے/خرچ سے پہلے منظوری دیں۔",choose_h:"لاگ ان کے بعد اپنا سافٹ ویئر چنیں",how_h:"یہ کیسے کام کرتا ہے",linked_h:"سب کچھ منسلک ہے",see_pack:"ایک سبسکرپشن پیک دیکھیں",free_inside:"مفت سروسز اندر ہیں",my_h:"کون سا سافٹ ویئر کھولنا ہے؟",command_ai:"✨ Branleash AI کو کمانڈ دیں",free_h:"مفت سروسز — سبسکرپشن ضروری نہیں",sign_h:"ایک بار سائن ان کریں",email:"ای میل",password:"پاس ورڈ",google:"Google سے جاری رکھیں",sub_h:"ایک پیک۔ SCMS + SCCMS + GADMS + BMS + CMS۔",billing:"بلنگ",monthly:"ماہانہ",yearly:"سالانہ (رعایت ادائیگی سے پہلے دکھے گی)",what_opens:"کس سے کیا کھلتا ہے",guide_h:"ایک ڈاؤن لوڈ، پانچ سافٹ ویئر — قدم بہ قدم",honest_h:"اصل حالت",know_h:"پانچوں سافٹ ویئر کی ہر خصوصیت — ایک جگہ۔",search_ph:"مثلاً payroll، template، game، campaign…",new_chat:"＋ نئی چیٹ",recent:"حالیہ چیٹس",all_soft:"⬢ تمام سافٹ ویئر اور مفت سروسز",one_pack:"👑 ایک سبسکرپشن پیک",user_guide:"📖 صارف رہنما",welcome_h:"السلام علیکم، آج کیا کام کرنا ہے؟",connected_soft:"منسلک سافٹ ویئر",aaj_kaam:"آج کے کام",trust:"اعتماد",export:"⬇ ایکسپورٹ",ai_panel:"⬢ AI پینل",msg_ph:"Branleash AI کو پیغام… مثلاً عید پوسٹ بناؤ اور جمعہ شائع کرو"},
ar:{softwares:"البرامج",one_sub:"اشتراك واحد",ai_knowledge:"معرفة الذكاء",guide:"الدليل",talk_ai:"✨ تحدث مع Branleash AI",open_soft:"افتح البرامج",hero_h:"خمسة برامج. نافذة واحدة. أمر واحد.",hero_p:"نزّل Branleash مرة واحدة، سجّل الدخول مرة واحدة، واختر برنامجك — أو أخبر Branleash AI بما تريد ووافق قبل أي إرسال أو دفع.",choose_h:"اختر برنامجك بعد تسجيل الدخول",how_h:"كيف يعمل",linked_h:"كل شيء مرتبط",see_pack:"شاهد باقة الاشتراك الواحد",free_inside:"خدمات مجانية بالداخل",my_h:"أي برنامج تريد فتحه؟",command_ai:"✨ أعطِ أمراً لـ Branleash AI",free_h:"خدمات مجانية — لا حاجة لاشتراك",sign_h:"سجّل الدخول مرة واحدة",email:"البريد الإلكتروني",password:"كلمة المرور",google:"المتابعة مع Google",sub_h:"باقة واحدة. SCMS + SCCMS + GADMS + BMS + CMS.",billing:"الفوترة",monthly:"شهري",yearly:"سنوي (يظهر الخصم قبل الدفع)",what_opens:"ماذا يفتح ماذا",guide_h:"تنزيل واحد، خمسة برامج — خطوة بخطوة",honest_h:"الحالة الصادقة",know_h:"كل ميزة في البرامج الخمسة — في مكان واحد.",search_ph:"مثال: payroll، template، game، campaign…",new_chat:"＋ محادثة جديدة",recent:"المحادثات الأخيرة",all_soft:"⬢ كل البرامج والخدمات المجانية",one_pack:"👑 باقة اشتراك واحد",user_guide:"📖 دليل المستخدم",welcome_h:"السلام عليكم، ما العمل اليوم؟",connected_soft:"البرامج المتصلة",aaj_kaam:"عمل اليوم",trust:"الثقة",export:"⬇ تصدير",ai_panel:"⬢ لوحة الذكاء",msg_ph:"رسالة إلى Branleash AI… مثال: اصنع منشور العيد وانشره الجمعة"},
hi:{softwares:"सॉफ़्टवेयर",one_sub:"एक सब्सक्रिप्शन",ai_knowledge:"AI जानकारी",guide:"गाइड",talk_ai:"✨ Branleash AI से बात करें",open_soft:"सॉफ़्टवेयर खोलें",hero_h:"पाँच सॉफ़्टवेयर। एक विंडो। एक कमांड।",hero_p:"Branleash एक बार डाउनलोड करें, एक बार साइन इन करें, और अपना सॉफ़्टवेयर चुनें — या Branleash AI को बताएँ क्या करना है, भेजने/खर्च से पहले मंज़ूरी दें।",choose_h:"लॉगिन के बाद अपना सॉफ़्टवेयर चुनें",how_h:"यह कैसे काम करता है",linked_h:"सब कुछ जुड़ा है",see_pack:"एक-सब्सक्रिप्शन पैक देखें",free_inside:"मुफ़्त सेवाएँ अंदर हैं",my_h:"कौन सा सॉफ़्टवेयर खोलना है?",command_ai:"✨ Branleash AI को कमांड दें",free_h:"मुफ़्त सेवाएँ — सब्सक्रिप्शन ज़रूरी नहीं",sign_h:"एक बार साइन इन करें",email:"ईमेल",password:"पासवर्ड",google:"Google से जारी रखें",sub_h:"एक पैक। SCMS + SCCMS + GADMS + BMS + CMS।",billing:"बिलिंग",monthly:"मासिक",yearly:"वार्षिक (छूट भुगतान से पहले दिखेगी)",what_opens:"किससे क्या खुलता है",guide_h:"एक डाउनलोड, पाँच सॉफ़्टवेयर — कदम दर कदम",honest_h:"सच्ची स्थिति",know_h:"पाँचों सॉफ़्टवेयर की हर सुविधा — एक जगह।",search_ph:"जैसे payroll, template, game, campaign…",new_chat:"＋ नई चैट",recent:"हाल की चैट",all_soft:"⬢ सभी सॉफ़्टवेयर और मुफ़्त सेवाएँ",one_pack:"👑 एक सब्सक्रिप्शन पैक",user_guide:"📖 उपयोगकर्ता गाइड",welcome_h:"अस्सलामु अलैकुम, आज क्या काम करना है?",connected_soft:"जुड़े सॉफ़्टवेयर",aaj_kaam:"आज का काम",trust:"भरोसा",export:"⬇ एक्सपोर्ट",ai_panel:"⬢ AI पैनल",msg_ph:"Branleash AI को संदेश… जैसे ईद पोस्ट बनाओ और शुक्रवार प्रकाशित करो"}};
Object.assign(BL_I18N.en,{softwares_window:"Softwares — one window",guest:"Guest",sign_sub:"Sign in — one account, five softwares",search_chats:"Search chats…",think:"💡 Think",create:"🎨 Create",auto_soft:"⬢ Auto software",note:"Branleash AI is your servant, not your master — it prepares drafts and plans, but sending messages, publishing or spending money always happens after your approval and a full calculation.",right_intro:"I know every feature of every software. Give a command — I will use supporting AI and get the work done.",cap_h:"AI capabilities — tap, the command fills in",approval_first:"Approval first",approval_sub:"Sending / publishing / spending after full calculation",optin_sub:"No bulk DM, customer data is never used for training",langs_sub:"Chat + voice, including Urdu RTL",welcome_p:"I am Branleash AI — talk to me like Muse / ChatGPT, and I operate your five softwares (SCMS, SCCMS, GADMS, BMS, CMS) on command. Video, post, campaign, game, invoice, leads — tell me, I will get it done. In any language.",no_chats:"No chats yet",no_tasks:"No work yet",no_tasks_sub:"Give a command — after approval the work waits here and in the software Hub",thinking:"is thinking",plan_intro:"Understood. This work will happen in {apps} — here is the full plan:",step:"Step",open:"Open",approve:"✅ Approve — send to {apps}",approve_retry:"✅ Approve — try again",sent_hub:"✅ Sent — waiting in every software Hub",cancel:"Cancel",cancelled:"Cancelled. Nothing was sent.",done_msg:"Done. The work is waiting in the {apps} Hub. Sending/spending there will happen only after your final approval.",gate_send:"📨 Sending — full calculation + your final approval first",gate_spend:"💳 Spending — full calculation + your final approval first",gate_publish:"🚀 Publishing — preview + your final approval first",gate_draft:"✏️ A draft will be prepared — sending needs your approval",gate_none:"✅ View / manage only — no charge",copy:"⧉ Copy",listen:"🔊 Listen",retry:"↻ Retry",edit:"✏️ Edit",mode_auto_sub:"Auto · all five softwares",mode_auto_desc:"Understands the command and chooses the right software",mode_op:"Business Operator",mode_op_sub:"Get the work done",mode_op_desc:"Plan + steps + approval gate in every software",mode_think:"Deep Think",mode_think_sub:"Deep thinking",mode_think_desc:"Analysis, competition, gaps — then advice",mode_create:"Creator",mode_create_sub:"Post · video · design",mode_create_desc:"Script, design, caption, video plan — with SCCMS",mode_fast:"Fast",mode_fast_sub:"Short answer",mode_fast_desc:"One line / short answer, quickly",engines:"Supporting AI engines",engines_desc:"ChatGPT · Muse · Gemini etc. are connected in SCMS — where I get stuck, I take script/design/management help from them",fallback:"I am Branleash AI — I know every feature of all five softwares.\nTry: “make a video”, “make a post and publish it”, “send a WhatsApp campaign”, “make a game and character”, “check invoice, stock, salary”, “follow up hot leads”.\n",fallback_guest:"Sign in and I will answer for your business.",fallback_fail:"Supporting AI could not answer right now — try again shortly, or command software work (e.g. “make a post”).",fallback_end:" Sending / spending always needs your approval.",sug_video:"Make a video",sug_video_s:"Script, voiceover, subtitles — SCCMS",sug_post:"Post + publish",sug_post_s:"Design SCCMS, publish SCMS, leads CMS",sug_wa:"WhatsApp campaign",sug_wa_s:"Opt-in only, calculation first",sug_game:"Game / app",sug_game_s:"Character + graphics — GADMS",sug_hisaab:"Accounts",sug_hisaab_s:"Invoice, stock, salary — BMS",sug_sales:"Grow sales",sug_sales_s:"Hot leads + forecast — CMS",sug_comp:"Competition analysis",sug_comp_s:"Gaps + advice — Deep Think",sug_voice:"Speak by voice",sug_voice_s:"Urdu, English, Arabic — 15 languages",cap_video:"Make video",cap_design:"Design / post",cap_campaign:"Campaign",cap_game:"Game / app",cap_invoice:"Invoice / stock",cap_leads:"Leads / sales",cap_voice:"Voice command",cap_feature:"Every feature",tool_attach:"Attach file / photo",tool_attach_d:"I read text/CSV; photo is for preview",tool_video:"Make a video",tool_video_d:"SCCMS video — script, voiceover, subtitles",tool_post:"Make post / design",tool_post_d:"SCCMS design studio + templates",tool_campaign:"Run a campaign",tool_campaign_d:"SCMS — WhatsApp/email, calculation + approval first",tool_game:"Make game / app",tool_game_d:"GADMS — character, graphics, publish plan",tool_invoice:"Invoice / accounts",tool_invoice_d:"BMS — invoice, stock, salary, reports",tool_leads:"Follow up leads",tool_leads_d:"CMS — hot leads, pipeline forecast",tool_research:"Deep research",tool_research_d:"Competition + market gaps analysis",tool_script:"Write script / content",tool_script_d:"Script, caption, ad copy with supporting AI",tool_search:"Live web search",tool_search_d:"Coming Soon — for now answers from AI knowledge + your softwares",signed_in:"✅ Signed in · Sign Out",one_account:"One account — all five softwares",connected5:"Connected — 5 softwares",linked5:"5 softwares linked",voice_on:"Voice reply ON",voice_off:"Voice reply OFF",listening:"🎤 Listening… speak",voice_na:"Voice is not available in this browser — please type (Chrome is best)",voice_fail:"Could not hear — please try again",search_soon:"Live web search is Coming Soon — for now I answer from knowledge",export_first:"Chat first, then export",stopped:"Stopped",copied:"Copied ✓",copy_fail:"Could not copy — select the text and copy",feedback_ok:"Thank you — feedback noted on this device 👍",signin_first:"⚠️ Please sign in first — the 🔐 Sign In button is at the top. Then press this Approve again."});
Object.assign(BL_I18N["roman-ur"],{softwares_window:"Softwares — aik window",guest:"Guest",sign_sub:"Sign in — aik account, paanch softwares",search_chats:"Chats search karo…",think:"💡 Think",create:"🎨 Create",auto_soft:"⬢ Auto software",note:"Branleash AI naukar hai, malik nahi — drafts aur plans banata hai, lekin message bhejna, publish karna ya paisa kharch karna hamesha tumhari approval aur full calculation ke baad hoga.",right_intro:"Har software ka har feature mujhe aata hai. Command do — main supporting AI use kar ke kaam kar ke dunga.",cap_h:"AI capabilities — tap karo, command bhar jayega",approval_first:"Approval pehle",approval_sub:"Sending / publishing / spending full calculation ke baad",optin_sub:"Bulk DM nahi, customer data training ke liye nahi",langs_sub:"Chat + voice, Urdu RTL samet",welcome_p:"Main Branleash AI hoon — Muse / ChatGPT ki tarha mujh se baat karo, aur main tumhare paanchon softwares (SCMS, SCCMS, GADMS, BMS, CMS) ko command par chalata hoon. Video, post, campaign, game, invoice, leads — jo bolo, kar ke dunga. Kisi bhi language me.",no_chats:"Abhi koi chat nahi",no_tasks:"Abhi koi kaam nahi",no_tasks_sub:"Command do — approve karne par kaam yahan aur software ke Hub me waiting hoga",thinking:"soch raha hai",plan_intro:"Samajh gaya. Ye kaam {apps} me hoga — poora plan ye hai:",step:"Step",open:"Open",approve:"✅ Approve — {apps} ko bhejo",approve_retry:"✅ Approve — dobara try karo",sent_hub:"✅ Sent — har software ke Hub me waiting",cancel:"Cancel",cancelled:"Cancelled. Kuch send nahi hua.",done_msg:"Done. Kaam {apps} ke Hub me waiting hai. Sending/spending wahan tumhari final approval ke baad hi hoga.",gate_send:"📨 Sending — full calculation + tumhari final approval pehle",gate_spend:"💳 Spending — full calculation + tumhari final approval pehle",gate_publish:"🚀 Publishing — preview + tumhari final approval pehle",gate_draft:"✏️ Draft tayyar hoga — bhejna tumhare approval se",gate_none:"✅ Sirf dekhna / manage karna — koi charge nahi",copy:"⧉ Copy",listen:"🔊 Sunao",retry:"↻ Retry",edit:"✏️ Edit",mode_auto_sub:"Auto · paanchon softwares",mode_auto_desc:"Command samajh kar sahi software khud chunta hai",mode_op:"Business Operator",mode_op_sub:"Kaam kar ke do",mode_op_desc:"Plan + steps + approval gate, har software me kaam bhejna",mode_think:"Deep Think",mode_think_sub:"Gehri soch",mode_think_desc:"Analysis, competition, gaps — phir mashwara",mode_create:"Creator",mode_create_sub:"Post · video · design",mode_create_desc:"Script, design, caption, video plan — SCCMS ke saath",mode_fast:"Fast",mode_fast_sub:"Short jawab",mode_fast_desc:"Aik line / short jawab, jaldi",engines:"Supporting AI engines",engines_desc:"ChatGPT · Muse · Gemini waghera SCMS me connected hain — jahan main phansun, un se script/design/management help leta hoon",fallback:"Main Branleash AI hoon — paanchon softwares ka har feature mujhe aata hai.\nTry karein: “video banao”, “post banao aur publish karo”, “WhatsApp campaign bhejo”, “game aur character banao”, “invoice, stock, salary check karo”, “hot leads follow up karo”.\n",fallback_guest:"Sign in karne par main tumhare business ke hisaab se jawab dunga.",fallback_fail:"Supporting AI abhi jawab nahi de saka — thori dair baad dobara try karein, ya software ka kaam command karein (maslan “post banao”).",fallback_end:" Sending / spending hamesha tumhari approval se hoga.",sug_video:"Video banao",sug_video_s:"Script, voiceover, subtitles — SCCMS",sug_post:"Post + publish",sug_post_s:"Design SCCMS, publish SCMS, leads CMS",sug_wa:"WhatsApp campaign",sug_wa_s:"Opt-in only, calculation pehle",sug_game:"Game / app",sug_game_s:"Character + graphics — GADMS",sug_hisaab:"Hisaab kitaab",sug_hisaab_s:"Invoice, stock, salary — BMS",sug_sales:"Sales barhao",sug_sales_s:"Hot leads + forecast — CMS",sug_comp:"Competition analysis",sug_comp_s:"Gaps + mashwara — Deep Think",sug_voice:"Voice me bolo",sug_voice_s:"Urdu, English, Arabic — 15 languages",cap_video:"Video banana",cap_design:"Design / post",cap_campaign:"Campaign",cap_game:"Game / app",cap_invoice:"Invoice / stock",cap_leads:"Leads / sales",cap_voice:"Voice command",cap_feature:"Har feature",tool_attach:"File / photo attach karo",tool_attach_d:"Text/CSV main parhta hoon; photo preview ke liye hai",tool_video:"Video banao",tool_video_d:"SCCMS se video — script, voiceover, subtitles",tool_post:"Post / design banao",tool_post_d:"SCCMS design studio + templates",tool_campaign:"Campaign chalao",tool_campaign_d:"SCMS — WhatsApp/email, calculation + approval pehle",tool_game:"Game / app banao",tool_game_d:"GADMS — character, graphics, publish plan",tool_invoice:"Invoice / hisaab",tool_invoice_d:"BMS — invoice, stock, salary, reports",tool_leads:"Leads follow up",tool_leads_d:"CMS — hot leads, pipeline forecast",tool_research:"Deep research",tool_research_d:"Competition + market gaps analysis",tool_script:"Script / content likho",tool_script_d:"Supporting AI se script, caption, ad copy",tool_search:"Live web search",tool_search_d:"Coming Soon — abhi AI knowledge + tumhare softwares se jawab",signed_in:"✅ Signed in · Sign Out",one_account:"Aik account — paanchon softwares",connected5:"Connected — 5 softwares",linked5:"5 softwares linked",voice_on:"Voice reply ON",voice_off:"Voice reply OFF",listening:"🎤 Sun raha hoon… bolo",voice_na:"Voice is browser me available nahi — type karein (Chrome best hai)",voice_fail:"Voice sun nahi saka — dobara try karein",search_soon:"Live web search Coming Soon hai — abhi knowledge se jawab dunga",export_first:"Export ke liye pehle chat karo",stopped:"Stopped",copied:"Copied ✓",copy_fail:"Copy nahi ho saka — text select karke copy karein",feedback_ok:"Shukriya — feedback is device par note ho gaya 👍",signin_first:"⚠️ Pehle sign in karein — oopar 🔐 Sign In button hai. Sign in ke baad yehi Approve dobara dabayein."});
/* ur/ar/hi: same keys, concise translations; missing keys fall back to English only for long dynamic text */
Object.assign(BL_I18N.ur,{softwares_window:"سافٹ ویئر — ایک ونڈو",guest:"مہمان",sign_sub:"سائن ان — ایک اکاؤنٹ، پانچ سافٹ ویئر",search_chats:"چیٹس تلاش کریں…",think:"💡 سوچیں",create:"🎨 بنائیں",auto_soft:"⬢ خودکار سافٹ ویئر",note:"Branleash AI خادم ہے، مالک نہیں — بھیجنا، شائع کرنا یا خرچ ہمیشہ آپ کی منظوری اور مکمل حساب کے بعد ہوگا۔",right_intro:"مجھے ہر سافٹ ویئر کی ہر خصوصیت آتی ہے۔ کمانڈ دیں — معاون AI سے کام کر دوں گا۔",cap_h:"AI صلاحیتیں — دبائیں، کمانڈ بھر جائے گی",approval_first:"پہلے منظوری",approval_sub:"بھیجنا / شائع / خرچ مکمل حساب کے بعد",optin_sub:"بلک DM نہیں، کسٹمر ڈیٹا تربیت کے لیے نہیں",langs_sub:"چیٹ + آواز، اردو RTL سمیت",welcome_p:"میں Branleash AI ہوں — مجھ سے بات کریں، میں آپ کے پانچوں سافٹ ویئر کمانڈ پر چلاتا ہوں۔ ویڈیو، پوسٹ، مہم، گیم، انوائس، لیڈز — جو کہیں، کر دوں گا۔ کسی بھی زبان میں۔",no_chats:"ابھی کوئی چیٹ نہیں",no_tasks:"ابھی کوئی کام نہیں",thinking:"سوچ رہا ہے",plan_intro:"سمجھ گیا۔ یہ کام {apps} میں ہوگا — مکمل منصوبہ یہ ہے:",step:"مرحلہ",open:"کھولیں",approve:"✅ منظور — {apps} کو بھیجیں",cancel:"منسوخ",cancelled:"منسوخ۔ کچھ نہیں بھیجا گیا۔",gate_send:"📨 بھیجنا — مکمل حساب + آپ کی منظوری پہلے",gate_spend:"💳 خرچ — مکمل حساب + آپ کی منظوری پہلے",gate_publish:"🚀 شائع کرنا — پیش منظر + آپ کی منظوری پہلے",gate_draft:"✏️ مسودہ تیار ہوگا — بھیجنا آپ کی منظوری سے",gate_none:"✅ صرف دیکھنا / انتظام — کوئی چارج نہیں",copy:"⧉ کاپی",listen:"🔊 سنائیں",retry:"↻ دوبارہ",edit:"✏️ ترمیم",sug_video:"ویڈیو بنائیں",sug_post:"پوسٹ + شائع",sug_wa:"WhatsApp مہم",sug_game:"گیم / ایپ",sug_hisaab:"حساب کتاب",sug_sales:"فروخت بڑھائیں",sug_comp:"مقابلے کا تجزیہ",sug_voice:"آواز میں بولیں",signed_in:"✅ سائن ان · سائن آؤٹ",one_account:"ایک اکاؤنٹ — پانچوں سافٹ ویئر",connected5:"منسلک — 5 سافٹ ویئر",linked5:"5 سافٹ ویئر منسلک",listening:"🎤 سن رہا ہوں… بولیں"});
Object.assign(BL_I18N.ar,{softwares_window:"البرامج — نافذة واحدة",guest:"ضيف",sign_sub:"تسجيل الدخول — حساب واحد، خمسة برامج",search_chats:"ابحث في المحادثات…",think:"💡 فكّر",create:"🎨 أنشئ",auto_soft:"⬢ برنامج تلقائي",note:"Branleash AI خادمك لا سيدك — الإرسال أو النشر أو الإنفاق دائماً بعد موافقتك وحساب كامل.",right_intro:"أعرف كل ميزة في كل برنامج. أعطِ أمراً — سأنجز العمل بمساعدة الذكاء الداعم.",cap_h:"قدرات الذكاء — اضغط وسيُملأ الأمر",approval_first:"الموافقة أولاً",approval_sub:"الإرسال / النشر / الإنفاق بعد حساب كامل",optin_sub:"لا رسائل جماعية، بيانات العملاء لا تُستخدم للتدريب",langs_sub:"محادثة + صوت، مع RTL",welcome_p:"أنا Branleash AI — تحدث معي وسأشغّل برامجك الخمسة بأمرك. فيديو، منشور، حملة، لعبة، فاتورة، عملاء — قل وسأنجز. بأي لغة.",no_chats:"لا محادثات بعد",no_tasks:"لا عمل بعد",thinking:"يفكّر",plan_intro:"فهمت. سيتم هذا العمل في {apps} — إليك الخطة الكاملة:",step:"خطوة",open:"افتح",approve:"✅ وافق — أرسل إلى {apps}",cancel:"إلغاء",cancelled:"أُلغي. لم يُرسل شيء.",gate_send:"📨 الإرسال — حساب كامل + موافقتك أولاً",gate_spend:"💳 الإنفاق — حساب كامل + موافقتك أولاً",gate_publish:"🚀 النشر — معاينة + موافقتك أولاً",gate_draft:"✏️ ستُجهّز مسودة — الإرسال بموافقتك",gate_none:"✅ عرض / إدارة فقط — لا رسوم",copy:"⧉ نسخ",listen:"🔊 استمع",retry:"↻ إعادة",edit:"✏️ تحرير",sug_video:"اصنع فيديو",sug_post:"منشور + نشر",sug_wa:"حملة WhatsApp",sug_game:"لعبة / تطبيق",sug_hisaab:"الحسابات",sug_sales:"زد المبيعات",sug_comp:"تحليل المنافسة",sug_voice:"تحدث بالصوت",signed_in:"✅ مسجل · خروج",one_account:"حساب واحد — البرامج الخمسة",connected5:"متصل — 5 برامج",linked5:"5 برامج مرتبطة",listening:"🎤 أستمع… تحدث"});
Object.assign(BL_I18N.hi,{softwares_window:"सॉफ़्टवेयर — एक विंडो",guest:"अतिथि",sign_sub:"साइन इन — एक खाता, पाँच सॉफ़्टवेयर",search_chats:"चैट खोजें…",think:"💡 सोचें",create:"🎨 बनाएँ",auto_soft:"⬢ ऑटो सॉफ़्टवेयर",note:"Branleash AI आपका सेवक है, मालिक नहीं — भेजना, प्रकाशित करना या खर्च हमेशा आपकी मंज़ूरी और पूरे हिसाब के बाद होगा।",right_intro:"मुझे हर सॉफ़्टवेयर की हर सुविधा आती है। कमांड दें — सहायक AI से काम कर दूँगा।",cap_h:"AI क्षमताएँ — दबाएँ, कमांड भर जाएगा",approval_first:"पहले मंज़ूरी",approval_sub:"भेजना / प्रकाशन / खर्च पूरे हिसाब के बाद",optin_sub:"बल्क DM नहीं, ग्राहक डेटा प्रशिक्षण के लिए नहीं",langs_sub:"चैट + आवाज़, RTL सहित",welcome_p:"मैं Branleash AI हूँ — मुझसे बात करें, मैं आपके पाँचों सॉफ़्टवेयर कमांड पर चलाता हूँ। वीडियो, पोस्ट, अभियान, गेम, इनवॉइस, लीड — जो कहें, कर दूँगा। किसी भी भाषा में।",no_chats:"अभी कोई चैट नहीं",no_tasks:"अभी कोई काम नहीं",thinking:"सोच रहा है",plan_intro:"समझ गया। यह काम {apps} में होगा — पूरी योजना यह है:",step:"चरण",open:"खोलें",approve:"✅ मंज़ूर — {apps} को भेजें",cancel:"रद्द करें",cancelled:"रद्द। कुछ नहीं भेजा गया।",gate_send:"📨 भेजना — पूरा हिसाब + आपकी मंज़ूरी पहले",gate_spend:"💳 खर्च — पूरा हिसाब + आपकी मंज़ूरी पहले",gate_publish:"🚀 प्रकाशन — पूर्वावलोकन + आपकी मंज़ूरी पहले",gate_draft:"✏️ मसौदा तैयार होगा — भेजना आपकी मंज़ूरी से",gate_none:"✅ केवल देखें / प्रबंधन — कोई शुल्क नहीं",copy:"⧉ कॉपी",listen:"🔊 सुनाएँ",retry:"↻ फिर से",edit:"✏️ बदलें",sug_video:"वीडियो बनाएँ",sug_post:"पोस्ट + प्रकाशित",sug_wa:"WhatsApp अभियान",sug_game:"गेम / ऐप",sug_hisaab:"हिसाब किताब",sug_sales:"बिक्री बढ़ाएँ",sug_comp:"प्रतिस्पर्धा विश्लेषण",sug_voice:"आवाज़ में बोलें",signed_in:"✅ साइन इन · साइन आउट",one_account:"एक खाता — पाँचों सॉफ़्टवेयर",connected5:"जुड़ा — 5 सॉफ़्टवेयर",linked5:"5 सॉफ़्टवेयर जुड़े",listening:"🎤 सुन रहा हूँ… बोलें"});
Object.assign(BL_I18N.en,{gstep1:"Open {app} and go to the right page",gstep2:"Do the work there — this command waits in its Hub",gstep3:"Preview and approve before anything is sent or spent",hub_wait:"Waiting in Hub — final approval there",sending:"Sending…",improve:"Improve this answer: "});
Object.assign(BL_I18N["roman-ur"],{gstep1:"{app} kholo aur sahi page par jao",gstep2:"Wahan kaam karo — ye command is ke Hub me waiting hai",gstep3:"Preview dekho aur approve karo, bhejne/kharch se pehle",hub_wait:"Hub me waiting — final approval wahan",sending:"Sending…",improve:"Is jawab ko behtar karo: "});
Object.assign(BL_I18N.ur,{gstep1:"{app} کھولیں اور صحیح صفحے پر جائیں",gstep2:"وہاں کام کریں — یہ کمانڈ اس کے Hub میں منتظر ہے",gstep3:"بھیجنے/خرچ سے پہلے دیکھیں اور منظوری دیں",hub_wait:"Hub میں منتظر — حتمی منظوری وہاں",sending:"بھیج رہے ہیں…",improve:"اس جواب کو بہتر کریں: "});
Object.assign(BL_I18N.ar,{gstep1:"افتح {app} واذهب إلى الصفحة الصحيحة",gstep2:"اعمل هناك — هذا الأمر ينتظر في Hub",gstep3:"عاين ووافق قبل أي إرسال أو إنفاق",hub_wait:"ينتظر في Hub — الموافقة النهائية هناك",sending:"جارٍ الإرسال…",improve:"حسّن هذا الجواب: "});
Object.assign(BL_I18N.hi,{gstep1:"{app} खोलें और सही पेज पर जाएँ",gstep2:"वहाँ काम करें — यह कमांड उसके Hub में प्रतीक्षा में है",gstep3:"भेजने/खर्च से पहले देखें और मंज़ूरी दें",hub_wait:"Hub में प्रतीक्षा — अंतिम मंज़ूरी वहाँ",sending:"भेज रहे हैं…",improve:"इस जवाब को बेहतर करें: "});
Object.assign(BL_I18N.en,{guide_lang:"Language: choose your language from the 🌐 selector at top right — English, Roman Urdu, اردو and 15 languages, same place on every page.",guide_ai:"Branleash AI knows every page and feature of all five softwares — see them on the AI Knowledge page. Command in any language, by typing or speaking. One job across softwares, e.g. \u201cmake an Eid post, publish Friday, follow up leads\u201d, becomes a chain plan: SCCMS makes the post, SCMS publishes, CMS handles leads. Full calculation and your final approval before sending / publishing / spending — AI is the servant, not the master.",know_p:"All pages and command features of SCMS, SCCMS, GADMS, BMS and CMS are below. Click a feature to open that software — or command Branleash AI and it chooses the right software itself.",know_search:"Search a feature",price_note:"Price: owner-set — full price + calculation shown before payment. Trial is free, no card charged.",hero_pill:"One download · One account · One subscription"});
Object.assign(BL_I18N["roman-ur"],{guide_lang:"Language: oopar right side 🌐 selector se apni language choose karo — English, Roman Urdu, اردو aur 15 languages, har page par wahi jagah.",guide_ai:"Branleash AI ko paanchon softwares ka har page aur har feature aata hai — AI Knowledge page par sab dekho. Kisi bhi language me command do, likh kar ya bol kar. Aik kaam kai softwares me ho, maslan Eid post banao, Friday publish karo, leads follow up karo, to AI chain plan banata hai: SCCMS post banayega, SCMS publish karega, CMS leads sambhalega. Har step par full calculation aur tumhari final approval — AI naukar hai, malik nahi.",know_p:"SCMS, SCCMS, GADMS, BMS aur CMS ke tamam pages aur command features neeche hain. Kisi feature par click karo, wo software khul jayega — ya Branleash AI ko command do, wo khud sahi software chune ga.",know_search:"Feature search karo",price_note:"Price: owner-set — full price + calculation payment se pehle dikhega. Trial free hai, card nahi lagega.",hero_pill:"Aik download · Aik account · Aik subscription"});
Object.assign(BL_I18N.ur,{guide_lang:"زبان: اوپر دائیں 🌐 سے اپنی زبان چنیں — ہر صفحے پر وہی جگہ۔",guide_ai:"Branleash AI کو پانچوں سافٹ ویئر کی ہر خصوصیت آتی ہے۔ کسی بھی زبان میں کمانڈ دیں۔ بھیجنے/خرچ سے پہلے مکمل حساب اور آپ کی منظوری — AI خادم ہے، مالک نہیں۔",know_p:"پانچوں سافٹ ویئر کے تمام صفحات اور خصوصیات نیچے ہیں۔ خصوصیت پر کلک کریں یا Branleash AI کو کمانڈ دیں۔",know_search:"خصوصیت تلاش کریں",price_note:"قیمت: مالک مقرر کرتا ہے — ادائیگی سے پہلے مکمل حساب۔ ٹرائل مفت ہے۔",hero_pill:"ایک ڈاؤن لوڈ · ایک اکاؤنٹ · ایک سبسکرپشن"});
Object.assign(BL_I18N.ar,{guide_lang:"اللغة: اختر لغتك من 🌐 أعلى اليمين — في نفس المكان بكل صفحة.",guide_ai:"يعرف Branleash AI كل ميزة في البرامج الخمسة. أعطِ أمراً بأي لغة. حساب كامل وموافقتك قبل الإرسال/الإنفاق — الذكاء خادم لا سيد.",know_p:"كل صفحات وميزات البرامج الخمسة بالأسفل. اضغط ميزة أو أعطِ أمراً لـ Branleash AI.",know_search:"ابحث عن ميزة",price_note:"السعر: يحدده المالك — حساب كامل قبل الدفع. التجربة مجانية.",hero_pill:"تنزيل واحد · حساب واحد · اشتراك واحد"});
Object.assign(BL_I18N.hi,{guide_lang:"भाषा: ऊपर दाएँ 🌐 से अपनी भाषा चुनें — हर पेज पर वही जगह।",guide_ai:"Branleash AI को पाँचों सॉफ़्टवेयर की हर सुविधा आती है। किसी भी भाषा में कमांड दें। भेजने/खर्च से पहले पूरा हिसाब और आपकी मंज़ूरी — AI सेवक है, मालिक नहीं।",know_p:"पाँचों सॉफ़्टवेयर के सभी पेज और सुविधाएँ नीचे हैं। सुविधा पर क्लिक करें या Branleash AI को कमांड दें।",know_search:"सुविधा खोजें",price_note:"कीमत: मालिक तय करता है — भुगतान से पहले पूरा हिसाब। ट्रायल मुफ़्त है।",hero_pill:"एक डाउनलोड · एक खाता · एक सब्सक्रिप्शन"});
function blT(key){var code="en";try{code=localStorage.getItem("branleash_lang")||"en"}catch(e){}
  var d=BL_I18N[code]||BL_I18N.en; return d[key]||BL_I18N.en[key]||key;}
function blApplyI18n(){
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"),function(el){
    el.textContent=blT(el.getAttribute("data-i18n"));});
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-ph]"),function(el){
    el.placeholder=blT(el.getAttribute("data-i18n-ph"));});
}
function blLabels(code){return BL_LABELS[code]||BL_LABELS.en}
function blApplyLang(code){
  try{localStorage.setItem("branleash_lang",code)}catch(e){}
  var rtl=["ur","ar","fa","ps"].indexOf(code)>-1;
  document.documentElement.lang=(code==="roman-ur"?"ur":code);
  document.documentElement.dir=rtl?"rtl":"ltr";
  var L=blLabels(code),dl=document.getElementById("blInstallTop"),si=document.getElementById("blSignTop");
  if(dl&&!dl.disabled)dl.textContent=L.dl;
  if(si&&!si.dataset.signed)si.textContent=L.si;
  if(si&&si.dataset.signed)si.textContent=L.so;
  var other=document.getElementById("langSel");
  if(other&&other.value!==code)other.value=code;
  var top=document.getElementById("blLangTop");
  if(top&&top.value!==code)top.value=code;
  blApplyI18n();
}
function blToast(msg){
  var t=document.getElementById("blToast");
  if(!t){t=document.createElement("div");t.id="blToast";t.setAttribute("role","status");document.body.appendChild(t)}
  t.textContent=msg;t.className="show";
  clearTimeout(t._h);t._h=setTimeout(function(){t.className=""},7000);
}
function blTopActions(){
  var host=document.querySelector(".topin")||document.querySelector(".topbar");
  if(!host||document.getElementById("blTopActions"))return;
  var st=document.createElement("style");
  st.textContent=".bl-topactions{display:flex;align-items:center;gap:8px;margin-inline-start:auto;flex-wrap:wrap}"
   +".bl-langwrap{display:inline-flex;align-items:center;gap:6px;border:1.5px solid #0a7d4f;border-radius:999px;padding:5px 10px;background:#e7f3ec;font-weight:800}"
   +".bl-langwrap select{border:0;background:transparent;font:inherit;font-weight:800;color:#0b2e21;cursor:pointer;width:auto;padding:2px;max-width:150px}"
   +".bl-dl{background:#0a7d4f;color:#fff;border:0;border-radius:999px;padding:10px 16px;font-weight:800;cursor:pointer}"
   +".bl-dl:disabled{opacity:.75;cursor:default}"
   +".bl-si{background:#0b2e21;color:#fff!important;border-radius:999px;padding:10px 16px;font-weight:800;text-decoration:none;white-space:nowrap}"
   +"#blToast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%) translateY(20px);background:#0b2e21;color:#fff;padding:14px 18px;border-radius:14px;max-width:min(92vw,560px);line-height:1.5;opacity:0;pointer-events:none;transition:.25s;z-index:999;box-shadow:0 14px 40px rgba(0,0,0,.3)}"
   +"#blToast.show{opacity:1;transform:translateX(-50%)}"
   +"@media(max-width:820px){.bl-topactions{margin-inline-start:0}.bl-dl,.bl-si{padding:8px 12px;font-size:14px}}";
  document.head.appendChild(st);
  var cur="en";try{cur=localStorage.getItem("branleash_lang")||cur}catch(e){}
  var wrap=document.createElement("div");wrap.className="bl-topactions";wrap.id="blTopActions";
  var existing=document.getElementById("langSel"); /* ai.html: selector pehle se topbar me hai */
  if(!existing){
    var lab=document.createElement("label");lab.className="bl-langwrap";lab.title="Language / زبان";
    lab.appendChild(document.createTextNode("🌐"));
    var sel=document.createElement("select");sel.id="blLangTop";sel.setAttribute("aria-label","Language");
    LANGS.forEach(function(l){var o=document.createElement("option");o.value=l.code;o.textContent=l.label;sel.appendChild(o)});
    sel.value=cur;lab.appendChild(sel);wrap.appendChild(lab);
  }
  var dl=document.createElement("button");dl.type="button";dl.className="bl-dl";dl.id="blInstallTop";
  dl.textContent=blLabels(cur).dl;wrap.appendChild(dl);
  var si=document.createElement("a");si.className="bl-si";si.id="blSignTop";si.href="/login.html";
  si.textContent=blLabels(cur).si;wrap.appendChild(si);
  host.appendChild(wrap);
  /* purane plain "Sign In" nav links chhupa do — ab oopar saaf button hai, duplication nahi */
  Array.prototype.forEach.call(document.querySelectorAll(".topin .nav a"),function(a){
    if(/sign in/i.test(a.textContent))a.style.display="none";});
  var selTop=document.getElementById("blLangTop");
  if(selTop)selTop.onchange=function(){blApplyLang(selTop.value)};
  if(existing)existing.addEventListener("change",function(){blApplyLang(existing.value)});
  blApplyLang(cur);
  var standalone=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone;
  if(standalone){dl.textContent=blLabels(cur).inst;dl.disabled=true}
  dl.onclick=async function(){
    var r=await install();
    if(r==="accepted"){dl.textContent=blLabels(cur).inst;dl.disabled=true;blToast("✅ Installed — Branleash ab is device par hai. Desktop/home screen icon se kholo.")}
    else blToast(blLabels(cur).manual);
  };
  session().then(function(s){
    if(s&&s.user){si.dataset.signed="1";si.textContent=blLabels(cur).so;si.href="#";
      si.onclick=async function(e){e.preventDefault();var sb=await client();await sb.auth.signOut();location.href="/index.html";};}
  }).catch(function(){});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",blTopActions);
else blTopActions();

window.BranleashOne = { apps:APPS, appUrl:appUrl, client:client, session:session,
  businessId:businessId, access:access, route:route, plan:plan, detectLang:detectLang,
  langs:LANGS, knowledgeSummary:knowledgeSummary, saveCommand:saveCommand,
  askAI:askAI, install:install, t:blT, applyI18n:blApplyI18n };
})();
