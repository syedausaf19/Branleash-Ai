window.__PRO_APP__={id:"ai",name:"Branleash AI",brand:"Branleash",tagline:"Branleash AI · One Window",
skip:["login.html","index.html","terms.html","trust.html","oauth-connect.html"],
nav:[["home.html","My Softwares"],["ai.html","Branleash AI Chat"],["integrations.html","Integrations"],["knowledge.html","AI Knowledge"],["subscription.html","One Subscription"],["guide.html","Guide"],["voice-webinar.html","Voice & Webinar"],["trust.html","Trust & Pricing"]],
pages:{
"ai.html":{title:"AI work desk",sub:"Prompt library, usage estimate and work log around your chat — commands stay accountable, paid work always approved first.",
 calc:{title:"Usage estimator",fields:[["Commands planned this month",300],["Average credits per command (your setting)",10],["Wallet balance (credits)",5000]],
  compute:function(v){var need=v[0]*v[1];return[["Credits needed",need.toLocaleString()],["Wallet after month",(v[2]-need).toLocaleString()],["Status",v[2]>=need?"Balance covers the plan":"Top up before heavy work"]];},
  note:"Credit rates are owner-adjustable. The total bill is shown for approval before paid work runs."},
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
  note:"Prices are owner-adjustable defaults. Card payment opens with the payment processor — Coming Soon."},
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
   connection. Prices/rates are owner-adjustable inputs, never fixed here. */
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
