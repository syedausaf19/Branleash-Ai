window.__PRO_APP__={id:"ai",name:"Branleash AI",brand:"Branleash",tagline:"Branleash AI · One Window",
skip:["login.html","index.html","terms.html","trust.html","oauth-connect.html"],
nav:[["home.html","My Softwares"],["ai.html","Branleash AI Chat"],["integrations.html","Integrations"],["knowledge.html","AI Knowledge"],["subscription.html","One Subscription"],["guide.html","Guide"],["voice-webinar.html","Voice & Webinar"],["trust.html","Trust & Pricing"]],
pages:{
"ai.html":{title:"AI work desk",sub:"Prompt library, usage estimate and work log around your chat — commands stay accountable, paid work always approved first.",
 calc:{title:"Usage estimator",fields:[["Commands planned this month",300],["Average credits per command (your setting)",10],["Wallet balance (credits)",5000]],
  compute:function(v){var need=v[0]*v[1];return[["Credits needed",need.toLocaleString()],["Wallet after month",(v[2]-need).toLocaleString()],["Status",v[2]>=need?"Balance covers the plan":"Top up before heavy work"]];},
  note:"The total bill is shown for approval before paid work runs."},
 records:{title:"Prompt library and work log",one:"Prompt / task",two:"Software / result",ph1:"Plan Eid campaign for SCMS",ph2:"SCMS · draft approved",status:["Saved prompt","Running","Awaiting approval","Done"]},
 steps:["Give one clear command with the goal","Review the plan and total bill","Approve paid work before it runs","Read the completion report","Save good prompts for reuse"],
 links:[["integrations.html","Integrations"],["knowledge.html","AI Knowledge"],["guide.html","Guide"]],
 note:"Branleash AI operates only your open, subscribed softwares and connected channels. Locked features stay locked; unconnected channels are Coming Soon."},
"home.html":{title:"Software command desk",sub:"All five softwares, their access state and your next actions in one professional board.",
 records:{title:"Software access and actions",one:"Software",two:"Status / next action",ph1:"SCMS",ph2:"Open · approve campaign",status:["Open","Locked — subscribe","Trial","Action needed"]},
 steps:["Open the software you need","Clear pending approvals","Check wallet before paid work","Connect channels once in Integrations"],
 links:[["ai.html","AI Chat"],["integrations.html","Integrations"],["subscription.html","Subscription"]]},
"integrations.html":{title:"One-window connection centre",sub:"Connect AI engines and channels once here — they then work across SCMS, SCCMS, GADMS, BMS and CMS. Status is always honest.",
 records:{title:"Connection register",one:"Engine / channel",two:"Account / next step",ph1:"ChatGPT (MCP)",ph2:"Connected · key active",status:["Connected","Sandbox / testing","Coming Soon","Needs attention"]},
 steps:["Generate your key here, never share it in chat","Connect your AI engine or channel","Run a small read-only test first","Approve paid work before it executes","Rotate the key if it is ever exposed"],
 links:[["ai.html","AI Chat"],["guide.html","Guide"]],
 note:"WhatsApp live sending waits for Meta business verification after company registration. MCP access is read, draft and approval — no silent sending or spending."},
"knowledge.html":{title:"Knowledge desk",sub:"What Branleash AI knows about every software and feature — saved answers your team can reuse.",
 records:{title:"Saved knowledge notes",one:"Question / topic",two:"Answer / software",ph1:"How does the wallet work?",ph2:"Prepaid credits · all softwares",status:["Saved","Needs update","Shared with team"]},
 steps:["Ask in your own language","Check the answer against the guide","Save reusable answers","Update notes when features change"],
 links:[["guide.html","Guide"],["ai.html","AI Chat"]]},
"guide.html":{title:"Guide desk",sub:"Learn one workflow at a time and tick it off — onboarding without overwhelm, in your selected language.",
 records:{title:"Learning progress",one:"Topic",two:"Software / note",ph1:"Connect WhatsApp",ph2:"SCMS · after verification",status:["To learn","Learning","Done","Teach team"]},
 steps:["Start with Integrations","Connect one channel and test it","Give your first command","Approve a small paid task","Review the report"],
 links:[["integrations.html","Integrations"],["ai.html","AI Chat"]]},
"subscription.html":{title:"One subscription desk",sub:"One subscription opens Branleash AI with your softwares; prepaid wallet covers paid work, approved before it runs.",
 calc:{title:"Wallet runway calculator",fields:[["Wallet balance",100],["Planned paid tasks / month",50],["Average cost per task (your setting)",1.5]],
  compute:function(v){var spend=v[1]*v[2];return[["Monthly paid-work spend",spend.toFixed(2)],["Months of runway",spend?(v[0]/spend).toFixed(1):"—"]];},
  note:"Prices are shown in full before payment. Card payment opens with the payment processor — Coming Soon."},
 records:{title:"Wallet ledger notes",one:"Entry",two:"Amount / reason",status:["Credit","Debit","Refund","Pending"]},
 steps:["Subscribe and recharge wallet first","See the total bill before paid work","Approve content and payment","Review the ledger monthly"],
 links:[["home.html","My Softwares"],["integrations.html","Integrations"]],
 note:"No separate AI subscription: Branleash AI comes with every software. Payment processing is Coming Soon until the processor connects."},
"voice-webinar.html":{title:"Voice command desk",sub:"Plan voice commands, scripts and webinar sessions — speak the goal, approve the plan, get the report.",
 records:{title:"Voice sessions planned",one:"Session / command",two:"Software / audience",status:["Planned","Script ready","Coming Soon — connection","Done"]},
 steps:["Write the command in plain words","Confirm software and budget","Approve paid work by voice or tap","Read the completion report"],
 links:[["ai.html","AI Chat"],["guide.html","Guide"]],
 note:"Live voice calling and webinars connect after provider approval — Coming Soon. Command planning works now."}
}};

/* Branleash Professional Layer — sidebar guarantee, visual polish and a working
   professional workspace on every service page. Browser-local tools are labelled
   as saved on this device; nothing here sends, charges or claims a live
   connection. Prices are shown in full before payment. */
(function(){
"use strict";
var APP=window.__PRO_APP__||{}, NAV=APP.nav||[], PAGES=APP.pages||{}, SKIP=APP.skip||[];
var page=(location.pathname.split("/").pop()||"index.html").toLowerCase();
if(page==="")page="index.html";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function money(n){n=+n||0;return n.toLocaleString(undefined,{maximumFractionDigits:2});}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
var CSS=[
"body{font-family:Inter,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif!important;-webkit-font-smoothing:antialiased}",
"h1,h2{letter-spacing:-.02em;line-height:1.15}h3{letter-spacing:-.01em}",
".panel,.card,.stat{border:1px solid #e2eae5!important;box-shadow:0 6px 24px rgba(10,60,40,.07)!important}",
"input,select,textarea{border-radius:10px!important}input:focus,select:focus,textarea:focus{outline:2px solid var(--brand,#0a7d4f);outline-offset:1px;border-color:transparent!important}",
"button,.btn{transition:filter .15s,transform .15s}button:hover,.btn:hover{filter:brightness(1.06)}button:focus-visible,a:focus-visible{outline:2px solid var(--brand,#0a7d4f);outline-offset:2px}",
"table{border-collapse:collapse;width:100%}th{text-align:left;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#52655a;padding:10px 8px;border-bottom:2px solid #e2eae5}td{padding:10px 8px;border-bottom:1px solid #edf2ef;vertical-align:top}",
".sidebar{background:linear-gradient(180deg,var(--brand,#0a7d4f),#063d29)!important;box-shadow:4px 0 24px rgba(6,61,41,.18)}",
".sidebar a{border-radius:10px!important;font-size:14.5px!important}.sidebar a.active{box-shadow:0 4px 14px rgba(0,0,0,.18)}",
".pro-rail{position:fixed;inset:0 auto 0 0;width:216px;z-index:60;background:linear-gradient(180deg,var(--brand,#0a7d4f),#063d29);color:#fff;padding:20px 14px;overflow-y:auto;box-shadow:4px 0 24px rgba(6,61,41,.18)}",
".pro-rail .pb{font-weight:900;font-size:18px;text-align:center}.pro-rail .ps{font-size:11.5px;text-align:center;opacity:.85;margin:3px 0 18px}",
".pro-rail a{display:block;color:#fff;text-decoration:none;padding:10px 12px;border-radius:10px;margin:3px 0;font-size:14.5px;font-weight:600}.pro-rail a:hover{background:rgba(255,255,255,.15)}.pro-rail a.on{background:#fff;color:var(--brand,#0a7d4f)}",
"body.pro-has-rail{padding-left:216px}",
"@media(max-width:820px){.pro-rail{inset:0 0 auto 0;width:auto;height:auto;display:flex;align-items:center;gap:4px;overflow-x:auto;padding:10px}.pro-rail .pb,.pro-rail .ps{display:none}.pro-rail a{white-space:nowrap;margin:0}body.pro-has-rail{padding-left:0;padding-top:58px}}",
".pro-panel{background:#fff;border:1px solid #e2eae5;border-radius:18px;box-shadow:0 10px 32px rgba(10,60,40,.09);padding:22px;margin:20px 0;text-align:left}",
".pro-panel h2{margin:0;color:var(--brand,#0a7d4f);font-size:21px}.pro-sub{color:#52655a;margin:6px 0 4px;line-height:1.55;font-size:14.5px}",
".pro-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap}",
".pro-badge{display:inline-block;background:#e8f6ef;color:#075c3a;border:1px solid #bfe3d2;padding:4px 11px;border-radius:999px;font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}",
".pro-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:16px;margin-top:16px}",
".pro-box{border:1px solid #e6eee9;border-radius:14px;padding:16px;background:#fbfdfc}.pro-box h3{margin:0 0 10px;color:#173b2b;font-size:16px}",
".pro-box label{display:block;font-weight:700;font-size:13px;margin:10px 0 4px;color:#33473c}",
".pro-box input,.pro-box select,.pro-box textarea{width:100%;padding:10px;border:1px solid #c9d8cf;font-size:15px;background:#fff;color:#17251e;box-sizing:border-box}",
".pro-btn{display:inline-block;background:var(--brand,#0a7d4f);color:#fff;border:0;padding:10px 16px;border-radius:10px;font-weight:700;cursor:pointer;margin:10px 6px 0 0;font-size:14.5px}",
".pro-btn.ghost{background:#fff;color:var(--brand,#0a7d4f);border:1.5px solid var(--brand,#0a7d4f)}",
".pro-out{margin-top:12px;font-size:14.5px;line-height:1.6}.pro-out .r{display:flex;justify-content:space-between;gap:10px;border-bottom:1px dashed #dfe9e3;padding:5px 0}.pro-out .r b{color:#075c3a}",
".pro-item{border:1px solid #e6eee9;border-radius:11px;padding:10px 12px;margin:8px 0;background:#fff}.pro-item b{color:#173b2b}.pro-item small{color:#66796e;display:block;margin-top:2px;line-height:1.45}",
".pro-tag{display:inline-block;background:#eef4f0;color:#075c3a;border-radius:999px;padding:2px 9px;font-size:11.5px;font-weight:800;margin-left:6px}",
".pro-del{float:right;background:none;border:0;color:#b3261e;cursor:pointer;font-weight:800}",
".pro-bar{height:10px;background:#e8f0eb;border-radius:999px;overflow:hidden;margin:8px 0}.pro-bar i{display:block;height:100%;background:var(--brand,#0a7d4f);border-radius:999px;transition:width .3s}",
".pro-check{display:flex;gap:9px;align-items:flex-start;padding:7px 0;border-bottom:1px solid #f0f4f1;font-size:14.5px;line-height:1.45}.pro-check input{width:18px;height:18px;margin-top:2px;flex:none}",
".pro-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.pro-links a{text-decoration:none;font-weight:700;font-size:13.5px;color:#075c3a;background:#eef6f1;border:1px solid #d5e7dc;padding:8px 13px;border-radius:999px}.pro-links a:hover{background:#e0f0e7}",
".pro-note{margin-top:14px;background:#fff8e6;border:1px solid #f0dfae;color:#5c4a08;border-radius:12px;padding:11px 14px;font-size:13.5px;line-height:1.55}",
".pro-chart .r{display:grid;grid-template-columns:110px 1fr 70px;gap:8px;align-items:center;margin:6px 0;font-size:13.5px}.pro-chart .track{height:14px;background:#edf3ef;border-radius:6px}.pro-chart .fill{height:100%;background:var(--brand,#0a7d4f);border-radius:6px}",
"@media print{.pro-rail,.sidebar{display:none!important}body.pro-has-rail{padding:0}}"
].join("\n");
function addCSS(){var s=document.createElement("style");s.id="pro-layer-css";s.textContent=CSS;document.head.appendChild(s);}
function stripEmoji(){
  var re=/^[\s\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\uFE0F\u200D]+/u;
  document.querySelectorAll(".sidebar a,h1,h2").forEach(function(el){
    if(el.closest(".pro-panel"))return;
    el.childNodes.forEach(function(n){if(n.nodeType===3&&re.test(n.textContent))n.textContent=n.textContent.replace(re,"");});
  });
}
function ensureRail(){
  if(SKIP.indexOf(page)>=0)return;
  if(document.querySelector(".sidebar,.pro-rail,.drawer"))return;
  var nav=document.createElement("nav");nav.className="pro-rail";nav.setAttribute("aria-label",APP.name+" menu");
  nav.innerHTML='<div class="pb">'+esc(APP.brand)+'</div><div class="ps">'+esc(APP.tagline)+'</div>'+
    NAV.map(function(l){return '<a href="/'+l[0]+'"'+(l[0]===page?' class="on"':'')+'>'+esc(l[1])+"</a>";}).join("");
  document.body.appendChild(nav);document.body.classList.add("pro-has-rail");
}
function download(name,text){
  var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/csv"}));a.download=name;a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
}
function csvCell(s){return '"'+String(s==null?"":s).replace(/"/g,'""')+'"';}
function buildPanel(cfg){
  var key="pro:"+APP.id+":"+page;
  var sec=document.createElement("section");sec.className="pro-panel";sec.id="pro-workspace";
  var toolHtml="";
  if(cfg.calc){
    toolHtml='<div class="pro-box"><h3>'+esc(cfg.calc.title)+'</h3>'+
      cfg.calc.fields.map(function(f,i){return '<label>'+esc(f[0])+'</label><input type="number" step="any" min="0" data-f="'+i+'" value="'+f[1]+'">';}).join("")+
      '<div class="pro-out" data-out></div>'+(cfg.calc.note?'<p class="pro-sub">'+esc(cfg.calc.note)+"</p>":"")+"</div>";
  }
  if(cfg.analyze){
    toolHtml='<div class="pro-box"><h3>'+esc(cfg.analyze.title)+'</h3><p class="pro-sub">'+esc(cfg.analyze.hint)+'</p>'+
      '<textarea rows="6" data-an placeholder="'+esc(cfg.analyze.ph)+'"></textarea>'+
      '<button class="pro-btn" data-anbtn>Analyse</button><button class="pro-btn ghost" data-anexp>Export clean CSV</button>'+
      '<div class="pro-out" data-anout></div></div>';
  }
  var rec=cfg.records||{title:"Work records",one:"Title",two:"Detail",status:["Open","In progress","Done"]};
  var recHtml='<div class="pro-box"><h3>'+esc(rec.title)+'</h3>'+
    '<label>'+esc(rec.one)+'</label><input data-r1 placeholder="'+esc(rec.ph1||"")+'">'+
    '<label>'+esc(rec.two)+'</label><input data-r2 placeholder="'+esc(rec.ph2||"")+'">'+
    '<label>Status</label><select data-rs>'+rec.status.map(function(s){return "<option>"+esc(s)+"</option>";}).join("")+"</select>"+
    '<button class="pro-btn" data-add>Add record</button><button class="pro-btn ghost" data-exp>Export CSV</button>'+
    '<label>Search records</label><input data-search placeholder="Type to filter…"><div data-list></div>'+
    '<p class="pro-sub">Saved on this device. Export CSV for your own backup or team.</p></div>';
  var steps=cfg.steps||["Review this service","Complete the main task","Check the result","Export or share the report"];
  var checkHtml='<div class="pro-box"><h3>Professional workflow</h3><div class="pro-bar"><i data-prog style="width:0%"></i></div><div data-progt class="pro-sub"></div>'+
    steps.map(function(s,i){return '<label class="pro-check"><input type="checkbox" data-step="'+i+'"><span>'+esc(s)+"</span></label>";}).join("")+"</div>";
  sec.innerHTML='<div class="pro-head"><div><span class="pro-badge">Professional workspace</span><h2 style="margin-top:8px">'+esc(cfg.title)+'</h2><p class="pro-sub">'+esc(cfg.sub)+'</p></div>'+
    '<button class="pro-btn ghost" data-toggle>Collapse</button></div>'+
    '<div data-body><div class="pro-grid">'+toolHtml+recHtml+checkHtml+"</div>"+
    (cfg.links?'<div class="pro-links">'+cfg.links.map(function(l){return '<a href="/'+l[0]+'">'+esc(l[1])+" →</a>";}).join("")+"</div>":"")+
    (cfg.note?'<div class="pro-note">'+esc(cfg.note)+"</div>":"")+"</div>";
  /* toggle */
  sec.querySelector("[data-toggle]").onclick=function(){var b=sec.querySelector("[data-body]");var open=b.style.display!=="none";b.style.display=open?"none":"";this.textContent=open?"Expand":"Collapse";};
  /* calculator */
  if(cfg.calc){
    var inputs=sec.querySelectorAll("[data-f]"),out=sec.querySelector("[data-out]");
    var run=function(){var v=[].map.call(inputs,function(i){return +i.value||0;});
      try{out.innerHTML=cfg.calc.compute(v).map(function(r){return '<div class="r"><span>'+esc(r[0])+"</span><b>"+esc(r[1])+"</b></div>";}).join("");}
      catch(e){out.textContent="Enter valid numbers.";}};
    inputs.forEach(function(i){i.addEventListener("input",run);});run();
  }
  /* analyser */
  if(cfg.analyze){
    var ta=sec.querySelector("[data-an]"),ao=sec.querySelector("[data-anout]"),clean=[];
    sec.querySelector("[data-anbtn]").onclick=function(){
      var lines=ta.value.split(/\r?\n/).map(function(s){return s.trim();}).filter(Boolean);
      var seen={},dup=0,phones=0,emails=0,chart=[];
      clean=[];
      lines.forEach(function(l){
        var k=l.toLowerCase();if(seen[k]){dup++;return;}seen[k]=1;clean.push(l);
        var digits=l.replace(/\D/g,"");if(digits.length>=10&&digits.length<=15)phones++;
        if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l.split(",")[0].trim()))emails++;
        var m=l.match(/^(.+?)[,\t]\s*(-?[\d.]+)\s*$/);if(m&&Math.abs(+m[2])<1e9)chart.push([m[1].trim(),+m[2]]);
      });
      var html='<div class="r"><span>Total lines</span><b>'+lines.length+'</b></div>'+
        '<div class="r"><span>Unique records</span><b>'+clean.length+'</b></div>'+
        '<div class="r"><span>Duplicates removed</span><b>'+dup+'</b></div>'+
        '<div class="r"><span>Valid-looking phone numbers</span><b>'+phones+'</b></div>'+
        '<div class="r"><span>Valid-looking emails</span><b>'+emails+'</b></div>';
      if(chart.length>1){var mx=Math.max.apply(null,chart.map(function(c){return Math.abs(c[1]);}))||1;
        html+='<div class="pro-chart" style="margin-top:10px">'+chart.slice(0,12).map(function(c){
          return '<div class="r"><span>'+esc(c[0])+'</span><span class="track"><span class="fill" style="display:block;width:'+Math.round(Math.abs(c[1])/mx*100)+'%"></span></span><b>'+money(c[1])+"</b></div>";}).join("")+"</div>";}
      ao.innerHTML=html||"Paste data first.";
    };
    sec.querySelector("[data-anexp]").onclick=function(){
      if(!clean.length){ao.textContent="Analyse first, then export.";return;}
      download(APP.id+"-"+page.replace(".html","")+"-clean.csv",clean.map(csvCell).join("\n"));};
  }
  /* records */
  var rows=store(key+":rows")||[],list=sec.querySelector("[data-list]"),search=sec.querySelector("[data-search]");
  function render(){
    var q=(search.value||"").toLowerCase();
    var show=rows.filter(function(r){return !q||(r.a+" "+r.b+" "+r.s).toLowerCase().indexOf(q)>=0;});
    list.innerHTML=show.length?show.map(function(r){
      return '<div class="pro-item"><button class="pro-del" data-del="'+r.id+'" title="Delete">✕</button><b>'+esc(r.a)+'</b><span class="pro-tag">'+esc(r.s)+"</span><small>"+esc(r.b)+"<br>"+esc(r.d)+"</small></div>";
    }).join(""):'<p class="pro-sub">No records yet. Add your first one above.</p>';
    list.querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){
      rows=rows.filter(function(r){return String(r.id)!==b.getAttribute("data-del");});store(key+":rows",rows);render();};});
  }
  sec.querySelector("[data-add]").onclick=function(){
    var a=sec.querySelector("[data-r1]").value.trim(),b=sec.querySelector("[data-r2]").value.trim();
    if(!a){sec.querySelector("[data-r1]").focus();return;}
    rows.unshift({id:Date.now(),a:a,b:b,s:sec.querySelector("[data-rs]").value,d:new Date().toLocaleString()});
    store(key+":rows",rows);sec.querySelector("[data-r1]").value="";sec.querySelector("[data-r2]").value="";render();
  };
  sec.querySelector("[data-exp]").onclick=function(){
    download(APP.id+"-"+page.replace(".html","")+"-records.csv",
      [rec.one,rec.two,"Status","Saved"].map(csvCell).join(",")+"\n"+
      rows.map(function(r){return [r.a,r.b,r.s,r.d].map(csvCell).join(",");}).join("\n"));};
  search.addEventListener("input",render);render();
  /* checklist */
  var done=store(key+":steps")||{},boxes=sec.querySelectorAll("[data-step]");
  function prog(){var n=0;boxes.forEach(function(b){if(b.checked)n++;});
    sec.querySelector("[data-prog]").style.width=(boxes.length?Math.round(n/boxes.length*100):0)+"%";
    sec.querySelector("[data-progt]").textContent=n+" of "+boxes.length+" steps complete";}
  boxes.forEach(function(b){b.checked=!!done[b.getAttribute("data-step")];
    b.onchange=function(){done[b.getAttribute("data-step")]=b.checked;store(key+":steps",done);prog();};});
  prog();
  return sec;
}
function insertPanel(){
  if(SKIP.indexOf(page)>=0||document.getElementById("pro-workspace"))return;
  var cfg=PAGES[page];
  if(!cfg){
    var h=document.querySelector("h1");
    cfg={title:(h?h.textContent.replace(/^[^A-Za-z]+/,"").trim():"Workspace")+" — professional workspace",
      sub:"Plan the work, keep records, follow the workflow and export a clean CSV report.",
      records:{title:"Work records",one:"Title",two:"Detail / owner",status:["Open","In progress","Done"]}};
  }
  var panel=buildPanel(cfg);
  var main=document.querySelector(".main,main,.wrap")||document.body;
  if(APP.id==="ai"||page==="dashboard.html"||page==="index.html"){main.appendChild(panel);return;}
  var anchor=main.querySelector(".topbar,.top");
  if(anchor&&anchor.parentNode===main)main.insertBefore(panel,anchor.nextSibling);
  else if(main.firstChild)main.insertBefore(panel,main.firstChild.nextSibling);
  else main.appendChild(panel);
}
function init(){addCSS();ensureRail();insertPanel();setTimeout(stripEmoji,700);setTimeout(ensureRail,1200);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(init,250);});
else setTimeout(init,250);
})();


/* ===== v27 audit patch (all pages): fixed palette / no colour animation,
   correct Hub landing links, Urdu Nastaliq + translation of guide/steps/cards,
   contrast, emoji UI icons -> inline SVG, header wrap, clean pricing notes.
   User chat/record content is never rewritten. ===== */
(function(){
"use strict";
var HUB=[
 ["SCMS","Social & Marketing","https://marketing-outreach-lac.vercel.app"],
 ["SCCMS","Content Creation","https://sccms-one.vercel.app"],
 ["GADMS","Game App Development & Management","https://gadms.vercel.app"],
 ["BMS","Business Management","https://bms-one-delta.vercel.app"],
 ["CMS","Customer Management","https://cms-sigma-indol.vercel.app"],
 ["Branleash AI","Business, On Your Command","https://branleash-ai.vercel.app"]];
window.BranleashHubLinks=HUB;
function lang(){try{return localStorage.getItem("branleash_lang")||"en"}catch(e){return "en"}}
/* ---- style layer (also covers ai.html, which has no shared stylesheet) ---- */
function addStyle(){
 if(document.getElementById("bl-v27-css"))return;
 var l=document.createElement("link");l.rel="stylesheet";
 l.href="https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600;700&display=swap";
 document.head.appendChild(l);
 var s=document.createElement("style");s.id="bl-v27-css";
 s.textContent=[
 "html{scroll-behavior:auto!important}",
 "*,*::before,*::after{animation:none!important;transition:none!important}",
 ".thinking .orb{background:#065f3c!important}",
 ".pro-rail,.sidebar{background:#043d27!important}",
 ".topbar,.topin,.nav,.bl-topactions,.composer-bar,.plan .row,.int-row{flex-wrap:wrap!important}",
 ".topin{row-gap:8px}.nav{row-gap:4px}.nav a{white-space:nowrap}",
 ".muted,.card span,.int-desc,.int-note,.int-status,.footer,.pro-sub{color:#33473c!important}",
 "body.dark .muted,body.dark .card span,body.dark .int-desc,body.dark .int-note,body.dark .int-status,body.dark .footer,body.dark .pro-sub{color:#d3ddd6!important}",
 ".badge.lock{background:#fdeec3!important;color:#5c3d00!important}.badge.free{background:#dbe7ff!important;color:#173a75!important}",
 "body.dark .badge.lock{background:#3a2f14!important;color:#ffe08a!important}body.dark .badge.free{background:#1c2a4a!important;color:#bcd3ff!important}",
 ".pro-item small{color:#43564b!important}body.dark .pro-item small{color:#d3ddd6!important}",
 ".pro-panel{background:var(--card,#fff)!important;color:var(--ink,#101a14)!important}",
 "body.dark .pro-panel,body.dark .pro-box,body.dark .pro-item{background:#222825!important;color:#f2f6f3!important;border-color:#46524b!important}",
 "body.dark .pro-box h3,body.dark .pro-item b,body.dark .pro-panel h2{color:#f2f6f3!important}",
 "body.dark .pro-box label{color:#d3ddd6!important}",
 ".bl-ic{display:inline-flex;align-items:center;justify-content:center;width:1.15em;height:1.15em;vertical-align:-0.18em;flex:none;color:#065f3c}",
 ".bl-ic svg{width:100%;height:100%;display:block}",
 ".card .ic .bl-ic,.int-ic .bl-ic,.approw .ic .bl-ic{width:32px;height:32px}",
 ".hero .bl-ic,.btn .bl-ic,.pill .bl-ic,.side .bl-ic,.pro-rail .bl-ic{color:inherit}",
 "body.dark .bl-ic{color:#8fe8bc}body.dark .hero .bl-ic,body.dark .btn .bl-ic{color:inherit}",
 ".bl-hub{background:var(--card,#fff);border:1px solid var(--line,#cfddd3);border-radius:18px;padding:22px;margin:22px 0;color:var(--ink,#101a14)}",
 ".bl-hub h2{margin:0 0 6px}.bl-hub p{color:#33473c;line-height:1.7;margin:0 0 14px}",
 "body.dark .bl-hub p{color:#d3ddd6}",
 ".bl-hub-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}",
 ".bl-hub a{display:flex;flex-direction:column;gap:4px;border:1px solid var(--line,#cfddd3);border-radius:14px;padding:14px;text-decoration:none;color:inherit;min-width:0}",
 ".bl-hub a span{color:#33473c;font-size:13.5px;line-height:1.5;overflow-wrap:anywhere}body.dark .bl-hub a span{color:#d3ddd6}",
 ".price-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin:16px 0}",
 ".price-card{background:var(--card,#fff);border:1px solid var(--line,#cfddd3);border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:6px}",
 ".per-msg{border-top:1px solid var(--line,#cfddd3);margin-top:16px;padding-top:14px}",
 "html[lang='ur'] body,html[dir='rtl'] body{font-family:'Noto Nastaliq Urdu','Noto Naskh Arabic',system-ui,sans-serif!important}",
 "html[dir='rtl'] body{line-height:2;text-align:start}",
 "html[dir='rtl'] h1,html[dir='rtl'] h2,html[dir='rtl'] h3,html[dir='rtl'] h4{line-height:1.9!important;letter-spacing:0!important}",
 "html[dir='rtl'] p,html[dir='rtl'] li,html[dir='rtl'] .muted,html[dir='rtl'] .card span,html[dir='rtl'] .int-desc,html[dir='rtl'] .pro-sub{line-height:2.05!important}",
 "html[dir='rtl'] th,html[dir='rtl'] td{text-align:start!important}",
 "html[dir='rtl'] ol,html[dir='rtl'] ul{padding-left:0!important;padding-right:24px!important}",
 "html[dir='rtl'] input[type='email'],html[dir='rtl'] input[type='password'],html[dir='rtl'] input[type='url']{direction:ltr;text-align:left}",
 "html[dir='rtl'] .plan-price{direction:ltr;unicode-bidi:isolate}",
 "html[dir='rtl'] .btn,html[dir='rtl'] .badge,html[dir='rtl'] .pill{line-height:1.9}",
 "html[dir='rtl'] .side{border-left:1px solid var(--line,#e6ebe8)}",
 ".wrap{padding-bottom:120px}.footer{padding-bottom:96px}",
 "@media(max-width:820px){.nav{width:100%;overflow-x:auto;flex-wrap:nowrap!important;padding-bottom:4px}.wrap{padding-bottom:130px}}"
 ].join("\n");
 document.head.appendChild(s);
}
/* ---- SVG icons ---- */
var P={
 plug:'<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v5"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
 mega:'<path d="M3 11v3l4 1 2 6h2l-1.6-5.4L21 19V5L7 9H3v2zM7 9v7"/>',
 film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 10h4M3 14h4M17 10h4M17 14h4"/>',
 game:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v4M5 13h4M16 11h.01M19 14h.01"/>',
 building:'<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5M16 5a3.5 3.5 0 0 1 0 7M21 20c0-2.8-1.9-4.4-4.5-4.8"/>',
 crown:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-1.6 10H4.6L3 8zM5 21h14"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/>',
 download:'<path d="M12 3v12M6 10l6 6 6-6M4 21h16"/>',
 lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/>',
 x:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
 warn:'<path d="M12 4L2.5 20h19L12 4zM12 10v5M12 18h.01"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
 receipt:'<path d="M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21V3zM9 8h6M9 12h6"/>',
 wallet:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 15h.01"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
 eye:'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 eyeoff:'<path d="M4 4l16 16M9.9 5.2A9.5 9.5 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 3.7M6 8A16 16 0 0 0 2 12s3.5 7 10 7c1.5 0 2.9-.4 4.1-1"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 key:'<circle cx="8" cy="15" r="4.5"/><path d="M11.5 11.5L21 2M16 7l3 3M13.5 9.5l2 2"/>',
 folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/>',
 cpu:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3"/>',
 edit:'<path d="M17 3l4 4L8 20l-5 1 1-5L17 3z"/>',
 book:'<path d="M5 3h14v18H5zM5 3v18M9 7h6"/>',
 palette:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1" fill="currentColor"/><circle cx="12" cy="7.5" r="1" fill="currentColor"/><circle cx="16" cy="10" r="1" fill="currentColor"/><path d="M12 21c4 0 2-4 5-4h2"/>',
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 4 10.5c-.7.6-1 1.2-1 2.5H9c0-1.3-.3-1.9-1-2.5A6 6 0 0 1 12 3z"/>',
 send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
 rocket:'<path d="M12 15c5-4 7-9 7-12-3 0-8 2-12 7l-3 7 7-3M9 12l3 3M5 19c-1 1-1.5 2-1.5 2s1-.5 2-1.5"/>',
 thumb:'<path d="M7 11v9H4v-9h3zM7 11l4-7c1.5 0 2.5 1 2.5 2.5L13 10h7l-1.2 8H7"/>',
 thumbd:'<path d="M17 13V4h3v9h-3zM17 13l-4 7c-1.5 0-2.5-1-2.5-2.5L11 14H4l1.2-8H17"/>',
 pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 clip:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4a3 3 0 0 1 6 0M9 11h6M9 15h6"/>',
 zap:'<path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/>',
 msg:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/>',
 image:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>',
 moon:'<path d="M20 14A8.5 8.5 0 1 1 10 4a7 7 0 0 0 10 10z"/>',
 link:'<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7L12.5 18.5"/>',
 puzzle:'<path d="M9 4h6v3a2 2 0 1 0 4 0h1v6h-3a2 2 0 1 0 0 4h3v3H9v-3a2 2 0 1 0-4 0H4v-6h3a2 2 0 1 0 0-4H4V4h5z"/>',
 ban:'<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',
 hex:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/>',
 dot:'<circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/>',
 music:'<path d="M9 18V6l10-2v11M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM19 15a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>',
 phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
 brief:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 6 0v2M3 13h18"/>',
 plane:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>',
 camera:'<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>',
 shield:'<path d="M12 3l8 3v6c0 4.5-3.2 7.7-8 9-4.8-1.3-8-4.5-8-9V6l8-3zM9 12l2 2 4-4"/>',
 calc:'<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>',
 stop:'<circle cx="12" cy="12" r="9"/><rect x="9" y="9" width="6" height="6"/>',
 volume:'<path d="M4 10v4h4l5 5V5L8 10H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
 file:'<path d="M7 3h7l4 4v14H7V3zM14 3v4h4"/>',
 attach:'<path d="M20 12l-8.5 8.5a5.5 5.5 0 0 1-7.8-7.8L12 4.4a3.7 3.7 0 0 1 5.2 5.2l-8.2 8.2a1.8 1.8 0 0 1-2.6-2.6l7.4-7.4"/>',
 write:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
 flag:'<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 brain:'<path d="M9 4a3 3 0 0 0-3 3c-1.7.5-3 2-3 4a4 4 0 0 0 2 3.5A4 4 0 0 0 9 20V4zM15 4a3 3 0 0 1 3 3c1.7.5 3 2 3 4a4 4 0 0 1-2 3.5A4 4 0 0 1 15 20V4zM12 4v16"/>'
};
var EM={
 "🔌":"plug","✨":"spark","⬢":"hex","⬇":"download","🔒":"lock","✏️":"edit","👑":"crown","🔐":"lock",
 "🌐":"globe","📣":"mega","🎤":"mic","🤖":"cpu","🔊":"volume","⚠️":"warn","👁":"eye","🗂️":"folder",
 "💡":"bulb","🎨":"palette","📖":"book","📨":"send","💳":"card","🚀":"rocket","🙈":"eyeoff","👍":"thumb",
 "✅":"check","❌":"x","✕":"x","✖️":"x","📊":"chart","🧾":"receipt","🎬":"film","🎮":"game","🤝":"users",
 "👛":"wallet","📌":"pin","🏢":"building","🔑":"key","🚫":"ban","📋":"clip","⚡":"zap","💬":"msg",
 "📁":"folder","🖼️":"image","🔬":"search","☀️":"sun","🌙":"moon","📧":"mail","🔗":"link","🧩":"puzzle",
 "🟢":"dot","🔷":"hex","🟠":"dot","🔎":"search","🟣":"dot","🐋":"dot","📘":"book","📸":"camera",
 "✉️":"mail","🎵":"music","💼":"brief","🪟":"hex","✈️":"plane","📱":"phone","🧵":"msg","👻":"dot",
 "🟩":"dot","🔍":"search","🧠":"brain","📴":"ban","☰":"menu","🏁":"flag","🕹️":"game","📎":"attach",
 "✍️":"write","👎":"thumbd","🆓":"check","💲":"card","🧮":"calc","🛑":"stop","🔈":"volume","📄":"file",
 "✓":"check","⚠":"warn","🛡️":"shield","🛡":"shield"};
function svg(name){
 return '<span class="bl-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+(P[name]||P.dot)+'</svg></span>';
}
var EMRE=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]\uFE0F?/gu;
function skipEl(el){
 return !el||el.closest("script,style,textarea,code,pre,.bubble,.msg,[data-user],.pro-item b,.pro-item small,input,select,option");
}
function iconize(root){
 if(!root||!document.body)return;
 var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
   if(!EMRE.test(n.nodeValue)){EMRE.lastIndex=0;return NodeFilter.FILTER_REJECT}
   EMRE.lastIndex=0;
   return skipEl(n.parentElement)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;
 }});
 var nodes=[],n;while((n=walker.nextNode()))nodes.push(n);
 nodes.forEach(function(node){
   var frag=document.createDocumentFragment(),last=0,m,text=node.nodeValue;
   EMRE.lastIndex=0;
   while((m=EMRE.exec(text))){
     if(m.index>last)frag.appendChild(document.createTextNode(text.slice(last,m.index)));
     var name=EM[m[0]]||EM[m[0].replace(/\uFE0F$/,"")]||null;
     if(name){var t=document.createElement("template");t.innerHTML=svg(name);frag.appendChild(t.content);}
     last=m.index+m[0].length;
   }
   if(last<text.length)frag.appendChild(document.createTextNode(text.slice(last)));
   if(node.parentNode)node.parentNode.replaceChild(frag,node);
 });
}
/* ---- Urdu dictionary: pro workspace, steps, cards, hardcoded headings ---- */
var UR={
 "My Softwares":"میرے سافٹ ویئر","Branleash AI Chat":"Branleash AI چیٹ","Integrations":"انٹیگریشنز",
 "AI Knowledge":"AI معلومات","One Subscription":"ایک سبسکرپشن","Guide":"رہنما","Voice & Webinar":"وائس اور ویبینار",
 "Trust & Pricing":"اعتماد اور قیمتیں","Professional workspace":"پیشہ ورانہ ورک اسپیس","Collapse":"بند کریں","Expand":"کھولیں",
 "Professional workflow":"پیشہ ورانہ طریقۂ کار","Status":"حالت","Add record":"ریکارڈ شامل کریں","Export CSV":"CSV برآمد کریں",
 "Search records":"ریکارڈ تلاش کریں","Type to filter…":"چھانٹنے کے لیے لکھیں…",
 "Saved on this device. Export CSV for your own backup or team.":"اس ڈیوائس پر محفوظ ہے۔ اپنے بیک اپ یا ٹیم کے لیے CSV برآمد کریں۔",
 "No records yet. Add your first one above.":"ابھی کوئی ریکارڈ نہیں۔ اوپر پہلا ریکارڈ شامل کریں۔",
 "Enter valid numbers.":"درست اعداد لکھیں۔","Work records":"کام کے ریکارڈ","Title":"عنوان","Detail":"تفصیل",
 "Open":"کھلا","In progress":"جاری ہے","Done":"مکمل","Saved":"محفوظ","AI work desk":"AI کام کی میز",
 "Prompt library, usage estimate and work log around your chat — commands stay accountable, paid work always approved first.":"آپ کی چیٹ کے ساتھ پرامپٹ لائبریری، استعمال کا اندازہ اور کام کا ریکارڈ — ہر کمانڈ کا حساب رہے گا، ادا شدہ کام ہمیشہ پہلے منظوری سے ہوگا۔",
 "Usage estimator":"استعمال کا اندازہ","Commands planned this month":"اس مہینے کی منصوبہ بند کمانڈز",
 "Average credits per command (your setting)":"فی کمانڈ اوسط کریڈٹس (آپ کی ترتیب)","Wallet balance (credits)":"والیٹ بیلنس (کریڈٹس)",
 "Credits needed":"درکار کریڈٹس","Wallet after month":"مہینے کے بعد والیٹ","Balance covers the plan":"بیلنس منصوبے کے لیے کافی ہے",
 "Top up before heavy work":"بڑے کام سے پہلے بیلنس بڑھائیں",
 "Credit rates are shown for approval before paid work runs. The total bill is shown for approval before paid work runs.":"ادا شدہ کام شروع ہونے سے پہلے کل بل منظوری کے لیے دکھایا جاتا ہے۔",
 "Prompt library and work log":"پرامپٹ لائبریری اور کام کا ریکارڈ","Prompt / task":"پرامپٹ / کام","Software / result":"سافٹ ویئر / نتیجہ",
 "Saved prompt":"محفوظ پرامپٹ","Running":"چل رہا ہے","Awaiting approval":"منظوری کا منتظر",
 "Give one clear command with the goal":"مقصد کے ساتھ ایک واضح کمانڈ دیں","Review the plan and total bill":"منصوبہ اور کل بل دیکھیں",
 "Approve paid work before it runs":"ادا شدہ کام شروع ہونے سے پہلے منظور کریں","Read the completion report":"تکمیل کی رپورٹ پڑھیں",
 "Save good prompts for reuse":"اچھے پرامپٹس دوبارہ استعمال کے لیے محفوظ کریں",
 "Branleash AI operates only your open, subscribed softwares and connected channels. Locked features stay locked; unconnected channels are Coming Soon.":"Branleash AI صرف آپ کے کھلے، سبسکرائب شدہ سافٹ ویئر اور منسلک چینلز چلاتا ہے۔ لاک شدہ فیچرز لاک رہتے ہیں؛ غیر منسلک چینلز جلد آ رہے ہیں۔",
 "Software command desk":"سافٹ ویئر کمانڈ میز","All five softwares, their access state and your next actions in one professional board.":"پانچوں سافٹ ویئر، ان کی رسائی کی حالت اور آپ کے اگلے اقدامات ایک ہی پیشہ ورانہ بورڈ پر۔",
 "Software access and actions":"سافٹ ویئر رسائی اور اقدامات","Software":"سافٹ ویئر","Status / next action":"حالت / اگلا اقدام",
 "Locked — subscribe":"لاک شدہ — سبسکرائب کریں","Trial":"ٹرائل","Action needed":"اقدام درکار ہے",
 "Open the software you need":"جو سافٹ ویئر چاہیے وہ کھولیں","Clear pending approvals":"زیر التوا منظوریاں مکمل کریں",
 "Check wallet before paid work":"ادا شدہ کام سے پہلے والیٹ دیکھیں","Connect channels once in Integrations":"چینلز ایک بار انٹیگریشنز میں جوڑیں",
 "AI Chat":"AI چیٹ","Subscription":"سبسکرپشن",
 "One-window connection centre":"ایک ونڈو کنکشن مرکز",
 "Connect AI engines and channels once here — they then work across SCMS, SCCMS, GADMS, BMS and CMS. Status is always honest.":"AI انجن اور چینلز یہاں ایک بار جوڑیں — پھر وہ SCMS، SCCMS، GADMS، BMS اور CMS میں کام کریں گے۔ حالت ہمیشہ سچی دکھائی جاتی ہے۔",
 "Connection register":"کنکشن ریکارڈ","Engine / channel":"انجن / چینل","Account / next step":"اکاؤنٹ / اگلا قدم",
 "Connected":"منسلک","Sandbox / testing":"سینڈ باکس / آزمائش","Coming Soon":"جلد آ رہا ہے","Needs attention":"توجہ درکار ہے",
 "Generate your key here, never share it in chat":"اپنی کی یہیں بنائیں، چیٹ میں کبھی نہ بانٹیں",
 "Connect your AI engine or channel":"اپنا AI انجن یا چینل جوڑیں","Run a small read-only test first":"پہلے چھوٹی سی صرف پڑھنے والی آزمائش کریں",
 "Approve paid work before it executes":"ادا شدہ کام چلنے سے پہلے منظور کریں","Rotate the key if it is ever exposed":"کی کبھی ظاہر ہو جائے تو اسے بدل دیں",
 "WhatsApp live sending waits for Meta business verification after company registration. MCP access is read, draft and approval — no silent sending or spending.":"WhatsApp لائیو بھیجنا کمپنی رجسٹریشن کے بعد Meta کاروباری تصدیق کا منتظر ہے۔ MCP رسائی صرف پڑھنا، مسودہ اور منظوری ہے — خاموش بھیجنا یا خرچ کرنا نہیں۔",
 "Knowledge desk":"معلومات کی میز","What Branleash AI knows about every software and feature — saved answers your team can reuse.":"Branleash AI ہر سافٹ ویئر اور فیچر کے بارے میں جو جانتا ہے — محفوظ جوابات جو آپ کی ٹیم دوبارہ استعمال کر سکتی ہے۔",
 "Saved knowledge notes":"محفوظ معلومات نوٹس","Question / topic":"سوال / موضوع","Answer / software":"جواب / سافٹ ویئر",
 "Needs update":"اپ ڈیٹ درکار ہے","Shared with team":"ٹیم کے ساتھ بانٹا گیا",
 "Ask in your own language":"اپنی زبان میں پوچھیں","Check the answer against the guide":"جواب رہنما سے ملا کر دیکھیں",
 "Save reusable answers":"دوبارہ استعمال کے جوابات محفوظ کریں","Update notes when features change":"فیچرز بدلیں تو نوٹس اپ ڈیٹ کریں",
 "Guide desk":"رہنما میز","Learn one workflow at a time and tick it off — onboarding without overwhelm, in your selected language.":"ایک وقت میں ایک طریقہ سیکھیں اور نشان لگائیں — آپ کی منتخب زبان میں، بغیر بوجھ کے آغاز۔",
 "Learning progress":"سیکھنے کی پیش رفت","Topic":"موضوع","Software / note":"سافٹ ویئر / نوٹ",
 "To learn":"سیکھنا ہے","Learning":"سیکھ رہے ہیں","Teach team":"ٹیم کو سکھائیں",
 "Start with Integrations":"انٹیگریشنز سے شروع کریں","Connect one channel and test it":"ایک چینل جوڑ کر آزمائیں",
 "Give your first command":"اپنی پہلی کمانڈ دیں","Approve a small paid task":"چھوٹا ادا شدہ کام منظور کریں","Review the report":"رپورٹ دیکھیں",
 "One subscription desk":"ایک سبسکرپشن میز","One subscription opens Branleash AI with your softwares; prepaid wallet covers paid work, approved before it runs.":"ایک سبسکرپشن آپ کے سافٹ ویئر کے ساتھ Branleash AI کھولتی ہے؛ پیشگی والیٹ ادا شدہ کام کا خرچ پورا کرتا ہے، جو چلنے سے پہلے منظور ہوتا ہے۔",
 "Wallet runway calculator":"والیٹ مدت کا حساب","Wallet balance":"والیٹ بیلنس","Planned paid tasks / month":"منصوبہ بند ادا شدہ کام / مہینہ",
 "Average cost per task (your setting)":"فی کام اوسط خرچ (آپ کی ترتیب)","Monthly paid-work spend":"ماہانہ ادا شدہ کام کا خرچ",
 "Months of runway":"کتنے مہینے چلے گا","Prices are shown in full before payment. Card payment opens with the payment processor — Coming Soon.":"قیمتیں ادائیگی سے پہلے پوری دکھائی جاتی ہیں۔ کارڈ ادائیگی پیمنٹ پروسیسر کے ساتھ کھلے گی — جلد آ رہی ہے۔",
 "Wallet ledger notes":"والیٹ کھاتہ نوٹس","Entry":"اندراج","Amount / reason":"رقم / وجہ",
 "Credit":"کریڈٹ","Debit":"ڈیبٹ","Refund":"واپسی","Pending":"زیر التوا",
 "Subscribe and recharge wallet first":"پہلے سبسکرائب کریں اور والیٹ بھریں","See the total bill before paid work":"ادا شدہ کام سے پہلے کل بل دیکھیں",
 "Approve content and payment":"مواد اور ادائیگی منظور کریں","Review the ledger monthly":"کھاتہ ہر مہینے دیکھیں",
 "No separate AI subscription: Branleash AI comes with every software. Payment processing is Coming Soon until the processor connects.":"الگ AI سبسکرپشن نہیں: Branleash AI ہر سافٹ ویئر کے ساتھ آتا ہے۔ پروسیسر جڑنے تک ادائیگی جلد آ رہی ہے۔",
 "Voice command desk":"وائس کمانڈ میز","Plan voice commands, scripts and webinar sessions — speak the goal, approve the plan, get the report.":"وائس کمانڈز، اسکرپٹس اور ویبینار سیشنز کا منصوبہ بنائیں — مقصد بولیں، منصوبہ منظور کریں، رپورٹ لیں۔",
 "Voice sessions planned":"منصوبہ بند وائس سیشنز","Session / command":"سیشن / کمانڈ","Software / audience":"سافٹ ویئر / سامعین",
 "Planned":"منصوبہ بند","Script ready":"اسکرپٹ تیار","Coming Soon — connection":"جلد آ رہا ہے — کنکشن",
 "Write the command in plain words":"کمانڈ سادہ الفاظ میں لکھیں","Confirm software and budget":"سافٹ ویئر اور بجٹ کی تصدیق کریں",
 "Approve paid work by voice or tap":"ادا شدہ کام آواز یا ٹیپ سے منظور کریں","Read the completion report":"تکمیل کی رپورٹ پڑھیں",
 "Live voice calling and webinars connect after provider approval — Coming Soon. Command planning works now.":"لائیو وائس کال اور ویبینار فراہم کنندہ کی منظوری کے بعد جڑیں گے — جلد آ رہے ہیں۔ کمانڈ منصوبہ بندی ابھی کام کرتی ہے۔",
 "All 5 softwares":"پانچوں سافٹ ویئر","Base Pack":"بیس پیک","Advance Pack":"ایڈوانس پیک","Pro Pack":"پرو پیک",
 "/ month":"/ مہینہ",
 "All five softwares for one business. Core tools, complementary Branleash AI, unlimited team users.":"ایک کاروبار کے لیے پانچوں سافٹ ویئر۔ بنیادی ٹولز، اضافی Branleash AI، لامحدود ٹیم صارفین۔",
 "Everything in Base, plus automation, segmentation, templates and per-channel dashboards.":"بیس کی ہر چیز، ساتھ آٹومیشن، تقسیم، ٹیمپلیٹس اور ہر چینل کے ڈیش بورڈ۔",
 "Everything in Advance, plus full AI (24/7 chatbot, sales qualification), API / webhooks and priority tools.":"ایڈوانس کی ہر چیز، ساتھ مکمل AI (24/7 چیٹ بوٹ، فروخت کی اہلیت)، API / ویب ہکس اور ترجیحی ٹولز۔",
 "Social & Marketing":"سوشل اور مارکیٹنگ","Content Creation":"مواد سازی","Game App Development & Management":"گیم ایپ تیاری اور انتظام",
 "Business Management":"کاروباری انتظام","Customer Management":"کسٹمر انتظام",
 "14-day trial":"14 دن کا ٹرائل","Campaign calculation":"مہم کا حساب","Planner preview":"منصوبہ ساز کا پیش منظر","Guide & AI drafting":"رہنما اور AI مسودہ سازی",
 "Free templates":"مفت ٹیمپلیٹس","Design studio":"ڈیزائن اسٹوڈیو","Video editor (browser)":"ویڈیو ایڈیٹر (براؤزر)","Export PNG / MP4":"PNG / MP4 برآمد کریں",
 "Playable templates":"کھیلنے کے قابل ٹیمپلیٹس","Character designer":"کردار ڈیزائنر","Graphics studio":"گرافکس اسٹوڈیو","Export game / app file":"گیم / ایپ فائل برآمد کریں",
 "Module preview":"ماڈیول کا پیش منظر","Dashboard":"ڈیش بورڈ","Reports preview":"رپورٹس کا پیش منظر","Guide":"رہنما",
 "Customer list preview":"کسٹمر فہرست کا پیش منظر","Pipeline preview":"پائپ لائن کا پیش منظر","Forms preview":"فارمز کا پیش منظر",
 "Work & Reports":"کام اور رپورٹس","All softwares":"تمام سافٹ ویئر","One subscription":"ایک سبسکرپشن",
 "Folder & cloud backup":"فولڈر اور کلاؤڈ بیک اپ","Choose folder":"فولڈر منتخب کریں","Cloud backup options":"کلاؤڈ بیک اپ کے اختیارات",
 "GoHighLevel (optional)":"GoHighLevel (اختیاری)","Coming Soon / On Demand":"جلد آ رہا ہے / طلب پر","Request connection":"کنکشن کی درخواست کریں",
 "No folder chosen on this device yet.":"اس ڈیوائس پر ابھی کوئی فولڈر منتخب نہیں۔",
 "Not connected. Request the connection here; we will complete it with you when it opens.":"منسلک نہیں۔ یہاں کنکشن کی درخواست کریں؛ کھلنے پر ہم آپ کے ساتھ مکمل کریں گے۔",
 "Your built-in champion AI. Works in every software on your command — no key needed.":"آپ کی بلٹ اِن چیمپئن AI۔ آپ کی کمانڈ پر ہر سافٹ ویئر میں کام کرتی ہے — کی کی ضرورت نہیں۔",
 "Live — built in":"لائیو — بلٹ اِن","Checking your sign-in…":"آپ کا سائن ان جانچ رہے ہیں…",
 "Search a feature":"فیچر تلاش کریں","← Dashboard":"ڈیش بورڈ کی طرف واپس",
 "steps complete":"اقدامات مکمل","of":"از"
};
var orig=new WeakMap(),origPh=new WeakMap();
function translate(root){
 var ur=lang()==="ur";
 var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 var nodes=[],n;while((n=walker.nextNode()))nodes.push(n);
 nodes.forEach(function(node){
   if(skipEl(node.parentElement))return;
   if(!orig.has(node))orig.set(node,node.nodeValue);
   var raw=orig.get(node),key=raw.trim();
   if(ur&&UR[key])node.nodeValue=raw.replace(key,UR[key]);
   else if(node.nodeValue!==raw&&!ur)node.nodeValue=raw;
   else if(ur&&/^\d+ of \d+ steps complete$/.test(key)){
     var m=key.match(/^(\d+) of (\d+) steps complete$/);
     node.nodeValue=m[2]+" میں سے "+m[1]+" اقدامات مکمل";
   }
 });
 root.querySelectorAll&&root.querySelectorAll("[placeholder]").forEach(function(el){
   if(!origPh.has(el))origPh.set(el,el.placeholder);
   var raw=origPh.get(el);
   el.placeholder=(ur&&UR[raw.trim()])?UR[raw.trim()]:raw;
 });
}
/* ---- internal-note cleaner (customer view only, specific phrases) ---- */
function cleanNotes(root){
 var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 var nodes=[],n;while((n=walker.nextNode()))nodes.push(n);
 nodes.forEach(function(node){
   if(skipEl(node.parentElement))return;
   var t=node.nodeValue;
   t=t.replace(/provider cost plus owner markup/gi,"shown in full");
   t=t.replace(/owner-adjustable defaults/gi,"shown in full before payment");
   t=t.replace(/owner-adjustable/gi,"shown before payment");
   t=t.replace(/Credit rates are owner-adjustable\.\s*/gi,"");
   t=t.replace(/Prices are owner-adjustable defaults\.\s*/gi,"Prices are shown in full before payment. ");
   t=t.replace(/Draft policy — lawyer review required before public launch\.\s*/gi,"");
   if(t!==node.nodeValue){node.nodeValue=t;if(orig.has(node))orig.set(node,t);}
 });
}
/* ---- Hub strip + landing-link repair ---- */
function fixLinks(){
 document.querySelectorAll("a[href]").forEach(function(a){
   var h=a.getAttribute("href")||"";
   var m=h.match(/^https:\/\/([a-z0-9-]+\.vercel\.app)(\/dashboard\.html)?\/?$/i);
   if(m)a.href="https://"+m[1]+"/";
   if(a.classList.contains("approw")||a.closest("#apps")){
     var b=a.querySelector("b");var name=b?b.textContent.trim():"";
     for(var i=0;i<HUB.length;i++)if(HUB[i][0]===name)a.href=HUB[i][2];
   }
 });
}
function hubStrip(){
 if(document.getElementById("blHub"))return;
 var page=(location.pathname.split("/").pop()||"index.html").toLowerCase();
 if(page==="ai.html"||page==="oauth-connect.html"||page==="login.html")return;
 var main=document.querySelector("main.wrap,main,.wrap");if(!main)return;
 var ur=lang()==="ur";
 var sec=document.createElement("section");sec.className="bl-hub";sec.id="blHub";
 sec.innerHTML="<h2>"+(ur?"تمام سافٹ ویئر — ایک ہی جگہ":"All softwares — one place")+"</h2><p>"+
   (ur?"ہر سافٹ ویئر اپنے اصل صفحے پر کھلتا ہے۔ Branleash AI سب کے ساتھ اضافی سروس ہے۔":"Each software opens on its own landing page. Branleash AI comes with every software.")+
   "</p><div class='bl-hub-grid'>"+
   HUB.map(function(h){return "<a href='"+h[2]+"'><b>"+h[0]+"</b><span>"+h[1]+"</span><span>"+h[2].replace("https://","")+"</span></a>"}).join("")+
   "</div>";
 main.appendChild(sec);
}
function run(){
 addStyle();cleanNotes(document.body);translate(document.body);iconize(document.body);fixLinks();hubStrip();
 /* hub strip itself needs translation state refreshed on language change */
 var hub=document.getElementById("blHub");
 if(hub){var ur=lang()==="ur";
   var h=hub.querySelector("h2"),p=hub.querySelector("p");
   if(h&&h.textContent!==(ur?"تمام سافٹ ویئر — ایک ہی جگہ":"All softwares — one place"))h.textContent=ur?"تمام سافٹ ویئر — ایک ہی جگہ":"All softwares — one place";
   if(p&&p.textContent!==(ur?"ہر سافٹ ویئر اپنے اصل صفحے پر کھلتا ہے۔ Branleash AI سب کے ساتھ اضافی سروس ہے۔":"Each software opens on its own landing page. Branleash AI comes with every software."))p.textContent=ur?"ہر سافٹ ویئر اپنے اصل صفحے پر کھلتا ہے۔ Branleash AI سب کے ساتھ اضافی سروس ہے۔":"Each software opens on its own landing page. Branleash AI comes with every software.";
 }
}
var busy=false,timer=null;
function schedule(){if(busy)return;clearTimeout(timer);timer=setTimeout(function(){busy=true;try{run()}catch(e){}busy=false;},120);}
document.addEventListener("branleash-lang",schedule);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",schedule);else schedule();
setTimeout(schedule,600);setTimeout(schedule,1600);
try{
 new MutationObserver(function(muts){
   for(var i=0;i<muts.length;i++){if(muts[i].addedNodes.length){schedule();return}}
 }).observe(document.documentElement,{childList:true,subtree:true});
}catch(e){}
})();
