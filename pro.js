window.__PRO_APP__={id:"ai",name:"Branleash AI",brand:"Branleash AI",tagline:"Business, On Your Command",
skip:["login.html","index.html","terms.html","trust.html","oauth-connect.html"],
nav:[["home.html","⬢ My Software"],["ai.html","✨ Branleash AI Chat"],["integrations.html","🔌 Integrations"],["knowledge.html","🧠 AI Knowledge"],["subscription.html","💳 One Subscription"],["guide.html","📖 Guide"],["voice-webinar.html","🎤 Voice & Webinar"],["trust.html","🛡️ Trust & Pricing"]],
pages:{
"ai.html":{title:"AI work desk",sub:"Prompt library, usage estimate and work log around your chat — commands stay accountable, paid work always approved first.",
 calc:{title:"Usage estimator",fields:[["Commands planned this month",300],["Average credits per command (your setting)",10],["Wallet balance (credits)",5000]],
  compute:function(v){var need=v[0]*v[1];return[["Credits needed",need.toLocaleString()],["Wallet after month",(v[2]-need).toLocaleString()],["Status",v[2]>=need?"Balance covers the plan":"Top up before heavy work"]];},
  note:"The total bill is shown for approval before paid work runs."},
 records:{title:"Prompt library and work log",one:"Prompt / task",two:"Software / result",ph1:"Plan Eid campaign for SCMS",ph2:"SCMS · draft approved",status:["Saved prompt","Running","Awaiting approval","Done"]},
 steps:["Give one clear command with the goal","Review the plan and total bill","Approve paid work before it runs","Read the completion report","Save good prompts for reuse"],
 links:[["integrations.html","Integrations"],["knowledge.html","AI Knowledge"],["guide.html","Guide"]],
 note:"Branleash AI operates only your open, subscribed software and connected channels. Locked features stay locked; unconnected channels are Coming Soon."},
"home.html":{title:"Software command desk",sub:"All five software, their access state and your next actions in one professional board.",
 records:{title:"Software access and actions",one:"Software",two:"Status / next action",ph1:"SCMS",ph2:"Open · approve campaign",status:["Open","Locked — subscribe","Trial","Action needed"]},
 steps:["Open the software you need","Clear pending approvals","Check wallet before paid work","Connect channels once in Integrations"],
 links:[["ai.html","AI Chat"],["integrations.html","Integrations"],["subscription.html","Subscription"]]},
"integrations.html":{title:"One-window connection centre",sub:"Connect AI engines and channels once here — they then work across SCMS, SCCMS, GADMS, BMS and CMS. Status is always honest.",
 records:{title:"Connection register",one:"Engine / channel",two:"Account / next step",ph1:"ChatGPT (MCP)",ph2:"Connected · key active",status:["Connected","Sandbox / testing","Coming Soon","Needs attention"]},
 steps:["Generate your key here, never share it in chat","Connect your AI engine or channel","Run a small read-only test first","Approve paid work before it executes","Rotate the key if it is ever exposed"],
 links:[["ai.html","AI Chat"],["guide.html","Guide"]],
 note:"WhatsApp live sending waits for Meta business verification after company registration. MCP access is read, draft and approval — no silent sending or spending."},
"knowledge.html":{title:"Knowledge desk",sub:"What Branleash AI knows about every software and feature — saved answers your team can reuse.",
 records:{title:"Saved knowledge notes",one:"Question / topic",two:"Answer / software",ph1:"How does the wallet work?",ph2:"Prepaid credits · all software",status:["Saved","Needs update","Shared with team"]},
 steps:["Ask in your own language","Check the answer against the guide","Save reusable answers","Update notes when features change"],
 links:[["guide.html","Guide"],["ai.html","AI Chat"]]},
"guide.html":{title:"Guide desk",sub:"Learn one workflow at a time and tick it off — onboarding without overwhelm, in your selected language.",
 records:{title:"Learning progress",one:"Topic",two:"Software / note",ph1:"Connect WhatsApp",ph2:"SCMS · after verification",status:["To learn","Learning","Done","Teach team"]},
 steps:["Start with Integrations","Connect one channel and test it","Give your first command","Approve a small paid task","Review the report"],
 links:[["integrations.html","Integrations"],["ai.html","AI Chat"]]},
"subscription.html":{title:"One subscription desk",sub:"One subscription opens Branleash AI with your software; prepaid wallet covers paid work, approved before it runs.",
 calc:{title:"Wallet runway calculator",fields:[["Wallet balance",100],["Planned paid tasks / month",50],["Average cost per task (your setting)",1.5]],
  compute:function(v){var spend=v[1]*v[2];return[["Monthly paid-work spend",spend.toFixed(2)],["Months of runway",spend?(v[0]/spend).toFixed(1):"—"]];},
  note:"Prices are shown in full before payment. Card payment opens with the payment processor — Coming Soon."},
 records:{title:"Wallet ledger notes",one:"Entry",two:"Amount / reason",status:["Credit","Debit","Refund","Pending"]},
 steps:["Subscribe and recharge wallet first","See the total bill before paid work","Approve content and payment","Review the ledger monthly"],
 links:[["home.html","My Software"],["integrations.html","Integrations"]],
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
"button,.btn{transition:none}button:hover,.btn:hover{filter:none}button:focus-visible,a:focus-visible{outline:2px solid var(--brand,#0a7d4f);outline-offset:2px}",
"table{border-collapse:collapse;width:100%}th{text-align:left;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#52655a;padding:10px 8px;border-bottom:2px solid #e2eae5}td{padding:10px 8px;border-bottom:1px solid #edf2ef;vertical-align:top}",
".sidebar{background:linear-gradient(180deg,var(--brand,#0a7d4f),#063d29)!important;box-shadow:4px 0 24px rgba(6,61,41,.18)}",
".sidebar a{border-radius:10px!important;font-size:14.5px!important}.sidebar a.active{box-shadow:0 4px 14px rgba(0,0,0,.18)}",
".pro-rail{position:fixed;inset:0 auto 0 0;width:216px;z-index:60;background:linear-gradient(180deg,var(--brand,#0a7d4f),#063d29);color:#fff;padding:20px 14px;overflow-y:auto;box-shadow:4px 0 24px rgba(6,61,41,.18)}",
".pro-rail .pb{font-weight:900;font-size:18px;text-align:center}.pro-rail .ps{font-size:11.5px;text-align:center;opacity:.85;margin:3px 0 18px}",
".pro-rail a{display:block;color:#fff;text-decoration:none;padding:10px 12px;border-radius:10px;margin:3px 0;font-size:14.5px;font-weight:600}.pro-rail a:hover{background:rgba(0,0,0,.22)}.pro-rail a.on{background:#fff;color:var(--brand,#0a7d4f)}",
"body.pro-has-rail{padding-left:216px}",
"@media(max-width:900px){.pro-rail{inset:0 auto 0 0;width:min(300px,88vw);transform:translateX(-110%);transition:transform .22s ease;z-index:99990;padding-top:72px}html[dir=rtl] .pro-rail{inset:0 0 0 auto;transform:translateX(110%)}.pro-rail.bl-open{transform:translateX(0)}body.pro-has-rail{padding-left:0;padding-right:0}}",
".pro-panel{background:#fff;border:1px solid #e2eae5;border-radius:18px;box-shadow:0 10px 32px rgba(10,60,40,.09);padding:22px;margin:20px 0;text-align:left}",
".pro-panel h2{margin:0;color:var(--brand,#0a7d4f);font-size:21px}.pro-sub{color:#52655a;margin:6px 0 4px;line-height:1.55;font-size:14.5px}",
".pro-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap}",
".pro-badge{display:inline-block;background:#e8f6ef;color:#075c3a;border:1px solid #bfe3d2;padding:4px 11px;border-radius:999px;font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}",
".pro-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:16px;margin-top:16px}",
".pro-box{border:1px solid #e6eee9;border-radius:14px;padding:16px;background:#fbfdfc}.pro-box h3{margin:0 0 10px;color:#173b2b;font-size:16px}",
".pro-box label{display:block;font-weight:700;font-size:13px;margin:10px 0 4px;color:#33473c}",
".pro-box input,.pro-box select,.pro-box textarea{width:100%;padding:10px;border:1px solid #c9d8cf;font-size:15px;background:#fff;color:#17251e;box-sizing:border-box}",
".pro-btn{display:inline-block;background:var(--brand,#0a7d4f);color:#fff;border:0;padding:10px 16px;border-radius:10px;font-weight:700;cursor:pointer;margin:10px 6px 0 0;font-size:14.5px}",
".pro-btn.ghost{background:#fff;color:#065f3c;border:1.5px solid var(--brand,#0a7d4f)}",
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
  document.querySelectorAll(".sidebar a:not(.pro-rail a),h1,h2").forEach(function(el){
    if(el.closest(".pro-panel,.pro-rail"))return;
    el.childNodes.forEach(function(n){if(n.nodeType===3&&re.test(n.textContent))n.textContent=n.textContent.replace(re,"");});
  });
}
var RAIL_ICONS={"home.html":'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/>',
"ai.html":'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 15l.9 2.6L22.5 18.5l-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9L19 15z"/>',
"integrations.html":'<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v5"/>',
"knowledge.html":'<path d="M9 4a3 3 0 0 0-3 3c-1.7.5-3 2-3 4a4 4 0 0 0 2 3.5A4 4 0 0 0 9 20V4zM15 4a3 3 0 0 1 3 3c1.7.5 3 2 3 4a4 4 0 0 1-2 3.5A4 4 0 0 1 15 20V4zM12 4v16"/>',
"subscription.html":'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
"guide.html":'<path d="M5 3h14v18H5zM5 3v18M9 7h6"/>',
"voice-webinar.html":'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
"trust.html":'<path d="M12 3l8 3v6c0 4.5-3.2 7.7-8 9-4.8-1.3-8-4.5-8-9V6l8-3zM9 12l2 2 4-4"/>'};
function railIcon(href){
  return '<span class="bl-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '+
   'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+
   (RAIL_ICONS[href]||RAIL_ICONS["home.html"])+'</svg></span>';
}
function ensureRail(){
  /* v36 screen audit: sidebar har page par (ai.html ka apna .side hai;
     oauth-connect standalone consent hai, wahan static menu hai).
     SKIP sirf pro workspace panel ke liye hai, rail ke liye nahi. */
  if(page==="ai.html"||page==="oauth-connect.html")return;
  if(document.querySelector(".sidebar,.pro-rail"))return;
  var nav=document.createElement("nav");nav.className="pro-rail";nav.setAttribute("aria-label",APP.name+" menu");
  nav.innerHTML='<div class="pb">'+esc(APP.brand)+'</div><div class="ps">'+esc(APP.tagline)+'</div>'+
    NAV.map(function(l){
      var label=l[1].replace(/^[\s\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\uFE0F]+/u,"");
      return '<a href="/'+l[0]+'"'+(l[0]===page?' class="on" aria-current="page"':'')+'>'+
        railIcon(l[0])+'<span class="rail-label">'+esc(label)+'</span></a>';}).join("");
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
function lang(){try{var l=localStorage.getItem("branleash_lang")||"en";return l==="roman-ur"?"ur":l}catch(e){return "en"}}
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
 ".topin{flex-wrap:wrap!important}.nav{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none}.bl-topactions{flex-wrap:wrap!important}",
 "@media(min-width:901px){.topin{flex-wrap:nowrap!important}.bl-topactions{flex-wrap:nowrap!important}}",
 "body.dark th{color:#d3ddd6!important;border-bottom-color:#46524b!important}",
 ".pro-rail a .bl-ic,.side a .bl-ic,.side button .bl-ic{color:inherit;width:1.2em;height:1.2em}",
 ".cbtn .bl-ic,.iconbtn .bl-ic{width:20px;height:20px;color:inherit}",
 ".chip .bl-ic,.approw .ic .bl-ic{color:#065f3c}body.dark .chip .bl-ic{color:#8fe8bc}",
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
 ".wrap{padding-bottom:170px}.footer{padding-bottom:120px}",
 "@media(max-width:820px){.nav{width:100%;overflow-x:auto;flex-wrap:nowrap!important;padding-bottom:4px} .wrap{padding-bottom:190px}}",
 "body.dark th{color:#d3ddd6!important;border-bottom-color:#46524b!important}body.dark td{border-bottom-color:#2e3531!important}",
 "body.dark .pro-del{color:#ff9d97!important}",
 "body.dark .pro-box input,body.dark .pro-box select,body.dark .pro-box textarea{background:#1d211e!important;color:#f2f6f3!important;border-color:#5a6b60!important}",
 "body.dark .pro-btn.ghost{background:#222825!important;color:#8fe8bc!important;border-color:#8fe8bc!important}",
 "body.dark .pro-links a{background:#173d2c!important;color:#a7f0c9!important;border-color:#1f5138!important}",
 "body.dark .pro-badge{background:#173d2c!important;color:#a7f0c9!important;border-color:#1f5138!important}",
 "body.dark .pro-note{background:#3a2f14!important;color:#ffe08a!important;border-color:#6b5518!important}",
 "body.dark .pro-tag{background:#173d2c!important;color:#a7f0c9!important}",
 "body.dark .pro-out .r b,body.dark .pro-chart .r b{color:#8fe8bc!important}",
 "body.dark .pro-bar{background:#2e3531!important}body.dark .pro-chart .track{background:#2e3531!important}",
 "body.dark .panel,body.dark .card,body.dark .stat{border-color:#46524b!important}",
 "input::placeholder,textarea::placeholder{color:#52655a;opacity:1}body.dark input::placeholder,body.dark textarea::placeholder{color:#aebbb2;opacity:1}"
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
 brain:'<path d="M9 4a3 3 0 0 0-3 3c-1.7.5-3 2-3 4a4 4 0 0 0 2 3.5A4 4 0 0 0 9 20V4zM15 4a3 3 0 0 1 3 3c1.7.5 3 2 3 4a4 4 0 0 1-2 3.5A4 4 0 0 1 15 20V4zM12 4v16"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 play:'<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',
 refresh:'<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v5h-5"/>',
 keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h.01M18 14h.01M9 14h6"/>',
 sprout:'<path d="M12 21v-8M12 13c0-4 3-7 8-7 0 5-3 8-8 7zM12 13c0-4-3-7-8-7 0 5 3 8 8 7z"/>',
 copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'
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
 "✓":"check","⚠":"warn","🛡️":"shield","🛡":"shield","⏰":"clock","⏳":"clock","▶️":"play","▶":"play","↻":"refresh","📚":"book","⌨️":"keyboard","⌨":"keyboard","💰":"wallet","📈":"chart","🌱":"sprout","⧉":"copy","↩":"refresh"};
function svg(name){
 return '<span class="bl-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+(P[name]||P.dot)+'</svg></span>';
}
var EMRE=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u23F0\u23F3\u2328\u25B6\u21BB\u21A9\u29C9]\uFE0F?/gu;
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
 "My Software":"میرے سافٹ ویئر","Branleash AI Chat":"Branleash AI چیٹ","Integrations":"انٹیگریشنز",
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
 "Branleash AI operates only your open, subscribed software and connected channels. Locked features stay locked; unconnected channels are Coming Soon.":"Branleash AI صرف آپ کے کھلے، سبسکرائب شدہ سافٹ ویئر اور منسلک چینلز چلاتا ہے۔ لاک شدہ فیچرز لاک رہتے ہیں؛ غیر منسلک چینلز جلد آ رہے ہیں۔",
 "Software command desk":"سافٹ ویئر کمانڈ میز","All five software, their access state and your next actions in one professional board.":"پانچوں سافٹ ویئر، ان کی رسائی کی حالت اور آپ کے اگلے اقدامات ایک ہی پیشہ ورانہ بورڈ پر۔",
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
 "One subscription desk":"ایک سبسکرپشن میز","One subscription opens Branleash AI with your software; prepaid wallet covers paid work, approved before it runs.":"ایک سبسکرپشن آپ کے سافٹ ویئر کے ساتھ Branleash AI کھولتی ہے؛ پیشگی والیٹ ادا شدہ کام کا خرچ پورا کرتا ہے، جو چلنے سے پہلے منظور ہوتا ہے۔",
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
 "All 5 software":"پانچوں سافٹ ویئر","Base Pack":"بیس پیک","Advance Pack":"ایڈوانس پیک","Pro Pack":"پرو پیک",
 "/ month":"/ مہینہ",
 "All five software for one business. Core tools, complementary Branleash AI, unlimited team users.":"ایک کاروبار کے لیے پانچوں سافٹ ویئر۔ بنیادی ٹولز، اضافی Branleash AI، لامحدود ٹیم صارفین۔",
 "Everything in Base, plus automation, segmentation, templates and per-channel dashboards.":"بیس کی ہر چیز، ساتھ آٹومیشن، تقسیم، ٹیمپلیٹس اور ہر چینل کے ڈیش بورڈ۔",
 "Everything in Advance, plus full AI (24/7 chatbot, sales qualification), API / webhooks and priority tools.":"ایڈوانس کی ہر چیز، ساتھ مکمل AI (24/7 چیٹ بوٹ، فروخت کی اہلیت)، API / ویب ہکس اور ترجیحی ٹولز۔",
 "Social & Marketing":"سوشل اور مارکیٹنگ","Content Creation":"مواد سازی","Game App Development & Management":"گیم ایپ تیاری اور انتظام",
 "Business Management":"کاروباری انتظام","Customer Management":"کسٹمر انتظام",
 "14-day trial":"14 دن کا ٹرائل","Campaign calculation":"مہم کا حساب","Planner preview":"منصوبہ ساز کا پیش منظر","Guide & AI drafting":"رہنما اور AI مسودہ سازی",
 "Free templates":"مفت ٹیمپلیٹس","Design studio":"ڈیزائن اسٹوڈیو","Video editor (browser)":"ویڈیو ایڈیٹر (براؤزر)","Export PNG / MP4":"PNG / MP4 برآمد کریں",
 "Playable templates":"کھیلنے کے قابل ٹیمپلیٹس","Character designer":"کردار ڈیزائنر","Graphics studio":"گرافکس اسٹوڈیو","Export game / app file":"گیم / ایپ فائل برآمد کریں",
 "Module preview":"ماڈیول کا پیش منظر","Dashboard":"ڈیش بورڈ","Reports preview":"رپورٹس کا پیش منظر","Guide":"رہنما",
 "Customer list preview":"کسٹمر فہرست کا پیش منظر","Pipeline preview":"پائپ لائن کا پیش منظر","Forms preview":"فارمز کا پیش منظر",
 "Work & Reports":"کام اور رپورٹس","All software":"تمام سافٹ ویئر","One subscription":"ایک سبسکرپشن",
 "Folder & cloud backup":"فولڈر اور کلاؤڈ بیک اپ","Choose folder":"فولڈر منتخب کریں","Cloud backup options":"کلاؤڈ بیک اپ کے اختیارات",
 "GoHighLevel (optional)":"GoHighLevel (اختیاری)","Coming Soon / On Demand":"جلد آ رہا ہے / طلب پر","Request connection":"کنکشن کی درخواست کریں",
 "No folder chosen on this device yet.":"اس ڈیوائس پر ابھی کوئی فولڈر منتخب نہیں۔",
 "Not connected. Request the connection here; we will complete it with you when it opens.":"منسلک نہیں۔ یہاں کنکشن کی درخواست کریں؛ کھلنے پر ہم آپ کے ساتھ مکمل کریں گے۔",
 "Your built-in champion AI. Works in every software on your command — no key needed.":"آپ کی بلٹ اِن چیمپئن AI۔ آپ کی کمانڈ پر ہر سافٹ ویئر میں کام کرتی ہے — کی کی ضرورت نہیں۔",
 "Live — built in":"لائیو — بلٹ اِن","Checking your sign-in…":"آپ کا سائن ان جانچ رہے ہیں…",
 "Search a feature":"فیچر تلاش کریں","← Dashboard":"ڈیش بورڈ کی طرف واپس",
 "steps complete":"اقدامات مکمل","of":"از"
,"⬢ Five software, one window":"⬢ پانچ سافٹ ویئر، ایک ونڈو","Branleash AI is complementary with every software — no separate AI subscription. Locked paid features stay locked.":"Branleash AI ہر سافٹ ویئر کے ساتھ اضافی سروس ہے — الگ AI سبسکرپشن نہیں۔ لاک شدہ پیڈ فیچرز لاک ہی رہتے ہیں۔","Your software":"آپ کے سافٹ ویئر","Today's work":"آج کا کام","Trust":"اعتماد","Approval only twice":"منظوری صرف دو بار","Total bill at start (paid only) · content + payment at end":"شروع میں کل بل (صرف پیڈ) · آخر میں مواد + ادائیگی","Opt-in only":"صرف اجازت سے","No bulk DM, ever":"بلک DM کبھی نہیں","15 languages":"15 زبانیں","Interface + chat + voice, RTL included. Command in any other language — reply in that language, interface stays in yours.":"انٹرفیس + چیٹ + آواز، RTL شامل۔ کسی اور زبان میں کمانڈ دیں — جواب اسی زبان میں، انٹرفیس آپ کی زبان میں۔","🔌 Integrations":"🔌 انٹیگریشنز","📊 Work pipeline & Reports":"📊 کام کی پائپ لائن اور رپورٹس","Creator → worker → executor, one flow. Approval only twice:":"تخلیق کار → کارکن → عمل کرنے والا، ایک ہی بہاؤ۔ منظوری صرف دو بار:","total bill popup at the start":"شروع میں کل بل کا پاپ اپ","(paid services only — free work runs straight) and":"(صرف پیڈ سروسز — مفت کام سیدھا چلتا ہے) اور","content + payment approval together at the end":"آخر میں مواد + ادائیگی کی منظوری ایک ساتھ",". Draft, design, plan and handoff steps in between need no approval. A channel that is not live stays Coming Soon — never a fake publish.":" درمیان میں ڈرافٹ، ڈیزائن، منصوبہ اور حوالگی پر منظوری نہیں۔ جو چینل لائیو نہیں وہ جلد آ رہا ہے رہتا ہے — جعلی اشاعت کبھی نہیں۔","🏁 Final approval — content + payment, one place":"🏁 حتمی منظوری — مواد + ادائیگی، ایک جگہ","Work your connected AI (Claude / ChatGPT) prepared appears here for the one end approval: check the content and the total bill together, approve once. Sending still happens only on a live channel — never fake.":"آپ کی منسلک AI (Claude / ChatGPT) کا تیار کام یہاں آخری منظوری کے لیے آتا ہے: مواد اور کل بل ایک ساتھ دیکھیں، ایک بار منظور کریں۔ بھیجنا صرف لائیو چینل پر ہوتا ہے — جعلی کبھی نہیں۔","Loading approvals…":"منظوریاں لوڈ ہو رہی ہیں…","↻ Refresh approvals":"↻ منظوریاں تازہ کریں","Your work records":"آپ کے کام کے ریکارڈ","Guest":"مہمان","Sign in — one account, five software":"سائن ان — ایک اکاؤنٹ، پانچ سافٹ ویئر","📴 Offline — chats saved on this device, AI replies need internet.":"📴 آف لائن — چیٹس اس ڈیوائس پر محفوظ ہیں، AI جواب کے لیے انٹرنیٹ چاہیے۔","Reports":"رپورٹس","Install":"انسٹال","Sign In":"سائن ان","Think":"سوچیں","Create":"بنائیں","One command, one flow — approval only twice: the total bill at the start (paid work only), and content + payment together at the end. Free work runs straight, no popup.":"ایک کمانڈ، ایک بہاؤ — منظوری صرف دو بار: شروع میں کل بل (صرف پیڈ کام) اور آخر میں مواد + ادائیگی ایک ساتھ۔ مفت کام سیدھا چلتا ہے، پاپ اپ نہیں۔","All software":"تمام سافٹ ویئر","One subscription":"ایک سبسکرپشن","Guide":"رہنما","Business, On Your Command.":"کاروبار، آپ کی کمانڈ پر۔","Free services open":"مفت سروسز کھلی ہیں","👁 Show password":"👁 پاس ورڈ دکھائیں","✨ Command Branleash AI":"✨ Branleash AI کو کمانڈ دیں","🔗 MCP / API — command Branleash from Claude or ChatGPT":"🔗 MCP / API — Claude یا ChatGPT سے Branleash کو کمانڈ دیں","MCP is live for read, draft and approval requests.":"MCP پڑھنے، ڈرافٹ اور منظوری کی درخواستوں کے لیے لائیو ہے۔","Generate your API key below, right here in Branleash AI, then add Branleash as a custom connector in Claude or ChatGPT. Sending and spending still need your approval inside Branleash.":"نیچے اپنی API کی یہیں Branleash AI میں بنائیں، پھر Branleash کو Claude یا ChatGPT میں کسٹم کنیکٹر کے طور پر شامل کریں۔ بھیجنے اور خرچ کے لیے اب بھی Branleash کے اندر آپ کی منظوری چاہیے۔","Add Branleash as a custom connector in Claude (or ChatGPT where your plan allows custom connectors) and command your software from there. MCP tools are":"Branleash کو Claude میں کسٹم کنیکٹر کے طور پر شامل کریں (یا ChatGPT میں جہاں آپ کا پلان کسٹم کنیکٹر دیتا ہے) اور وہاں سے اپنے سافٹ ویئر کو کمانڈ دیں۔ MCP ٹولز ہیں","read / draft / approval only":"صرف پڑھنا / ڈرافٹ / منظوری","— there is no sending or spending tool; anything that sends or spends still needs your approval inside Branleash.":"— بھیجنے یا خرچ کا کوئی ٹول نہیں؛ جو بھی بھیجتا یا خرچ کرتا ہے اسے اب بھی Branleash کے اندر آپ کی منظوری چاہیے۔","MCP server URL":"MCP سرور URL","Copy URL":"URL کاپی کریں","Generate your own":"اپنی بنائیں","API key below, on this page. Never share your key in chat or with anyone.":"API کی نیچے، اسی صفحے پر۔ اپنی کی چیٹ میں یا کسی کے ساتھ کبھی نہ بانٹیں۔","In Claude: Settings → Connectors → Add custom connector → paste the MCP URL above → add extra header":"Claude میں: Settings ← Connectors ← Add custom connector ← اوپر والا MCP URL چسپاں کریں ← اضافی ہیڈر شامل کریں","and paste your full key as its value (57 characters, starts with brl_live_).":"اور اپنی پوری کی اس کی قدر کے طور پر چسپاں کریں (57 حروف، brl_live_ سے شروع)۔","Ask Claude to read your software or draft work; approve inside Branleash before anything is sent or spent.":"Claude سے اپنے سافٹ ویئر پڑھنے یا کام کا ڈرافٹ بنانے کو کہیں؛ کچھ بھی بھیجنے یا خرچ سے پہلے Branleash کے اندر منظور کریں۔","Revoke the key anytime below to disconnect instantly.":"فوری منقطع کرنے کے لیے نیچے کبھی بھی کی منسوخ کریں۔","Changing your key?":"اپنی کی بدل رہے ہیں؟","Delete the old connector in your AI app and add it again with the new key — disconnect/reconnect keeps the old key. After generating, do not press Generate again, or this key is revoked.":"اپنی AI ایپ میں پرانا کنیکٹر حذف کریں اور نئی کی کے ساتھ دوبارہ شامل کریں — منقطع/دوبارہ جوڑنے سے پرانی کی رہتی ہے۔ بنانے کے بعد دوبارہ Generate نہ دبائیں، ورنہ یہ کی منسوخ ہو جائے گی۔","🔑 Your API key — generate here in Branleash AI":"🔑 آپ کی API کی — یہاں Branleash AI میں بنائیں","Only the key's hash is saved on the server; the full key is shown once, with a copy button. Generating a new key revokes the old one. Revoke here anytime. Spending and sending always need your own approval — no key can do that alone.":"سرور پر صرف کی کا ہیش محفوظ ہوتا ہے؛ پوری کی ایک بار کاپی بٹن کے ساتھ دکھتی ہے۔ نئی کی بنانے سے پرانی منسوخ ہو جاتی ہے۔ یہاں کبھی بھی منسوخ کریں۔ خرچ اور بھیجنے کے لیے ہمیشہ آپ کی اپنی منظوری چاہیے — کوئی کی اکیلے یہ نہیں کر سکتی۔","View reports":"رپورٹس دیکھیں","Manage contacts":"رابطے سنبھالیں","Manage team":"ٹیم سنبھالیں","Create campaigns":"مہمات بنائیں","Approve plans":"منصوبے منظور کریں","🔑 Generate API key":"🔑 API کی بنائیں","🚫 Revoke key":"🚫 کی منسوخ کریں","Copy your key now — it is shown only once.":"اپنی کی ابھی کاپی کریں — یہ صرف ایک بار دکھتی ہے۔","Keep it secret, like a password. Never share it in chat or email.":"اسے پاس ورڈ کی طرح خفیہ رکھیں۔ چیٹ یا ای میل میں کبھی نہ بانٹیں۔","📋 Copy key":"📋 کی کاپی کریں","Your content stays on your own device/folder by default — SCCMS exports there and SCMS publishes from there. Optional cloud backup is your choice and your storage cost, shown with full calculation and approval first. If a device is lost without backup, its content is lost with it.":"آپ کا مواد بطور ڈیفالٹ آپ کی اپنی ڈیوائس/فولڈر پر رہتا ہے — SCCMS وہاں برآمد کرتا ہے اور SCMS وہاں سے شائع کرتا ہے۔ اختیاری کلاؤڈ بیک اپ آپ کی پسند اور آپ کی اسٹوریج لاگت ہے، پہلے مکمل حساب اور منظوری کے ساتھ دکھایا جاتا ہے۔ بیک اپ کے بغیر ڈیوائس گم ہو تو اس کا مواد بھی گم ہو جاتا ہے۔","Optional marketing integration only, for businesses that already use it. Your core system stays Branleash. Patient records, consultation notes and prescriptions never go to GoHighLevel.":"صرف اختیاری مارکیٹنگ انٹیگریشن، ان کاروباروں کے لیے جو پہلے سے استعمال کرتے ہیں۔ آپ کا مرکزی نظام Branleash رہتا ہے۔ مریض ریکارڈ، مشاورتی نوٹس اور نسخے کبھی GoHighLevel نہیں جاتے۔","Tokens and API keys are encrypted on the server, never stored in your browser and never shown in links.":"ٹوکن اور API کیز سرور پر خفیہ ہیں، آپ کے براؤزر میں کبھی محفوظ نہیں اور لنکس میں کبھی نہیں دکھتے۔","Disconnect anytime — one disconnect removes the connection from every software at once.":"کبھی بھی منقطع کریں — ایک منقطع کرنا ہر سافٹ ویئر سے ایک ساتھ کنکشن ہٹا دیتا ہے۔","Sending / publishing / spending needs your approval after the full calculation. Nothing is charged silently.":"بھیجنے / شائع کرنے / خرچ کے لیے مکمل حساب کے بعد آپ کی منظوری چاہیے۔ خاموشی سے کچھ نہیں کٹتا۔","Locked software paid features stay locked; integration does not unlock a subscription.":"لاک سافٹ ویئر کے پیڈ فیچرز لاک رہتے ہیں؛ انٹیگریشن سبسکرپشن نہیں کھولتی۔","Not connected = Coming Soon. We never show a fake “Connected”.":"منسلک نہیں = جلد آ رہا ہے۔ ہم کبھی جعلی ”منسلک“ نہیں دکھاتے۔","Open my software":"میرے سافٹ ویئر کھولیں","Read the guide":"رہنما پڑھیں","Connect AI":"AI جوڑیں","Paste your own key. It is tested and saved encrypted on the server — never stored in this browser, never shown again, and cleared from this box after saving. Never share your key in chat.":"اپنی کی چسپاں کریں۔ یہ جانچی جاتی ہے اور سرور پر خفیہ محفوظ ہوتی ہے — اس براؤزر میں کبھی محفوظ نہیں، دوبارہ کبھی نہیں دکھتی، اور محفوظ کرنے کے بعد اس خانے سے صاف ہو جاتی ہے۔ اپنی کی چیٹ میں کبھی نہ بانٹیں۔","Get a key:":"کی حاصل کریں:","provider key page":"فراہم کنندہ کی کی کا صفحہ","Your API key":"آپ کی API کی","Test":"جانچیں","Save":"محفوظ کریں","Close":"بند کریں","Info":"معلومات","Checking your sign-in…":"آپ کا سائن ان جانچ رہے ہیں…","You are not signed in yet.":"آپ ابھی سائن ان نہیں ہیں۔","Sign in once":"ایک بار سائن ان کریں","— then every Connect below works right here, on this page.":"— پھر نیچے ہر Connect یہیں، اسی صفحے پر کام کرے گا۔","✅ Signed in — one account, one business. Connections you make here work automatically in every software you have open.":"✅ سائن ان ہو گیا — ایک اکاؤنٹ، ایک کاروبار۔ یہاں بنائے گئے کنکشن آپ کے ہر کھلے سافٹ ویئر میں خودکار کام کرتے ہیں۔","✅ Signed in. Finish your business setup in any software once, then connections here work in all of them.":"✅ سائن ان ہو گیا۔ کسی بھی سافٹ ویئر میں ایک بار اپنا کاروباری سیٹ اپ مکمل کریں، پھر یہاں کے کنکشن سب میں کام کریں گے۔","Not connected":"منسلک نہیں","● Connected":"● منسلک","Connect":"جوڑیں","Disconnect":"منقطع کریں","Connects here on this page — same account, same business, works in every software.":"یہیں اس صفحے پر جڑتا ہے — ایک اکاؤنٹ، ایک کاروبار، ہر سافٹ ویئر میں کام کرتا ہے۔","Your built-in champion AI. Works in every software on your command — no key needed.":"آپ کی بلٹ اِن چیمپئن AI۔ آپ کی کمانڈ پر ہر سافٹ ویئر میں کام کرتی ہے — کی نہیں چاہیے۔","Live — built in":"لائیو — بلٹ اِن","Connect your own OpenAI key once; Branleash AI calls it as a supporting engine.":"اپنی OpenAI کی ایک بار جوڑیں؛ Branleash AI اسے معاون انجن کے طور پر بلاتی ہے۔","Connect your own Google Gemini key once; used as a supporting engine.":"اپنی Google Gemini کی ایک بار جوڑیں؛ معاون انجن کے طور پر استعمال ہوتی ہے۔","Connect your own Anthropic key once; used as a supporting engine.":"اپنی Anthropic کی ایک بار جوڑیں؛ معاون انجن کے طور پر استعمال ہوتی ہے۔","Connect your own Perplexity key once for research-style answers.":"تحقیقی طرز کے جوابات کے لیے اپنی Perplexity کی ایک بار جوڑیں۔","Connect your own Mistral key once; used as a supporting engine.":"اپنی Mistral کی ایک بار جوڑیں؛ معاون انجن کے طور پر استعمال ہوتی ہے۔","Connect your own Z.ai key once; used as a supporting engine.":"اپنی Z.ai کی ایک بار جوڑیں؛ معاون انجن کے طور پر استعمال ہوتی ہے۔","Connect your own DeepSeek key once; used as a supporting engine.":"اپنی DeepSeek کی ایک بار جوڑیں؛ معاون انجن کے طور پر استعمال ہوتی ہے۔","Connect your own xAI Grok key once; used as a supporting engine.":"اپنی xAI Grok کی ایک بار جوڑیں؛ معاون انجن کے طور پر استعمال ہوتی ہے۔","Customer messaging and campaigns, opt-in only. Live customer sending: Coming Soon.":"کسٹمر پیغامات اور مہمات، صرف اجازت سے۔ لائیو کسٹمر بھیجنا: جلد آ رہا ہے۔","Page posts, planner and inbox replies from your own Page. Live customer messages open after Meta App Review.":"آپ کے اپنے پیج سے پیج پوسٹس، پلانر اور ان باکس جوابات۔ لائیو کسٹمر پیغامات Meta App Review کے بعد کھلیں گے۔","Posts, reels and replies from your own professional account linked to your Facebook Page.":"آپ کے Facebook پیج سے منسلک پروفیشنل اکاؤنٹ سے پوسٹس، ریلز اور جوابات۔","Upload and schedule videos on your own channel.":"اپنے چینل پر ویڈیوز اپ لوڈ اور شیڈول کریں۔","Send from your own mailbox; reports and follow-ups included.":"اپنے میل باکس سے بھیجیں؛ رپورٹس اور فالو اپ شامل۔","Publish content to your own TikTok account. Direct posting opens after TikTok production review.":"اپنے TikTok اکاؤنٹ پر مواد شائع کریں۔ براہ راست پوسٹنگ TikTok پروڈکشن جائزے کے بعد کھلے گی۔","Company page posting and lead follow-up. No bulk DM — platform rules.":"کمپنی پیج پوسٹنگ اور لیڈ فالو اپ۔ بلک DM نہیں — پلیٹ فارم اصول۔","Pins and boards for your products and content.":"آپ کی مصنوعات اور مواد کے لیے پنز اور بورڈز۔","Microsoft Copilot has no public connection for this yet.":"Microsoft Copilot کے لیے اس کا ابھی کوئی عوامی کنکشن نہیں۔","Channel broadcast to members who joined.":"شامل ہونے والے ارکان کو چینل براڈکاسٹ۔","Per-country aggregator routing with prepaid wallet and full calculation first.":"پری پیڈ والیٹ اور پہلے مکمل حساب کے ساتھ فی ملک ایگریگیٹر روٹنگ۔","Posting to your X account. Coming Soon.":"آپ کے X اکاؤنٹ پر پوسٹنگ۔ جلد آ رہا ہے۔","Posting to your Threads profile.":"آپ کی Threads پروفائل پر پوسٹنگ۔","Snapchat business connection.":"Snapchat کاروباری کنکشن۔","Server announcements to your own community.":"آپ کی اپنی کمیونٹی کو سرور اعلانات۔","Messaging for LINE regions, opt-in only.":"LINE علاقوں کے لیے پیغامات، صرف اجازت سے۔","Sign in first — one account for all five software. Taking you to sign in…":"پہلے سائن ان کریں — پانچوں سافٹ ویئر کے لیے ایک اکاؤنٹ۔ آپ کو سائن ان پر لے جا رہے ہیں…","Finish your business setup once in any software, then connect here — one business for every software.":"کسی بھی سافٹ ویئر میں ایک بار اپنا کاروباری سیٹ اپ مکمل کریں، پھر یہاں جوڑیں — ہر سافٹ ویئر کے لیے ایک کاروبار۔","Some connection statuses could not load just now. Connect buttons still work here — try again in a moment.":"کچھ کنکشن کی حالتیں ابھی لوڈ نہیں ہو سکیں۔ Connect بٹن یہاں اب بھی کام کرتے ہیں — تھوڑی دیر بعد دوبارہ کوشش کریں۔","Paste your key first.":"پہلے اپنی کی چسپاں کریں۔","Testing…":"جانچ رہے ہیں…","Saving…":"محفوظ کر رہے ہیں…","✅ Connection works. Now tap Save.":"✅ کنکشن کام کرتا ہے۔ اب محفوظ کریں دبائیں۔","Please allow popups for this site, then tap Connect again.":"اس سائٹ کے لیے پاپ اپ کی اجازت دیں، پھر دوبارہ Connect دبائیں۔","WhatsApp connection is being set up by the owner (Meta configuration pending). Please try again soon.":"WhatsApp کنکشن مالک کی طرف سے ترتیب دیا جا رہا ہے (Meta ترتیب زیر التوا)۔ جلد دوبارہ کوشش کریں۔","Opening Meta Embedded Signup…":"Meta Embedded Signup کھول رہے ہیں…","WhatsApp signup was cancelled or not completed.":"WhatsApp سائن اپ منسوخ ہوا یا مکمل نہیں ہوا۔","Meta did not return your WhatsApp account details. Please tap Connect again.":"Meta نے آپ کے WhatsApp اکاؤنٹ کی تفصیلات واپس نہیں کیں۔ دوبارہ Connect دبائیں۔","Connecting your WhatsApp number…":"آپ کا WhatsApp نمبر جوڑ رہے ہیں…","Facebook/Instagram connection is being set up by the owner (Meta configuration pending). Please try again soon.":"Facebook/Instagram کنکشن مالک کی طرف سے ترتیب دیا جا رہا ہے (Meta ترتیب زیر التوا)۔ جلد دوبارہ کوشش کریں۔","Opening Facebook login…":"Facebook لاگ ان کھول رہے ہیں…","Facebook login was cancelled or not completed.":"Facebook لاگ ان منسوخ ہوا یا مکمل نہیں ہوا۔","Connecting your Facebook Page…":"آپ کا Facebook پیج جوڑ رہے ہیں…","Folder was not chosen. You can try again anytime.":"فولڈر منتخب نہیں ہوا۔ آپ کبھی بھی دوبارہ کوشش کر سکتے ہیں۔","Cloud backup choice saved. No charge — calculation and approval come first when it connects.":"کلاؤڈ بیک اپ کا انتخاب محفوظ ہو گیا۔ کوئی چارج نہیں — جڑنے پر حساب اور منظوری پہلے آئے گی۔","Could not save just now. Please try again in a moment.":"ابھی محفوظ نہیں ہو سکا۔ تھوڑی دیر بعد دوبارہ کوشش کریں۔","Kept on your device folder. You can add cloud backup anytime.":"آپ کی ڈیوائس فولڈر پر رکھا گیا۔ آپ کبھی بھی کلاؤڈ بیک اپ شامل کر سکتے ہیں۔","Automated cloud backup: Coming Soon. Save your choice now and we will connect it with you — no charge today.":"خودکار کلاؤڈ بیک اپ: جلد آ رہا ہے۔ اپنا انتخاب ابھی محفوظ کریں اور ہم آپ کے ساتھ اسے جوڑیں گے — آج کوئی چارج نہیں۔","Requested — Coming Soon":"درخواست ہو گئی — جلد آ رہا ہے",
"Every software has its own price — Branleash AI is included":"ہر سافٹ ویئر کی اپنی قیمت ہے — Branleash AI شامل ہے",
"Branleash AI has no separate subscription. It is included with the Complete Pack, with any single software, with a trial and with free services. It operates only the software open to you; locked paid features stay locked.":"Branleash AI کی الگ سبسکرپشن نہیں۔ یہ مکمل پیک کے ساتھ، کسی بھی ایک سافٹ ویئر کے ساتھ، ٹرائل اور مفت سروسز کے ساتھ شامل ہے۔ یہ صرف آپ کے کھلے سافٹ ویئر چلاتا ہے؛ لاک شدہ پیڈ فیچرز لاک رہتے ہیں۔",
"Own subscription":"اپنی سبسکرپشن","Included":"شامل ہے",
"— Social & Marketing":"— سوشل اور مارکیٹنگ","— Content Creation":"— مواد سازی","— Game App Development & Management":"— گیم ایپ تیاری اور انتظام","— Business Management":"— کاروباری انتظام","— Customer Management":"— کسٹمر انتظام",
"— SCMS + SCCMS + GADMS + BMS + CMS":"— SCMS + SCCMS + GADMS + BMS + CMS",
"Base $72 · Advance $149 · Pro $199 / month":"بیس $72 · ایڈوانس $149 · پرو $199 / مہینہ",
"Usage credits are prepaid, in plain words: recharge your wallet first, see the full calculation and total bill, approve it, then the work runs and credits are deducted per use. No balance, no paid work. Nothing is sent or spent without your approval.":"استعمال کریڈٹس پیشگی ہیں، سادہ الفاظ میں: پہلے والیٹ بھریں، مکمل حساب اور کل بل دیکھیں، منظور کریں، پھر کام چلے گا اور فی استعمال کریڈٹس کٹیں گے۔ بیلنس نہیں تو ادا شدہ کام نہیں۔ آپ کی منظوری کے بغیر کچھ نہیں بھیجا جاتا اور نہ خرچ ہوتا ہے۔",
"Yearly billing: choose Yearly above. The yearly total and any yearly discount are calculated and shown in full before you pay — you approve that exact total first, and no yearly charge is taken before approval. Card payment is Coming Soon; checkout today starts a 14-day trial and charges no card.":"سالانہ بلنگ: اوپر سالانہ منتخب کریں۔ سالانہ کل رقم اور کوئی بھی سالانہ رعایت ادائیگی سے پہلے حساب کر کے پوری دکھائی جاتی ہے — پہلے آپ اسی کل رقم کی منظوری دیتے ہیں، اور منظوری سے پہلے کوئی سالانہ چارج نہیں لیا جاتا۔ کارڈ ادائیگی جلد آ رہی ہے؛ آج چیک آؤٹ 14 دن کا ٹرائل شروع کرتا ہے اور کارڈ سے کچھ نہیں کاٹتا۔",
"Yearly billing: the yearly total and any yearly discount are calculated and shown in full before you pay — you approve that exact total first, and no yearly charge is taken before approval. Card payment is Coming Soon; checkout today starts a 14-day trial and charges no card.":"سالانہ بلنگ: سالانہ کل رقم اور کوئی بھی سالانہ رعایت ادائیگی سے پہلے حساب کر کے پوری دکھائی جاتی ہے — پہلے آپ اسی کل رقم کی منظوری دیتے ہیں، اور منظوری سے پہلے کوئی سالانہ چارج نہیں لیا جاتا۔ کارڈ ادائیگی جلد آ رہی ہے؛ آج چیک آؤٹ 14 دن کا ٹرائل شروع کرتا ہے اور کارڈ سے کچھ نہیں کاٹتا۔",
"Yearly total before any yearly discount — discount and exact total shown before payment.":"کسی سالانہ رعایت سے پہلے کی سالانہ کل رقم — رعایت اور اصل کل رقم ادائیگی سے پہلے دکھائی جاتی ہے۔",
"/ year":"/ سال","Complete Pack":"مکمل پیک",
"Bought only one software?":"صرف ایک سافٹ ویئر خریدا ہے؟","AI engines · Channels · MCP/API":"AI انجن · چینلز · MCP/API",
"One subscription · All five software":"ایک سبسکرپشن · پانچوں سافٹ ویئر","Delete":"حذف کریں","Press":"دبائیں",
"Sales":"فروخت","Support":"سپورٹ","SOFTWARE — AUTO DEFAULT":"سافٹ ویئر — خودکار طے شدہ",
"＋ New chat":"＋ نئی چیٹ","Search chats":"چیٹس تلاش کریں","Send":"بھیجیں","New line":"نئی سطر",
"Good answer":"اچھا جواب","Branleash Hub — all software, one place":"Branleash Hub — تمام سافٹ ویئر ایک ہی جگہ",
"Each software opens on its own landing page. Branleash AI comes with every software.":"ہر سافٹ ویئر اپنے اصل صفحے پر کھلتا ہے۔ Branleash AI ہر سافٹ ویئر کے ساتھ آتا ہے۔",
"Complete Pack":"مکمل پیک","Branleash AI — included":"Branleash AI — شامل ہے","No separate AI subscription":"الگ AI سبسکرپشن نہیں",
"See its own price":"اس کی اپنی قیمت دیکھیں","Yearly billing":"سالانہ بلنگ","Included":"شامل ہے",
"Own subscription":"اپنی سبسکرپشن","All 5 software":"پانچوں سافٹ ویئر","/ month":"/ مہینہ",
"Base Pack":"بیس پیک","Advance Pack":"ایڈوانس پیک","Pro Pack":"پرو پیک"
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
/* ---- internal-note cleaner (customer view only, specific phrases).
   v36: "owner-adjustable default" pricing wording customer ko dikhna hai,
   is liye woh scrub hata diya gaya hai. ---- */
function cleanNotes(root){
 var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 var nodes=[],n;while((n=walker.nextNode()))nodes.push(n);
 nodes.forEach(function(node){
   if(skipEl(node.parentElement))return;
   var t=node.nodeValue;
   t=t.replace(/provider cost plus owner markup/gi,"shown in full");
   t=t.replace(/Draft policy — lawyer review required before public launch\.\s*/gi,"");
   t=t.replace(/\(?proposed[^)]*owner decision pending\)?:?\s*/gi,"");
   t=t.replace(/,?\s*not final\b/gi,"");
   if(t!==node.nodeValue){node.nodeValue=t;if(orig.has(node))orig.set(node,t);}
 });
}
/* ---- Hub strip + landing-link repair ---- */
function fixLinks(){
 document.querySelectorAll("a[href]").forEach(function(a){
   var h=a.getAttribute("href")||"";
   /* v36: Integrations Branleash AI ke andar khulta hai, Sign In yahin land
      karta hai — kisi doosre software (SCMS waghera) ka page kabhi nahi. */
   if(/^https:\/\/[a-z0-9-]+\.vercel\.app\/integrations\.html/i.test(h)){a.href="/integrations.html";h="/integrations.html";}
   if(/^https:\/\/[a-z0-9-]+\.vercel\.app\/login\.html/i.test(h)){a.href="/login.html";h="/login.html";}
   var m=h.match(/^https:\/\/([a-z0-9-]+\.vercel\.app)(\/dashboard\.html)?\/?$/i);
   if(m)a.href="https://"+m[1]+"/";
   if(a.classList.contains("approw")||a.closest("#apps")){
     var b=a.querySelector("b");var name=b?b.textContent.trim():"";
     if(name==="Branleash AI")a.href="/ai.html";
     else for(var i=0;i<HUB.length;i++)if(HUB[i][0]===name)a.href=HUB[i][2];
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
 sec.innerHTML="<h2>"+(ur?"Branleash Hub — تمام سافٹ ویئر ایک ہی جگہ":"Branleash Hub — all software, one place")+"</h2><p>"+
   (ur?"ہر سافٹ ویئر اپنے اصل صفحے پر کھلتا ہے۔ Branleash AI سب کے ساتھ اضافی سروس ہے۔":"Each software opens on its own landing page. Branleash AI comes with every software.")+
   "</p><div class='bl-hub-grid'>"+
   HUB.map(function(h){return "<a href='"+h[2]+"'><b>"+h[0]+"</b><span>"+h[1]+"</span><span>"+h[2].replace("https://","")+"</span></a>"}).join("")+
   "</div>";
 main.appendChild(sec);
}
var UR_TITLES={"Guide — Branleash AI":"رہنما — Branleash AI","My Software — Branleash AI":"میرے سافٹ ویئر — Branleash AI","Branleash AI — Five Software, One Window, One Command":"Branleash AI — پانچ سافٹ ویئر، ایک ونڈو، ایک کمانڈ","Integrations — Connect Once, Works in Every Software | Branleash AI":"انٹیگریشنز — ایک بار جوڑیں، ہر سافٹ ویئر میں کام کرے | Branleash AI","Sign In / Create Account — Branleash AI":"سائن ان / اکاؤنٹ بنائیں — Branleash AI","One Subscription — All Five Software | Branleash AI":"ایک سبسکرپشن — پانچوں سافٹ ویئر | Branleash AI","Terms, Privacy & Refunds — Branleash AI":"شرائط، پرائیویسی اور واپسی — Branleash AI","Trust, Pricing & Security — Branleash AI":"اعتماد، قیمتیں اور سیکیورٹی — Branleash AI","Voice Call & Webinar — Branleash AI":"وائس کال اور ویبینار — Branleash AI","Branleash AI — Business, On Your Command": "Branleash AI — کاروبار، آپ کی کمانڈ پر", "Guide — Branleash One": "رہنما — Branleash One", "My Software — Branleash One": "میرے سافٹ ویئر — Branleash One", "Branleash One — Five Software, One Download, One Subscription": "Branleash One — پانچ سافٹ ویئر، ایک ڈاؤن لوڈ، ایک سبسکرپشن", "Integrations — Connect Once, Works in Every Software | Branleash": "انٹیگریشنز — ایک بار جوڑیں، ہر سافٹ ویئر میں کام کرے | Branleash", "Branleash AI Knowledge — Every Software, Every Feature": "Branleash AI معلومات — ہر سافٹ ویئر، ہر خصوصیت", "Sign In / Create Account — Branleash": "سائن ان / اکاؤنٹ بنائیں — Branleash", "One Subscription — All Five Software | Branleash": "ایک سبسکرپشن — پانچوں سافٹ ویئر | Branleash", "Terms, Privacy & Refunds — Branleash": "شرائط، پرائیویسی اور واپسی — Branleash", "Trust, Pricing & Security — Branleash": "اعتماد، قیمتیں اور سیکیورٹی — Branleash", "Voice Call & Webinar — Branleash AI by Branleash": "وائس کال اور ویبینار — Branleash AI از Branleash"};var origTitle=document.title;
function paintTitle(){document.title=(lang()==="ur"&&UR_TITLES[origTitle])?UR_TITLES[origTitle]:origTitle;}

/* v38 Hub: floating button + panel on the PHYSICAL right in every
   language, including Urdu/Arabic/Persian RTL (right:18px, never
   inset-inline-end). */
function hubFloat(){
 var page=(location.pathname.split("/").pop()||"index.html").toLowerCase();
 if(page==="oauth-connect.html")return;
 var ur=lang()==="ur";
 var btn=document.getElementById("blHubBtn"),panel=document.getElementById("blHubPanel");
 if(!btn){
  btn=document.createElement("button");btn.type="button";btn.id="blHubBtn";
  btn.setAttribute("aria-haspopup","true");btn.setAttribute("aria-expanded","false");
  btn.style.cssText="position:fixed;right:14px;left:auto;bottom:"+(page==="ai.html"?"96px":"14px")+";z-index:99995;background:#065c39;color:#fff;border:0;border-radius:999px;padding:11px 18px;font:inherit;font-weight:800;cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,.3)";
  var sup=document.createElement("a");sup.id="blSupportBtn";sup.href="/guide.html";
  sup.style.cssText="position:fixed;right:14px;left:auto;bottom:"+(page==="ai.html"?"150px":"68px")+";z-index:99995;background:#fff;color:#065c39;border:2px solid #065c39;border-radius:999px;padding:9px 16px;font:inherit;font-weight:800;text-decoration:none;box-shadow:0 12px 30px rgba(0,0,0,.22)";
  document.body.appendChild(sup);
  /* v41 mobile: stack hides at scroll top (hero/CTA/heading clear),
     appears once the customer scrolls; physical right in EN and UR. */
  function stackVis(){var mob=window.innerWidth<=820,hide=mob&&window.scrollY<200&&page!=="ai.html";
    [btn,sup].forEach(function(el){el.style.opacity=hide?"0":"1";el.style.pointerEvents=hide?"none":"auto";
      el.style.visibility=hide?"hidden":"visible";});
    if(hide&&panel)panel.style.display="none";}
  window.addEventListener("scroll",stackVis,{passive:true});
  window.addEventListener("resize",stackVis);setTimeout(stackVis,50);
  panel=document.createElement("div");panel.id="blHubPanel";panel.setAttribute("role","menu");
  panel.style.cssText="position:fixed;right:14px;left:auto;bottom:"+(page==="ai.html"?"204px":"122px")+";z-index:99995;width:min(320px,calc(100vw - 36px));background:#fff;color:#101a14;border:1px solid #cfddd3;border-radius:18px;padding:16px;box-shadow:0 18px 44px rgba(0,0,0,.32);display:none;max-height:70vh;overflow:auto";
  document.body.appendChild(panel);document.body.appendChild(btn);
  btn.onclick=function(){var open=panel.style.display!=="block";
   panel.style.display=open?"block":"none";btn.setAttribute("aria-expanded",open?"true":"false")};
  document.addEventListener("click",function(e){
   if(panel.style.display==="block"&&!panel.contains(e.target)&&e.target!==btn){
    panel.style.display="none";btn.setAttribute("aria-expanded","false")}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"){
   panel.style.display="none";btn.setAttribute("aria-expanded","false")}});
 }
 btn.textContent="⬢ "+(window.BranleashOne?BranleashOne.t("v38_hub"):"Hub");
 var _sup=document.getElementById("blSupportBtn");
 if(_sup)_sup.textContent="💬 "+(window.BranleashOne?BranleashOne.t("v41_support"):"Support");
 panel.innerHTML="<b style='display:block;margin-bottom:10px'>"+
  (ur?"Branleash Hub — تمام سافٹ ویئر ایک ہی جگہ":"Branleash Hub — all software, one place")+"</b>"+
  HUB.map(function(h){
   var href=h[0]==="Branleash AI"?"/ai.html":h[2];
   return "<a role='menuitem' href='"+href+"' style='display:flex;flex-direction:column;gap:2px;padding:11px 12px;border:1px solid #e2e8e4;border-radius:12px;margin:7px 0;text-decoration:none;color:inherit'><b>"+h[0]+"</b><span style='font-size:13px;color:#33473c'>"+h[1]+"</span></a>"}).join("")+
  "<a role='menuitem' href='/subscription.html' style='display:block;padding:11px 12px;border-radius:12px;margin:7px 0;text-decoration:none;background:#065c39;color:#fff;font-weight:800;text-align:center'>"+
  (window.BranleashOne?BranleashOne.t("v38_subscribe"):"Subscribe")+"</a>";
}
function run(){paintTitle();hubFloat();
 addStyle();cleanNotes(document.body);translate(document.body);iconize(document.body);fixLinks();hubStrip();
 /* hub strip itself needs translation state refreshed on language change */
 var hub=document.getElementById("blHub");
 if(hub){var HD={"Social & Marketing":"سوشل اور مارکیٹنگ","Content Creation":"مواد سازی","Game App Development & Management":"گیم ایپ تیاری اور انتظام","Business Management":"کاروباری انتظام","Customer Management":"کسٹمر انتظام","Business, On Your Command":"کاروبار، آپ کی کمانڈ پر"};
  hub.querySelectorAll(".bl-hub-grid a span:first-of-type").forEach(function(s){
   if(!s.dataset.en)s.dataset.en=s.textContent;
   s.textContent=(lang()==="ur"&&HD[s.dataset.en])?HD[s.dataset.en]:s.dataset.en;});}
 if(hub){var ur=lang()==="ur";
   var h=hub.querySelector("h2"),p=hub.querySelector("p");
   if(h&&h.textContent!==(ur?"Branleash Hub — تمام سافٹ ویئر ایک ہی جگہ":"Branleash Hub — all software, one place"))h.textContent=ur?"Branleash Hub — تمام سافٹ ویئر ایک ہی جگہ":"Branleash Hub — all software, one place";
   if(p&&p.textContent!==(ur?"ہر سافٹ ویئر اپنے اصل صفحے پر کھلتا ہے۔ Branleash AI سب کے ساتھ اضافی سروس ہے۔":"Each software opens on its own landing page. Branleash AI comes with every software."))p.textContent=ur?"ہر سافٹ ویئر اپنے اصل صفحے پر کھلتا ہے۔ Branleash AI سب کے ساتھ اضافی سروس ہے۔":"Each software opens on its own landing page. Branleash AI comes with every software.";
 }
}
var busy=false,timer=null,pending=false;
function schedule(){if(busy){pending=true;return;}clearTimeout(timer);timer=setTimeout(function(){
  busy=true;try{run()}catch(e){}busy=false;
  if(pending){pending=false;schedule();}},120);}
document.addEventListener("branleash-lang",schedule);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",schedule);else schedule();
setTimeout(schedule,600);setTimeout(schedule,1600);
try{
 new MutationObserver(function(muts){
   for(var i=0;i<muts.length;i++){if(muts[i].addedNodes.length){schedule();return}}
 }).observe(document.documentElement,{childList:true,subtree:true});
}catch(e){}
})();
