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
  try { base = localStorage.getItem("branleash_url_" + k) || base; } catch (e) {}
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
var ORDER={SCCMS:1,GADMS:2,SCMS:3,CMS:4,BMS:5};
function plan(text, forcedApp){
  var kb=window.BranleashKB; if(!kb) return null;
  var t=norm(text), scored=[];
  var STOP={"banao":1,"banana":1,"karo":1,"karna":1,"bhi":1,"hai":1,"how":1,"to":1,"in":1,"ko":1,"ka":1,"ki":1,"ke":1,"par":1,"aur":1,"app":1,"بناؤ":1,"کرو":1,"بھی":1,"ہے":1,"کے":1,"لیے":1,"اور":1,"میری":1};
  kb.intents.forEach(function(it){
    var score=0;
    it[4].split(" ").forEach(function(w){ w=w.toLowerCase();
      if(w && !STOP[w] && t.indexOf(" "+w+" ")>-1) score+=Math.min(w.length,10); });
    /* multi-word keyword phrases inside the keyword string also match */
    if(score>0) scored.push({app:it[0],page:it[1],title:it[2],approval:it[3],steps:it[5],score:score});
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
    if(x.score<Math.max(3,top*0.35)) return;
    if(seenPage[x.app+x.page]) return;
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
  if (r.error) throw new Error(r.error.message + " — run branleash-ai-v2.sql in Supabase once.");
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
  var r = await sb.functions.invoke("ai-draft", { body:{
    prompt:(system+"\n\nCustomer: "+String(prompt).slice(0,1500)).slice(0,6000),
    language:language } });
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
  var cur="roman-ur";try{cur=localStorage.getItem("branleash_lang")||cur}catch(e){}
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
  askAI:askAI, install:install };
})();
