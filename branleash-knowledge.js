/* Branleash AI — full PHD knowledge of the five softwares.
   Every page/feature of SCMS v127, SCCMS v33, GADMS v12, BMS v9, CMS v9
   is mapped below (PAGES) plus curated command intents (INTENTS) with
   English + Roman Urdu + Urdu-script + Arabic/Hindi command words.
   AI naukar hai, malik nahi: sending / publishing / spending always
   needs the customer's approval after full calculation. */
(function () {
"use strict";
var APPS = {
 SCMS:{full:"Social & Marketing — WhatsApp, Email, SMS, social planner, inbox, campaigns",
  does:"Marketing bhejna aur manage karna: campaigns, planner, inbox, contacts, channels, reports, wallet, teams/agency, reviews, integrations (GHL optional, cloud backup).",
  honest:"Customer WhatsApp/Meta sending company registration + Meta verification ke baad live hoga; abhi labelled Coming Soon jahan connected nahi."},
 SCCMS:{full:"Content Creation — design, video, AI tools, templates, voiceover, export",
  does:"Content banana: templates, design studio, pro video editor, AI image/video/avatar (credits), cartoon/3D, voiceover/subtitles, brand kit, bulk create, export PNG/MP4/PDF/PPTX.",
  honest:"Paid AI video/voice/render customer credits ya apni key se; pehle calculation + approval. Bara content customer device/folder par, optional paid cloud backup."},
 GADMS:{full:"Game App Development and Management System — games + iOS/Android apps",
  does:"Game/app banana bina coding: play templates, level builder, character designer, graphics studio, app builder, export playable HTML5/app file, store kit, monetisation, team collaboration, live ops, analytics.",
  honest:"Play/App Store publishing, cloud builds, push/ads/IAP, live multiplayer store/company accounts ke baad; export file abhi milta hai."},
 BMS:{full:"Business Management — HRMS, payroll, accounting, inventory, POS, booking, support, branches",
  does:"Poora business chalana: staff/attendance, salary/payroll, hisaab/invoice/ledger, stock/inventory, POS bill, appointments/booking, support desk, CRM-lite, multi-branch, reports. Segment ke hisaab se modules on/off.",
  honest:"FBR e-invoicing, bank feeds, biometric, barcode, card terminal connection-phase (Coming Soon)."},
 CMS:{full:"Customer Management — customers, pipeline, segments, automation, tickets, forecast",
  does:"Customer sambhalna: Customer 360, lead scoring (wajah ke saath), duplicate merge, import wizard, pipeline/deals, weighted forecast, segments, forms, automation, tasks/reminders, tickets, timeline, reports.",
  honest:"Live WhatsApp/Email sending Meta verification ke baad; opt-in only, calculation + approval pehle. Bulk DM kabhi nahi."}
};
/* intent: [app,page,title,approval,keywords,steps]
   approval: none | draft | send | spend | publish  (send/spend/publish = calculation + final approval in that software) */
var INTENTS = [
 /* ---- SCCMS: create ---- */
 ["SCCMS","templates.html","Design / post / template banana","draft","post banao design template logo banner thumbnail flyer poster social post eid post پوسٹ بناؤ ڈیزائن لوگو بینر تصميم منشور شعار",
  ["SCCMS Templates kholo, relevant template choose karo","Text, photo, colours apne brand se badlo","Preview check karo","Export karke SCMS ko publish ke liye bhejo (approval pehle)"]],
 ["SCCMS","editor.html","Video edit karna","draft","video edit reel film drama wedding music video documentary commercial clip trim captions ویڈیو ایڈٹ ریل فلم شادی",
  ["SCCMS Pro Editor me video/photo/music drop karo","Timeline par trim, split, titles, transitions, colour, audio set karo","Aspect ratio choose karo (Reel/YouTube/square)","Export MP4 karo, phir SCMS se publish (approval pehle)"]],
 ["SCCMS","ai-tools.html","AI image / video / avatar banana","spend","avatar cartoon animation ai photo ai image ai video تصویر بناؤ اے آئی ویڈیو کارٹون",
  ["SCCMS AI Tools me type choose karo (image/video/avatar)","Prompt likho ya voice se batao","Credits ka full calculation dekho, approve karo","Result export karke SCMS/GADMS ko bhejo"]],
 ["SCCMS","voiceover.html","Voiceover / subtitles banana","spend","voiceover voice over script subtitle subtitles dubbing awaz آواز سب ٹائٹل",
  ["Script likho ya video upload karo","Language aur voice choose karo (Urdu RTL supported)","Credits calculation approve karo","Voice/subtitles export karo"]],
 ["SCCMS","channels.html","Design studio / brand kit / bulk create","draft","brand kit bulk create resize translate studio business card presentation برانڈ کٹ",
  ["Design Studio me size/type choose karo","Brand colours/logo aik dafa set karo, har design me auto","Bulk Create: CSV se 300 designs aik saath","Export PNG/WebP/JPG/SVG/PDF/PPTX/ZIP"]],
 ["SCCMS","export.html","Content export / folder me save","none","export download save folder ایکسپورٹ ڈاؤن لوڈ",
  ["Export page par format choose karo","Apne device/folder me save karo","Chaho to SCMS ko publish handoff bhejo"]],
 /* ---- SCMS: market ---- */
 ["SCMS","campaigns.html","WhatsApp / Email / SMS campaign","send","whatsapp campaign email bhejo sms broadcast message bhejo marketing campaign واٹس ایپ مہم پیغام بھیجو حملة رسالة",
  ["Sirf opt-in contacts choose karo (verified numbers)","Message draft Branleash AI se banao, preview dekho","FULL calculation: kitne log × rate, wallet balance, balance baad me","Tum approve karo tab hi send/queue hoga — warm-up limits ke andar"]],
 ["SCMS","planner.html","Social post schedule / planner","publish","schedule publish friday planner calendar شیڈول شائع کرو نشر",
  ["Planner me channel + date/time choose karo","SCCMS wala content attach karo, caption AI se likho","Preview check karo","Approve karo — waqt par publish hoga (connected channels par)"]],
 ["SCMS","inbox.html","Inbox / customer replies","draft","inbox reply jawab messages ان باکس جواب",
  ["Inbox me naye messages dekho","AI draft jawab banayega, tum check karo","Approve karke bhejo (24-hour window rules)"]],
 ["SCMS","contacts.html","Contacts import / clean / verify","none","contacts import numbers list clean verify رابطے نمبر لسٹ",
  ["Contacts upload/import karo","Duplicates aur invalid numbers auto-clean honge","WhatsApp par hain ya nahi verify karo","Sirf opt-in walo ko campaign me lo"]],
 ["SCMS","channels.html","Channel connect karna","none","connect whatsapp facebook instagram tiktok youtube channel jodo کنیکٹ چینل جوڑو",
  ["Channels page par channel choose karo","One-click: platform sign-in → Allow → done","Jo connected nahi wo Coming Soon likha hoga, fake live nahi"]],
 ["SCMS","composer.html","AI se message / caption likhwana","draft","caption likho message likho draft spelling translate لکھو کیپشن مسودہ",
  ["Composer me batao kya likhna hai, kisi bhi language me","AI draft + spelling + alignment theek karega","Copy karo ya campaign/planner me lagao"]],
 ["SCMS","reports.html","Marketing report / ROI dekhna","none","report roi result kitne replies performance رپورٹ نتیجہ",
  ["Reports me campaign/channel choose karo","Sent, replies, leads aur cost dekho","CSV export ya email report set karo"]],
 ["SCMS","integrations.html","Integrations — connect once, works in every software","none","integration integrations connect once ai engine channel whatsapp chatgpt gemini claude mcp api key ghl gohighlevel cloud backup drive بیک اپ کنیکٹ",
  ["Branleash AI me Integrations kholo aur aik dafa connect karo — SCMS, SCCMS, GADMS, BMS, CMS me khud kaam karega (aik account, aik business)","Connect usi page par hota hai — AI key wahin paste, channel ka apna sign-in popup; tokens server par encrypted, disconnect kabhi bhi","Jo connected nahi wo Coming Soon hai, fake-connected kabhi nahi; bhejne/kharch par approval pehle","GHL optional hai; patient records kabhi GHL me nahi"]],
 /* ---- GADMS: build ---- */
 ["GADMS","play.html","Game banana (template se)","draft","game banao game banana runner platformer puzzle racing shooter quiz گیم بناؤ کھیل لعبة",
  ["Play Templates me game type choose karo","Naam, colours, levels apne hisaab se set karo","Preview khelo","Export playable game file download karo"]],
 ["GADMS","apps.html","Mobile app banana","draft","app banao mobile app android ios application ایپ بناؤ تطبيق",
  ["App Builder me app type choose karo","Screens, naam, icon set karo","Preview dekho","Export app file; store publishing approval + store account ke baad"]],
 ["GADMS","characters.html","Character design karna","draft","character football player fighter hero khiladi کردار کھلاڑی",
  ["Character Designer me player/fighter choose karo","Skin, hair, kit, number, height, skills set karo","Poses animate karo (run/kick/punch/celebrate)","Player card PNG export, game me lagao"]],
 ["GADMS","graphics.html","Game graphics / scene banana","draft","graphics scene stadium arena neon background گرافکس منظر",
  ["Graphics Studio me scene choose karo","Effects aur presets lagao","PNG export karo","SCCMS se trailer/poster bhi ban sakta hai"]],
 ["GADMS","publishing.html","Store par publish / store kit","publish","play store app store store kit privacy policy اسٹور",
  ["Store Kit: description, privacy policy, screenshots tayyar karo","Cost dekho: Play $25 aik dafa, Apple $99/saal (approx, official check)","Break-even calculation dekho","Approve karo — publishing store account ke baad"]],
 ["GADMS","monetisation.html","Game se kamai / monetisation","spend","monetise monetisation ads in app purchase kamai paisa کمائی اشتہار",
  ["Monetisation page par model choose karo (ads/IAP/premium)","Expected cost aur break-even dekho","Approve karo — ads/IAP store connection ke baad live"]],
 ["GADMS","collab.html","Team ke saath game/app banana","none","collaboration designer developer team work ٹیم دعوت",
  ["Team Collaboration me role ke saath invite bhejo","Task board par kaam baanto","Versions aur comments se progress dekho"]],
 /* ---- BMS: run business ---- */
 ["BMS","campaigns.html","Invoice / bill banana","draft","invoice bill rasid sales invoice انوائس بل فاتورة",
  ["Sales & Invoices me customer + items choose karo","Tax/discount check karo, total auto","Invoice banao, WhatsApp/print bhejo (approval pehle)","Receivable CMS/BMS report me update hoga"]],
 ["BMS","inventory.html","Stock / inventory check","none","stock inventory godam maal اسٹاک گودام مخزون",
  ["Inventory me item search karo","Stock level, low-stock alerts dekho","Purchase/sale entry se stock auto update"]],
 ["BMS","pos.html","POS counter sale","spend","pos counter sale bill point of sale کاؤنٹر فروخت",
  ["POS me items scan/select karo","Payment method choose karo","Receipt print/WhatsApp karo","Stock aur hisaab auto update"]],
 ["BMS","hrms.html","Staff / attendance / leave","none","staff attendance hazri leave mulazim employee عملہ حاضری چھٹی",
  ["HRMS me staff list dekho","Attendance/leave approve karo","Payroll ke liye data tayyar hoga"]],
 ["BMS","payroll.html","Salary / payroll chalana","spend","salary payroll tankhwah تنخواہ سیلری راتب",
  ["Payroll me month choose karo","Attendance se salary auto calculate","Full calculation check karke approve karo","Payslips banao"]],
 ["BMS","accounting.html","Hisaab / accounting / expense","none","accounting hisaab expense kharcha ledger profit حساب خرچہ منافع",
  ["Accounting me income/expense entry karo","Ledger, trial balance, tax summary dekho","FBR e-invoicing connection-phase hai (Coming Soon)"]],
 ["BMS","booking.html","Appointment / booking","draft","booking appointment time slot بکنگ ملاقات حجز",
  ["Booking me service + time choose karo","Customer ko confirmation draft bhejo (approval pehle)","Calendar me booking save hogi"]],
 ["BMS","reports.html","Business report dekhna","none","business report profit loss sales report کاروبار رپورٹ",
  ["Reports me period choose karo","Sales, profit, stock, staff summary dekho","CSV export karo"]],
 ["BMS","branches.html","Branches manage karna","none","branch branches dusri branch برانچ شاخ",
  ["Multi-branch me branch add/select karo","Har branch ka stock/sales alag, report aik jagah"]],
 ["BMS","support-desk.html","Support tickets (business)","draft","support desk complaint shikayat شکایت",
  ["Support Desk me ticket kholo","AI draft jawab, tum approve karo","Status track karo"]],
 /* ---- CMS: customers ---- */
 ["CMS","customers.html","Customer add / search / 360","none","customer add grahak client search گاہک کسٹمر عميل",
  ["Customers me add/search karo","Customer 360: deals, notes, timeline aik jagah","Duplicate phone auto-block hoga"]],
 ["CMS","deals.html","Pipeline / deals / forecast","none","pipeline deal deals forecast sales stage ڈیل فروخت",
  ["Pipeline me deal stage drag karo","Probability se weighted forecast auto","Expected close date set karo"]],
 ["CMS","customers.html","Lead scoring / hot leads","none","lead score hot leads kis ko call karun لیڈ اسکور",
  ["Recalculate scores dabao","Hot/Warm/Cold wajah ke saath milega","Pehle Hot leads ko follow up karo"]],
 ["CMS","tasks.html","Follow-up / reminders","none","follow up reminder task yaad dilao فالو اپ یاد",
  ["Tasks me overdue/today/this-week dekho","Snooze ya done karo","Customer timeline update hogi"]],
 ["CMS","segments.html","Segment banana / campaign audience","send","segment audience group opt in سیگمنٹ گروپ",
  ["Segment rules choose karo (city, interest, opt-in)","Count aur calculation dekho","Approve karke SCMS campaign ko bhejo"]],
 ["CMS","forms.html","Lead form banana","draft","lead form form banao فارم",
  ["Forms builder me fields choose karo","Preview dekho","Form se aane wale leads CMS me auto aayenge"]],
 ["CMS","automation.html","Automation rule lagana","draft","automation auto rule khud bakhud آٹومیشن",
  ["Automation me trigger + action choose karo","Draft pehle, sending approval ke baghair nahi","Rule on/off tumhare control me"]],
 ["CMS","tickets.html","Customer ticket / support","draft","ticket support masla ٹکٹ مسئلہ",
  ["Tickets me masla dekho, SLA time check karo","AI draft jawab approve karke bhejo"]],
 ["CMS","sources.html","Contacts import (CMS)","none","import csv excel sheet upload امپورٹ شیٹ",
  ["Import wizard: file paste/upload karo","Preview: kitne naye, duplicate, invalid — pehle dekho","Confirm karo tab hi import hoga, opt-in default No"]],
 /* ---- shared ---- */
 ["SCMS","subscription.html","Subscription / pack / price","spend","subscription price pack qeemat سبسکرپشن قیمت اشتراك",
  ["One pack subscription paanchon softwares kholta hai","Sirf aik software ki subscription sirf wahi kholegi, baaki 4 locked","Price owner set karta hai, payment se pehle full calculation"]],
 ["SCMS","team.html","Team members add karna","none","team member add user invite ٹیم ممبر",
  ["Team page par email se invite karo","Role/permissions set karo","Har package me unlimited team users"]],
 ["SCMS","guide.html","Guide / seekhna / help","none","guide help seekhna kasay how to مدد رہنمائی",
  ["Guide me step-by-step sab likha hai","Ya mujh se poochho, main yahin samjha dunga"]]
,
 /* ---- v28 depth intents ---- */
 ["SCMS", "subscription.html", "Wallet / credits / recharge", "none", "wallet credits balance recharge topup paisay بیلنس والیٹ", ["Wallet balance aur credits dekho", "Recharge prepaid hai — pehle paisa, phir credits", "Har paid kaam se pehle total bill + approval"]],
 ["BMS", "agency.html", "Agency / white-label / clients", "draft", "agency white label reseller subaccount clients ایجنسی", ["Agency page par client add karo", "White-label naam/logo set karo", "Har client ka data alag, subscription alag"]],
 ["SCMS", "reviews.html", "Reviews ka jawab", "draft", "reviews rating google review jawab ریویو", ["Naye reviews dekho", "AI jawab draft karega, tum check karo", "Approve karo tab bhejo"]],
 ["SCMS", "bio.html", "Bio link / links page", "draft", "bio link links page profile لنک", ["Bio page par links add karo", "Order aur naam set karo", "Link share karo — clicks report me"]],
 ["SCMS", "post-crm.html", "Post results / performance", "none", "post results performance reach engagement نتائج", ["Post Results me har post ka result dekho", "Reach, replies aur leads compare karo", "Jo chala, waisa aur banao"]],
 ["SCMS", "approvals.html", "Post approvals check", "none", "approvals pending approve post منظوری", ["Pending approvals dekho", "Content + total bill aik saath check karo", "Approve ya reject — bhejna live channel par hi"]],
 ["SCCMS", "studio3d.html", "3D / cartoon animation", "spend", "3d cartoon animation animate render تھری ڈی", ["3D Studio me scene/character chuno", "Animation aur camera set karo", "Render credits ka hisaab approve karo, phir export"]],
 ["SCCMS", "bio.html", "Brand Brain / brand voice", "none", "brand brain voice tone style برانڈ", ["Brand Brain me apni awaaz aur style save karo", "Har design/caption usi style me bane ga", "Kabhi bhi badal sakte ho"]],
 ["SCCMS", "composer.html", "Copy Studio / caption likhna", "draft", "copy caption script likhna headline کیپشن", ["Copy Studio me topic batao", "Caption/script ke options dekho", "Pasand wala design ya post me lagao"]],
 ["SCCMS", "status.html", "Repurpose content", "draft", "repurpose resize convert format بدلنا", ["Purana content chuno", "Naye size/format me badlo (Reel, post, banner)", "Export karke SCMS ko do"]],
 ["SCCMS", "social_inbox.html", "Render queue check", "none", "render queue rendering progress قطار", ["Render Queue me chal raha kaam dekho", "Complete honay par export milta hai", "Credits sirf asal render par katte hain"]],
 ["GADMS", "builder.html", "Level builder", "draft", "level builder stages map لیول", ["Level Builder me stage banao", "Dushman, coins aur mushkil set karo", "Preview khelo, phir save karo"]],
 ["GADMS", "builds.html", "Builds / testing", "none", "builds testing test version بلڈ", ["Builds me har version dekho", "Test build chala kar check karo", "Theek ho to publish ki tayyari karo"]],
 ["GADMS", "assets.html", "Asset library", "none", "assets library sprites sounds اثاثہ", ["Asset Library me graphics/sounds rakho", "Game/app me wahi assets lagao", "SCCMS se naye assets bhi aa sakte hain"]],
 ["GADMS", "projects.html", "Projects / my games apps", "none", "projects my games apps list منصوبے", ["Projects me saaray games/apps dekho", "Koi bhi khol kar kaam aage barhao", "Har project ka status wahi dikhta hai"]],
 ["GADMS", "planner.html", "Live Ops / events", "draft", "live ops events season tournament لائیو", ["Live Ops me event/season plan karo", "Players ko khabar SCMS se approval ke baad", "Result analytics me dekho"]],
 ["GADMS", "approvals.html", "Playtests / feedback", "none", "playtest feedback testers رائے", ["Playtests me testers ki raaye dekho", "Maslay theek karke naya build banao", "Phir dobara test karwao"]],
 ["GADMS", "inbox.html", "Player support", "draft", "player support help players کھلاڑی", ["Player Support me sawal dekho", "AI jawab draft karega, tum approve karo", "Aam sawal guide me daal do"]],
 ["BMS", "modules.html", "Modules on/off (segment)", "none", "modules business type ماڈیول", ["Modules me apna business segment chuno", "Sirf zaroori modules on rakho", "Baaki band — screen saaf rehti hai"]],
 ["BMS", "crm.html", "CRM-lite customers", "none", "crm lite customer list گاہک", ["CRM-lite me customers dekho", "Notes aur follow-up lagao", "Gehra customer kaam CMS me hota hai"]],
 ["BMS", "services.html", "Products / services list", "draft", "products services items price list مصنوعات", ["Products & Services me item add karo", "Price owner set karta hai, kabhi bhi badlo", "Wahi list invoice/POS me aati hai"]],
 ["CMS", "assistant.html", "CMS AI Assistant", "none", "assistant madadgar سوال", ["AI Assistant se customer ka sawal poochho", "Jawab tumharay data se, wajah ke saath", "Bhejna ho to approval pehle"]],
 ["CMS", "folder.html", "Customer folder / files", "none", "folder files documents دستاویز", ["Customer Folder me files rakho", "Har customer ki files alag", "Bara content device/folder par, cloud backup tumhari marzi"]],
 ["CMS", "timeline.html", "Customer timeline", "none", "timeline history sargarmi ٹائم لائن", ["Timeline me customer ki saari sargarmi dekho", "Calls, deals, notes aik jagah", "Agla follow-up wahi se lagao"]],
 ["CMS", "reports.html", "Customer reports", "none", "customer reports growth churn رپورٹ", ["Reports me customer growth dekho", "Kaun gaya, kaun aaya — wajah ke saath", "CSV export bhi hota hai"]]
];
var PAGES = {"SCMS": [["agency.html", "Agency"], ["approvals.html", "Post Approvals"], ["bio.html", "Links"], ["campaigns.html", "Campaigns"], ["cart.html", "Your Cart"], ["channels.html", "Channels"], ["checkout.html", "Checkout"], ["command.html", "Command Center"], ["composer.html", "AI Composer"], ["contacts.html", "Contacts"], ["dashboard.html", "Dashboard"], ["faq.html", "FAQs"], ["guide.html", "User Guide"], ["hub.html", "SCMS Hub — All Softwares Linked"], ["inbox.html", "Inbox"], ["index.html", "SCMS by Branleash — WhatsApp, Email & SMS Marketing for Businesses"], ["integrations.html", "Integrations"], ["login.html", "SCMS by Branleash — Sign In / Sign Up"], ["partner.html", "Partner"], ["planner.html", "Social Planner"], ["post-crm.html", "Post Results"], ["preview.html", "Post Preview"], ["reports.html", "Reports"], ["reset-password.html", "Reset Password"], ["reviews.html", "Reviews"], ["services.html", "Services & Plans"], ["social_inbox.html", "Social Inbox"], ["status.html", "Service Status"], ["subscription.html", "Choose Your Plan"], ["team.html", "My Team"], ["terms.html", "Terms & Conditions"]], "SCCMS": [["agency.html", "Pro Editing Suite"], ["ai-tools.html", "AI Tools"], ["approvals.html", "Approval Center"], ["bio.html", "Brand Brain"], ["campaigns.html", "Handoff to SCCMS by Branleash"], ["cart.html", "Your Cart"], ["channels.html", "Design Studio"], ["checkout.html", "Checkout"], ["command.html", "Command Center"], ["composer.html", "Copy Studio"], ["contacts.html", "Contacts"], ["dashboard.html", "Dashboard"], ["editor.html", "Pro Editor"], ["export.html", "Export to SCCMS by Branleash"], ["faq.html", "FAQs"], ["guide.html", "User Guide"], ["hub.html", "Branleash Hub — All Softwares Linked"], ["inbox.html", "Asset Library"], ["index.html", "SCCMS — Social Content Creation Management System"], ["integrations.html", "Integrations"], ["login.html", "SCCMS — Sign In / Sign Up"], ["partner.html", "Partner"], ["planner.html", "Month Planner"], ["post-crm.html", "Video Studio"], ["preview.html", "Month Preview"], ["reports.html", "Reports"], ["reset-password.html", "Reset Password"], ["reviews.html", "Reviews"], ["services.html", "3D Animation Studio"], ["social_inbox.html", "Render Queue"], ["status.html", "Repurpose Studio"], ["studio3d.html", "3D / Cartoon Studio"], ["subscription.html", "Choose Your Plan"], ["team.html", "My Team"], ["templates.html", "Templates"], ["terms.html", "Terms & Conditions"], ["voiceover.html", "Voiceover & Subtitles"]], "GADMS": [["agency.html", "Agency"], ["ai-tools.html", "AI Game Tools"], ["approvals.html", "Playtests"], ["apps.html", "App Builder"], ["assets.html", "Asset Library"], ["bio.html", "Studio Links"], ["builder.html", "Level Builder"], ["builds.html", "Builds & Testing"], ["campaigns.html", "My Games"], ["cart.html", "Your Cart"], ["channels.html", "Publish"], ["characters.html", "Characters & Story"], ["checkout.html", "Checkout"], ["collab.html", "Team Collaboration"], ["command.html", "Command Center"], ["composer.html", "AI Game Designer"], ["contacts.html", "Players"], ["dashboard.html", "Dashboard"], ["faq.html", "FAQs"], ["graphics.html", "Graphics Studio"], ["guide.html", "User Guide"], ["hub.html", "Branleash Hub — All Softwares Linked"], ["inbox.html", "Player Support"], ["index.html", "GADMS — Design, Build & Publish Your Game | HiFive Matrix"], ["integrations.html", "Integrations"], ["login.html", "GADMS — Sign In / Sign Up"], ["monetisation.html", "Monetisation"], ["partner.html", "Partner"], ["planner.html", "Live Ops"], ["play.html", "Play Templates"], ["post-crm.html", "Game Results"], ["preview.html", "Game Preview"], ["projects.html", "Projects"], ["publishing.html", "Publishing & Stores"], ["reports.html", "Analytics"], ["reset-password.html", "Reset Password"], ["reviews.html", "Player Reviews"], ["services.html", "Services"], ["social_inbox.html", "Social Inbox"], ["status.html", "Service Status"], ["subscription.html", "Monetise"], ["team.html", "My Team"], ["terms.html", "Terms"]], "BMS": [["accounting.html", "Accounting & Billing"], ["agency.html", "Agency"], ["approvals.html", "Approvals"], ["bio.html", "Business Profile"], ["booking.html", "Appointments & Bookings"], ["branches.html", "Multi-branch"], ["campaigns.html", "Sales & Invoices"], ["cart.html", "Point of Sale"], ["channels.html", "Inventory"], ["checkout.html", "Checkout"], ["command.html", "Command Center"], ["composer.html", "AI Composer"], ["contacts.html", "Customers & Suppliers"], ["crm.html", "CRM-lite"], ["dashboard.html", "Dashboard"], ["faq.html", "FAQs"], ["guide.html", "User Guide"], ["hrms.html", "HRMS"], ["hub.html", "Branleash Hub — All Softwares Linked"], ["inbox.html", "Inbox"], ["index.html", "BMS — Business Management System"], ["integrations.html", "Integrations"], ["inventory.html", "Inventory"], ["login.html", "BMS — Sign In / Sign Up"], ["modules.html", "Modules"], ["partner.html", "Partner"], ["payroll.html", "Payroll"], ["planner.html", "Appointments & Bookings"], ["pos.html", "Point of Sale"], ["post-crm.html", "Customer Records"], ["preview.html", "Preview"], ["reports.html", "Reports & Analytics"], ["reset-password.html", "Reset Password"], ["reviews.html", "Reviews"], ["services.html", "Products & Services"], ["social_inbox.html", "Social Inbox"], ["status.html", "Service Status"], ["subscription.html", "Choose Your Plan"], ["support-desk.html", "Support Desk"], ["team.html", "Staff & Team"], ["terms.html", "Terms & Conditions"]], "CMS": [["agency.html", "Agency"], ["approvals.html", "Post Approvals"], ["assistant.html", "AI Assistant"], ["automation.html", "Automation"], ["bio.html", "Links"], ["cart.html", "Your Cart"], ["channels.html", "Channels"], ["checkout.html", "Checkout"], ["command.html", "Command Center"], ["contacts.html", "Contacts"], ["customers.html", "Customers"], ["dashboard.html", "Dashboard"], ["deals.html", "Pipeline"], ["faq.html", "FAQs"], ["folder.html", "Customer Folder"], ["forms.html", "Lead Forms"], ["guide.html", "User Guide"], ["hub.html", "Branleash Hub — All Softwares Linked"], ["inbox.html", "Inbox"], ["index.html", "Branleash CMS — Customer Management | HiFive Matrix"], ["integrations.html", "Integrations"], ["login.html", "Branleash CMS — Sign In / Sign Up"], ["partner.html", "Partner"], ["reports.html", "Reports"], ["reset-password.html", "Reset Password"], ["reviews.html", "Reviews"], ["segments.html", "Segments"], ["services.html", "Services & Plans"], ["social_inbox.html", "Social Inbox"], ["sources.html", "Contact Sources"], ["status.html", "Service Status"], ["subscription.html", "Choose Your Plan"], ["tasks.html", "Tasks"], ["team.html", "My Team"], ["templates.html", "Templates"], ["terms.html", "Terms & Conditions"], ["tickets.html", "Tickets"], ["timeline.html", "Timeline"]]};

var APPS_EN = {
SCMS:{does:"Send and manage marketing: campaigns, planner, inbox, contacts, channels, reports, wallet, teams/agency, reviews, integrations (optional GHL, cloud backup).",
honest:"Customer WhatsApp/Meta sending: Coming Soon until connected. Anything not connected is labelled Coming Soon."},
SCCMS:{does:"Create content: templates, design studio, pro video editor, AI image/video/avatar (credits), cartoon/3D, voiceover/subtitles, brand kit, bulk create, export PNG/MP4/PDF/PPTX.",
honest:"Paid AI video/voice/render uses customer credits or your own key, with calculation and approval first. Large content stays on your device/folder; optional paid cloud backup."},
GADMS:{does:"Build games and apps without coding: play templates, level builder, character designer, graphics studio, app builder, export playable HTML5/app file, store kit, monetisation, team collaboration, live ops and analytics.",
honest:"Play/App Store publishing, cloud builds, push/ads/IAP and live multiplayer: Coming Soon until store/company accounts are connected. The export file works today."},
BMS:{does:"Run the whole business: staff/attendance, salary/payroll, accounts/invoices/ledger, stock/inventory, POS billing, appointments/booking, support desk, CRM-lite, multi-branch, reports, and segment modules you can switch on or off.",
honest:"FBR e-invoicing, bank feeds, biometric, barcode and card terminal: Coming Soon."},
CMS:{does:"Look after customers: Customer 360, lead scoring with reasons, duplicate merge, import wizard, pipeline/deals, weighted forecast, segments, forms, automation, tasks/reminders, tickets, timeline and reports.",
honest:"Live WhatsApp/Email sending: Coming Soon until connected. Opt-in only, with calculation and approval first. No bulk DMs, ever."}
};
window.BranleashKB = { apps: APPS, appsEn: APPS_EN, intents: INTENTS, pages: PAGES };
})();

/* v21 added services knowledge: landing/funnel + website builder + Meta/Google ads drafts in SCMS; QR menu + loyalty in BMS; e-sign in BMS/CMS; voice call/IVR + webinar plan in SCMS/Branleash AI. Live ads, voice provider and webinar streaming are Coming Soon until account/provider connection; drafts/plans work in browser, paid work needs calculation + approval. Courses are UniBiz separate plan, not added here. */
