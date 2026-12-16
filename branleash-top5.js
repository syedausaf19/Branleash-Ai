/* Branleash AI v31 — top-5 level layer: Business Memory (Projects/Memory pattern),
   Routines (scheduled tasks pattern), size-wise Command Library (Skills pattern),
   Work analytics, keyboard shortcuts. Honest limits: memory + routines live on
   this device; a routine runs when Branleash AI is open (server scheduling is
   Coming Soon). Paid work still goes through the total-bill popup + approval.
   Branleash AI stays complementary: no separate AI subscription, operates only
   subscribed softwares, explains all five. */
(function(){
"use strict";
var KEYS=["memory","memory_sub","biz_name","industry","city","audience","tone","offers","dont","size","small","medium","large","save","saved","clear","routines","routines_sub","command","daily","weekly","add","run_now","del","due","library","library_sub","shortcuts","close","analytics","records","committed","by_software","profile_note","routine_note","no_routines","sizes_h","small_b","medium_b","large_b","edit_first","day","time",
"t_s1","t_s2","t_s3","t_s4","t_s5","t_m1","t_m2","t_m3","t_m4","t_m5","t_l1","t_l2","t_l3","t_l4","t_l5"];
var L={
en:["🧠 Business Memory","Tell Branleash AI once — every command uses it.","Business name","Industry / what you sell","City / area","Your customers","Brand tone","Main offers / prices","Never say / avoid","Business size","Small","Medium","Large","Save memory","✅ Memory saved","Clear","⏰ Routines","Repeat commands — daily or weekly.","Command","Daily","Weekly","＋ Add routine","▶ Run now","Delete","⏰ Routine due","📚 Command Library","Ready commands for your business size. Tap — edit — send.","⌨️ Shortcuts","Close","📈 Work analytics","work records","approved cap total","By software","Saved on this device only. Customer data is never used for training.","A routine reminds you and runs when Branleash AI is open. Always-on server scheduling is Coming Soon — nothing sends or spends without your approval.","No routines yet.","Built for every business size","One person / one shop: daily post, price replies, invoice + stock, lead follow-up — one command, approval before any cost.","Growing team: weekly content plan, campaign calculation, sales report + forecast, reviews, approvals in one desk.","Multi-branch / agency: branch reports, client reports, monthly budget allocation, team tasks, competitor plan — caps and audit trail first.","Filled in the composer — edit it, then send.","Day","Time",
"Today's post","Price reply draft","Invoice + stock check","Weekly offer video","Follow up leads","Weekly content plan","Campaign with calculation","Sales report + forecast","Review replies","Game / app promotion","Multi-branch report","Agency client report","Monthly budget plan","Team tasks + approvals","Competitor + market plan"],
"roman-ur":["🧠 Business Memory","Aik dafa batao — har command me ye use hoga.","Business ka naam","Industry / kya bechte ho","City / area","Tumhare customers","Brand tone","Main offers / prices","Kabhi na kaho / avoid","Business size","Small","Medium","Large","Memory save karo","✅ Memory save ho gayi","Clear","⏰ Routines","Repeat commands — daily ya weekly.","Command","Daily","Weekly","＋ Routine add karo","▶ Abhi chalao","Delete","⏰ Routine ka waqt","📚 Command Library","Tumhare business size ke ready commands. Tap — edit — send.","⌨️ Shortcuts","Band karo","📈 Work analytics","work records","approved cap total","Software ke hisaab se","Sirf is device par save hai. Customer data training ke liye kabhi nahi.","Routine yaad dilata hai aur Branleash AI khula ho to chalta hai. Always-on server scheduling Coming Soon hai — approval ke baghair kuch send/kharch nahi hota.","Abhi koi routine nahi.","Har business size ke liye bana hai","Aik banda / aik dukaan: daily post, price replies, invoice + stock, lead follow-up — aik command, cost se pehle approval.","Barhti team: weekly content plan, campaign calculation, sales report + forecast, reviews, approvals aik desk par.","Multi-branch / agency: branch reports, client reports, monthly budget allocation, team tasks, competitor plan — caps aur audit trail pehle.","Composer me bhar diya — edit karo, phir bhejo.","Din","Waqt",
"Aaj ki post","Price reply draft","Invoice + stock check","Weekly offer video","Leads follow up","Weekly content plan","Calculation ke saath campaign","Sales report + forecast","Review replies","Game / app promotion","Multi-branch report","Agency client report","Monthly budget plan","Team tasks + approvals","Competitor + market plan"],
ur:["🧠 کاروباری یادداشت","ایک بار بتائیں — ہر کمانڈ میں استعمال ہوگی۔","کاروبار کا نام","صنعت / کیا بیچتے ہیں","شہر / علاقہ","آپ کے گاہک","برانڈ کا انداز","اہم آفرز / قیمتیں","کبھی نہ کہیں / پرہیز","کاروبار کا سائز","چھوٹا","درمیانہ","بڑا","یادداشت محفوظ کریں","✅ یادداشت محفوظ ہو گئی","صاف کریں","⏰ معمولات","دہرائی جانے والی کمانڈز — روزانہ یا ہفتہ وار۔","کمانڈ","روزانہ","ہفتہ وار","＋ معمول شامل کریں","▶ ابھی چلائیں","حذف کریں","⏰ معمول کا وقت","📚 کمانڈ لائبریری","آپ کے کاروباری سائز کی تیار کمانڈز۔ دبائیں — بدلیں — بھیجیں۔","⌨️ شارٹ کٹس","بند کریں","📈 کام کا تجزیہ","کام کے ریکارڈ","منظور شدہ حد کا مجموعہ","سافٹ ویئر کے لحاظ سے","صرف اس ڈیوائس پر محفوظ ہے۔ گاہک کا ڈیٹا تربیت کے لیے کبھی استعمال نہیں ہوتا۔","معمول یاد دلاتا ہے اور Branleash AI کھلا ہو تو چلتا ہے۔ ہمیشہ آن سرور شیڈولنگ جلد آ رہی ہے — منظوری کے بغیر کچھ نہیں بھیجا یا خرچ ہوتا۔","ابھی کوئی معمول نہیں۔","ہر کاروباری سائز کے لیے","ایک شخص / ایک دکان: روزانہ پوسٹ، قیمت کے جواب، انوائس + اسٹاک، لیڈ فالو اپ — ایک کمانڈ، لاگت سے پہلے منظوری۔","بڑھتی ٹیم: ہفتہ وار مواد منصوبہ، مہم کا حساب، فروخت رپورٹ + پیش گوئی، جائزے، منظوریاں ایک جگہ۔","کئی شاخیں / ایجنسی: شاخ رپورٹس، کلائنٹ رپورٹس، ماہانہ بجٹ، ٹیم کام، حریف منصوبہ — حدیں اور آڈٹ پہلے۔","کمپوزر میں بھر دیا — بدلیں، پھر بھیجیں۔","دن","وقت",
"آج کی پوسٹ","قیمت جواب مسودہ","انوائس + اسٹاک جانچ","ہفتہ وار آفر ویڈیو","لیڈز فالو اپ","ہفتہ وار مواد منصوبہ","حساب کے ساتھ مہم","فروخت رپورٹ + پیش گوئی","جائزہ جوابات","گیم / ایپ تشہیر","کئی شاخوں کی رپورٹ","ایجنسی کلائنٹ رپورٹ","ماہانہ بجٹ منصوبہ","ٹیم کام + منظوریاں","حریف + مارکیٹ منصوبہ"],
ar:["🧠 ذاكرة العمل","أخبر مرة واحدة — يُستخدم في كل أمر.","اسم العمل","القطاع / ماذا تبيع","المدينة / المنطقة","عملاؤك","أسلوب العلامة","العروض / الأسعار الرئيسية","لا تقل أبداً / تجنّب","حجم العمل","صغير","متوسط","كبير","حفظ الذاكرة","✅ حُفظت الذاكرة","مسح","⏰ الروتينات","أوامر متكررة — يومياً أو أسبوعياً.","الأمر","يومي","أسبوعي","＋ إضافة روتين","▶ تشغيل الآن","حذف","⏰ حان وقت الروتين","📚 مكتبة الأوامر","أوامر جاهزة لحجم عملك. اضغط — عدّل — أرسل.","⌨️ الاختصارات","إغلاق","📈 تحليلات العمل","سجلات عمل","مجموع الحد المعتمد","حسب البرنامج","محفوظ على هذا الجهاز فقط. بيانات العملاء لا تُستخدم للتدريب أبداً.","الروتين يذكّرك ويعمل عندما يكون Branleash AI مفتوحاً. الجدولة الدائمة على الخادم قادمة قريباً — لا إرسال أو إنفاق دون موافقتك.","لا روتينات بعد.","مصمم لكل حجم عمل","شخص واحد / متجر واحد: منشور يومي، ردود الأسعار، فاتورة + مخزون، متابعة العملاء — أمر واحد، موافقة قبل أي تكلفة.","فريق متنامٍ: خطة محتوى أسبوعية، حساب الحملة، تقرير مبيعات + توقع، مراجعات، موافقات في مكان واحد.","فروع متعددة / وكالة: تقارير الفروع، تقارير العملاء، ميزانية شهرية، مهام الفريق، خطة المنافسين — الحدود وسجل التدقيق أولاً.","مُلئ في المحرر — عدّله ثم أرسل.","اليوم","الوقت",
"منشور اليوم","مسودة رد السعر","فاتورة + فحص المخزون","فيديو عرض أسبوعي","متابعة العملاء","خطة محتوى أسبوعية","حملة مع الحساب","تقرير مبيعات + توقع","ردود المراجعات","ترويج لعبة / تطبيق","تقرير فروع متعددة","تقرير عميل وكالة","خطة ميزانية شهرية","مهام فريق + موافقات","خطة منافسين + سوق"],
fa:["🧠 حافظه کسب‌وکار","یک بار بگویید — در هر دستور استفاده می‌شود.","نام کسب‌وکار","صنعت / چه می‌فروشید","شهر / منطقه","مشتریان شما","لحن برند","پیشنهادها / قیمت‌های اصلی","هرگز نگویید / پرهیز","اندازه کسب‌وکار","کوچک","متوسط","بزرگ","ذخیره حافظه","✅ حافظه ذخیره شد","پاک کردن","⏰ روتین‌ها","دستورهای تکراری — روزانه یا هفتگی.","دستور","روزانه","هفتگی","＋ افزودن روتین","▶ اجرا کن","حذف","⏰ وقت روتین","📚 کتابخانه دستورها","دستورهای آماده برای اندازه کسب‌وکار شما. بزنید — ویرایش — ارسال.","⌨️ میانبرها","بستن","📈 تحلیل کار","رکورد کار","مجموع سقف تأییدشده","بر اساس نرم‌افزار","فقط روی این دستگاه ذخیره است. داده مشتری هرگز برای آموزش استفاده نمی‌شود.","روتین یادآوری می‌کند و وقتی Branleash AI باز است اجرا می‌شود. زمان‌بندی همیشگی سرور به‌زودی می‌آید — بدون تأیید شما چیزی ارسال یا خرج نمی‌شود.","هنوز روتینی نیست.","برای هر اندازه کسب‌وکار","یک نفر / یک فروشگاه: پست روزانه، پاسخ قیمت، فاکتور + موجودی، پیگیری سرنخ — یک دستور، تأیید قبل از هزینه.","تیم در حال رشد: برنامه محتوای هفتگی، محاسبه کمپین، گزارش فروش + پیش‌بینی، نظرات، تأییدها در یک میز.","چند شعبه / آژانس: گزارش شعبه‌ها، گزارش مشتری، بودجه ماهانه، وظایف تیم، برنامه رقیب — سقف‌ها و سابقه حسابرسی اول.","در ویرایشگر پر شد — ویرایش کنید، بعد بفرستید.","روز","زمان",
"پست امروز","پیش‌نویس پاسخ قیمت","فاکتور + بررسی موجودی","ویدیوی پیشنهاد هفتگی","پیگیری سرنخ‌ها","برنامه محتوای هفتگی","کمپین با محاسبه","گزارش فروش + پیش‌بینی","پاسخ نظرات","تبلیغ بازی / اپ","گزارش چند شعبه","گزارش مشتری آژانس","برنامه بودجه ماهانه","وظایف تیم + تأییدها","برنامه رقیب + بازار"],
hi:["🧠 व्यवसाय स्मृति","एक बार बताएँ — हर कमांड में उपयोग होगा।","व्यवसाय का नाम","उद्योग / क्या बेचते हैं","शहर / क्षेत्र","आपके ग्राहक","ब्रांड का अंदाज़","मुख्य ऑफ़र / कीमतें","कभी न कहें / बचें","व्यवसाय का आकार","छोटा","मध्यम","बड़ा","स्मृति सहेजें","✅ स्मृति सहेजी गई","साफ़ करें","⏰ रूटीन","दोहराई जाने वाली कमांड — रोज़ या साप्ताहिक।","कमांड","रोज़","साप्ताहिक","＋ रूटीन जोड़ें","▶ अभी चलाएँ","हटाएँ","⏰ रूटीन का समय","📚 कमांड लाइब्रेरी","आपके व्यवसाय आकार की तैयार कमांड। दबाएँ — बदलें — भेजें।","⌨️ शॉर्टकट","बंद करें","📈 कार्य विश्लेषण","कार्य रिकॉर्ड","स्वीकृत सीमा कुल","सॉफ़्टवेयर के अनुसार","केवल इस डिवाइस पर सहेजा है। ग्राहक डेटा प्रशिक्षण के लिए कभी उपयोग नहीं होता।","रूटीन याद दिलाता है और Branleash AI खुला हो तो चलता है। हमेशा-ऑन सर्वर शेड्यूलिंग जल्द आ रही है — आपकी स्वीकृति बिना कुछ नहीं भेजा या खर्च होता।","अभी कोई रूटीन नहीं।","हर व्यवसाय आकार के लिए","एक व्यक्ति / एक दुकान: रोज़ पोस्ट, कीमत जवाब, इनवॉइस + स्टॉक, लीड फॉलो-अप — एक कमांड, लागत से पहले स्वीकृति।","बढ़ती टीम: साप्ताहिक सामग्री योजना, अभियान हिसाब, बिक्री रिपोर्ट + पूर्वानुमान, समीक्षाएँ, स्वीकृतियाँ एक जगह।","कई शाखाएँ / एजेंसी: शाखा रिपोर्ट, ग्राहक रिपोर्ट, मासिक बजट, टीम कार्य, प्रतियोगी योजना — सीमाएँ और ऑडिट पहले।","कंपोज़र में भर दिया — बदलें, फिर भेजें।","दिन","समय",
"आज की पोस्ट","कीमत जवाब ड्राफ़्ट","इनवॉइस + स्टॉक जाँच","साप्ताहिक ऑफ़र वीडियो","लीड फॉलो-अप","साप्ताहिक सामग्री योजना","हिसाब के साथ अभियान","बिक्री रिपोर्ट + पूर्वानुमान","समीक्षा जवाब","गेम / ऐप प्रचार","कई शाखा रिपोर्ट","एजेंसी ग्राहक रिपोर्ट","मासिक बजट योजना","टीम कार्य + स्वीकृतियाँ","प्रतियोगी + बाज़ार योजना"],
bn:["🧠 ব্যবসার স্মৃতি","একবার বলুন — প্রতিটি কমান্ডে ব্যবহার হবে।","ব্যবসার নাম","শিল্প / কী বিক্রি করেন","শহর / এলাকা","আপনার গ্রাহক","ব্র্যান্ডের ধরন","প্রধান অফার / দাম","কখনো বলবেন না / এড়িয়ে চলুন","ব্যবসার আকার","ছোট","মাঝারি","বড়","স্মৃতি সংরক্ষণ","✅ স্মৃতি সংরক্ষিত","মুছুন","⏰ রুটিন","বারবার কমান্ড — দৈনিক বা সাপ্তাহিক।","কমান্ড","দৈনিক","সাপ্তাহিক","＋ রুটিন যোগ করুন","▶ এখন চালান","মুছুন","⏰ রুটিনের সময়","📚 কমান্ড লাইব্রেরি","আপনার ব্যবসার আকারের তৈরি কমান্ড। চাপুন — বদলান — পাঠান।","⌨️ শর্টকাট","বন্ধ করুন","📈 কাজের বিশ্লেষণ","কাজের রেকর্ড","অনুমোদিত সীমার মোট","সফটওয়্যার অনুযায়ী","শুধু এই ডিভাইসে সংরক্ষিত। গ্রাহকের ডেটা প্রশিক্ষণে কখনো ব্যবহার হয় না।","রুটিন মনে করিয়ে দেয় এবং Branleash AI খোলা থাকলে চলে। সবসময়-চালু সার্ভার সময়সূচি শীঘ্রই আসছে — অনুমোদন ছাড়া কিছু পাঠানো বা খরচ হয় না।","এখনো রুটিন নেই।","প্রতিটি ব্যবসার আকারের জন্য","একজন / একটি দোকান: দৈনিক পোস্ট, দামের উত্তর, ইনভয়েস + স্টক, লিড ফলো-আপ — এক কমান্ড, খরচের আগে অনুমোদন।","বাড়ন্ত দল: সাপ্তাহিক কনটেন্ট পরিকল্পনা, ক্যাম্পেইন হিসাব, বিক্রয় রিপোর্ট + পূর্বাভাস, রিভিউ, অনুমোদন এক জায়গায়।","একাধিক শাখা / এজেন্সি: শাখা রিপোর্ট, ক্লায়েন্ট রিপোর্ট, মাসিক বাজেট, দলের কাজ, প্রতিযোগী পরিকল্পনা — সীমা ও অডিট আগে।","কম্পোজারে ভরা হয়েছে — বদলান, তারপর পাঠান।","দিন","সময়",
"আজকের পোস্ট","দামের উত্তর খসড়া","ইনভয়েস + স্টক যাচাই","সাপ্তাহিক অফার ভিডিও","লিড ফলো-আপ","সাপ্তাহিক কনটেন্ট পরিকল্পনা","হিসাবসহ ক্যাম্পেইন","বিক্রয় রিপোর্ট + পূর্বাভাস","রিভিউ উত্তর","গেম / অ্যাপ প্রচার","একাধিক শাখা রিপোর্ট","এজেন্সি ক্লায়েন্ট রিপোর্ট","মাসিক বাজেট পরিকল্পনা","দলের কাজ + অনুমোদন","প্রতিযোগী + বাজার পরিকল্পনা"],
es:["🧠 Memoria del negocio","Dilo una vez — se usa en cada comando.","Nombre del negocio","Sector / qué vendes","Ciudad / zona","Tus clientes","Tono de marca","Ofertas / precios principales","Nunca decir / evitar","Tamaño del negocio","Pequeño","Mediano","Grande","Guardar memoria","✅ Memoria guardada","Borrar","⏰ Rutinas","Comandos repetidos — diarios o semanales.","Comando","Diario","Semanal","＋ Añadir rutina","▶ Ejecutar ahora","Eliminar","⏰ Rutina debida","📚 Biblioteca de comandos","Comandos listos para tu tamaño de negocio. Toca — edita — envía.","⌨️ Atajos","Cerrar","📈 Análisis de trabajo","registros de trabajo","total de límite aprobado","Por software","Guardado solo en este dispositivo. Los datos de clientes nunca se usan para entrenar.","Una rutina te recuerda y se ejecuta con Branleash AI abierto. La programación permanente en servidor llega pronto — nada se envía ni se gasta sin tu aprobación.","Aún no hay rutinas.","Para cada tamaño de negocio","Una persona / una tienda: publicación diaria, respuestas de precio, factura + stock, seguimiento de clientes — un comando, aprobación antes de cualquier costo.","Equipo en crecimiento: plan semanal de contenido, cálculo de campaña, informe de ventas + previsión, reseñas, aprobaciones en un escritorio.","Varias sucursales / agencia: informes de sucursal y cliente, presupuesto mensual, tareas del equipo, plan de competencia — límites y auditoría primero.","Rellenado en el editor — edítalo y envía.","Día","Hora",
"Publicación de hoy","Borrador de respuesta de precio","Factura + revisión de stock","Video de oferta semanal","Seguimiento de clientes","Plan semanal de contenido","Campaña con cálculo","Ventas + previsión","Respuestas a reseñas","Promoción juego / app","Informe multisucursal","Informe de cliente de agencia","Plan de presupuesto mensual","Tareas + aprobaciones","Competencia + mercado"],
fr:["🧠 Mémoire d'entreprise","Dites-le une fois — utilisé dans chaque commande.","Nom de l'entreprise","Secteur / ce que vous vendez","Ville / zone","Vos clients","Ton de marque","Offres / prix principaux","Ne jamais dire / éviter","Taille de l'entreprise","Petite","Moyenne","Grande","Enregistrer la mémoire","✅ Mémoire enregistrée","Effacer","⏰ Routines","Commandes répétées — quotidiennes ou hebdomadaires.","Commande","Quotidien","Hebdomadaire","＋ Ajouter une routine","▶ Exécuter","Supprimer","⏰ Routine due","📚 Bibliothèque de commandes","Commandes prêtes pour votre taille d'entreprise. Touchez — modifiez — envoyez.","⌨️ Raccourcis","Fermer","📈 Analyse du travail","enregistrements de travail","total du plafond approuvé","Par logiciel","Enregistré sur cet appareil uniquement. Les données clients ne servent jamais à l'entraînement.","Une routine vous rappelle et s'exécute quand Branleash AI est ouvert. La planification serveur permanente arrive bientôt — rien n'est envoyé ni dépensé sans votre approbation.","Aucune routine pour l'instant.","Pour chaque taille d'entreprise","Une personne / une boutique : publication quotidienne, réponses prix, facture + stock, suivi prospects — une commande, approbation avant tout coût.","Équipe en croissance : plan de contenu hebdomadaire, calcul de campagne, rapport ventes + prévision, avis, approbations en un bureau.","Multi-succursales / agence : rapports succursales et clients, budget mensuel, tâches d'équipe, plan concurrence — plafonds et audit d'abord.","Rempli dans l'éditeur — modifiez, puis envoyez.","Jour","Heure",
"Publication du jour","Brouillon réponse prix","Facture + contrôle stock","Vidéo offre hebdomadaire","Suivi prospects","Plan contenu hebdomadaire","Campagne avec calcul","Ventes + prévision","Réponses aux avis","Promotion jeu / app","Rapport multi-succursales","Rapport client agence","Plan budget mensuel","Tâches + approbations","Concurrence + marché"],
pt:["🧠 Memória do negócio","Diga uma vez — usado em cada comando.","Nome do negócio","Setor / o que você vende","Cidade / área","Seus clientes","Tom da marca","Ofertas / preços principais","Nunca dizer / evitar","Tamanho do negócio","Pequeno","Médio","Grande","Salvar memória","✅ Memória salva","Limpar","⏰ Rotinas","Comandos repetidos — diários ou semanais.","Comando","Diário","Semanal","＋ Adicionar rotina","▶ Executar agora","Excluir","⏰ Rotina devida","📚 Biblioteca de comandos","Comandos prontos para o tamanho do seu negócio. Toque — edite — envie.","⌨️ Atalhos","Fechar","📈 Análise de trabalho","registros de trabalho","total do limite aprovado","Por software","Salvo apenas neste dispositivo. Dados de clientes nunca são usados para treinamento.","Uma rotina lembra você e roda com o Branleash AI aberto. Agendamento permanente no servidor em breve — nada é enviado ou gasto sem sua aprovação.","Ainda sem rotinas.","Para cada tamanho de negócio","Uma pessoa / uma loja: post diário, respostas de preço, fatura + estoque, follow-up de leads — um comando, aprovação antes de qualquer custo.","Equipe crescendo: plano semanal de conteúdo, cálculo de campanha, relatório de vendas + previsão, avaliações, aprovações em uma mesa.","Várias filiais / agência: relatórios de filial e cliente, orçamento mensal, tarefas da equipe, plano de concorrência — limites e auditoria primeiro.","Preenchido no editor — edite e envie.","Dia","Hora",
"Post de hoje","Rascunho resposta preço","Fatura + checar estoque","Vídeo oferta semanal","Follow-up leads","Plano semanal conteúdo","Campanha com cálculo","Vendas + previsão","Respostas avaliações","Promoção jogo / app","Relatório multifilial","Relatório cliente agência","Plano orçamento mensal","Tarefas + aprovações","Concorrência + mercado"],
tr:["🧠 İşletme Hafızası","Bir kez söyleyin — her komutta kullanılır.","İşletme adı","Sektör / ne satıyorsunuz","Şehir / bölge","Müşterileriniz","Marka tonu","Ana teklifler / fiyatlar","Asla söyleme / kaçının","İşletme boyutu","Küçük","Orta","Büyük","Hafızayı kaydet","✅ Hafıza kaydedildi","Temizle","⏰ Rutinler","Tekrarlanan komutlar — günlük veya haftalık.","Komut","Günlük","Haftalık","＋ Rutin ekle","▶ Şimdi çalıştır","Sil","⏰ Rutin zamanı","📚 Komut Kütüphanesi","İşletme boyutunuza hazır komutlar. Dokunun — düzenleyin — gönderin.","⌨️ Kısayollar","Kapat","📈 İş analitiği","iş kaydı","onaylanan limit toplamı","Yazılıma göre","Yalnızca bu cihazda saklanır. Müşteri verisi eğitim için asla kullanılmaz.","Rutin hatırlatır ve Branleash AI açıkken çalışır. Her zaman açık sunucu zamanlaması yakında — onayınız olmadan hiçbir şey gönderilmez veya harcanmaz.","Henüz rutin yok.","Her işletme boyutu için","Bir kişi / bir mağaza: günlük gönderi, fiyat yanıtları, fatura + stok, potansiyel müşteri takibi — tek komut, maliyetten önce onay.","Büyüyen ekip: haftalık içerik planı, kampanya hesabı, satış raporu + tahmin, yorumlar, onaylar tek masada.","Çok şubeli / ajans: şube ve müşteri raporları, aylık bütçe, ekip görevleri, rakip planı — önce limitler ve denetim.","Editöre dolduruldu — düzenleyin, sonra gönderin.","Gün","Saat",
"Bugünün gönderisi","Fiyat yanıt taslağı","Fatura + stok kontrolü","Haftalık teklif videosu","Müşteri takibi","Haftalık içerik planı","Hesaplı kampanya","Satış + tahmin","Yorum yanıtları","Oyun / uygulama tanıtımı","Çok şube raporu","Ajans müşteri raporu","Aylık bütçe planı","Görevler + onaylar","Rakip + pazar planı"],
id:["🧠 Memori Bisnis","Katakan sekali — dipakai di setiap perintah.","Nama bisnis","Industri / yang Anda jual","Kota / area","Pelanggan Anda","Nada merek","Penawaran / harga utama","Jangan pernah katakan / hindari","Ukuran bisnis","Kecil","Menengah","Besar","Simpan memori","✅ Memori tersimpan","Hapus","⏰ Rutinitas","Perintah berulang — harian atau mingguan.","Perintah","Harian","Mingguan","＋ Tambah rutinitas","▶ Jalankan sekarang","Hapus","⏰ Rutinitas jatuh tempo","📚 Pustaka Perintah","Perintah siap untuk ukuran bisnis Anda. Ketuk — edit — kirim.","⌨️ Pintasan","Tutup","📈 Analitik kerja","catatan kerja","total batas disetujui","Menurut perangkat lunak","Tersimpan hanya di perangkat ini. Data pelanggan tidak pernah dipakai untuk pelatihan.","Rutinitas mengingatkan dan berjalan saat Branleash AI terbuka. Penjadwalan server selalu aktif segera hadir — tidak ada yang dikirim atau dibelanjakan tanpa persetujuan Anda.","Belum ada rutinitas.","Untuk setiap ukuran bisnis","Satu orang / satu toko: postingan harian, balasan harga, faktur + stok, tindak lanjut prospek — satu perintah, persetujuan sebelum biaya.","Tim bertumbuh: rencana konten mingguan, perhitungan kampanye, laporan penjualan + perkiraan, ulasan, persetujuan dalam satu meja.","Multi-cabang / agensi: laporan cabang & klien, anggaran bulanan, tugas tim, rencana pesaing — batas & audit dulu.","Terisi di editor — edit, lalu kirim.","Hari","Waktu",
"Postingan hari ini","Draf balasan harga","Faktur + cek stok","Video penawaran mingguan","Tindak lanjut prospek","Rencana konten mingguan","Kampanye dengan perhitungan","Penjualan + perkiraan","Balasan ulasan","Promosi game / aplikasi","Laporan multi-cabang","Laporan klien agensi","Rencana anggaran bulanan","Tugas + persetujuan","Pesaing + pasar"],
zh:["🧠 业务记忆","说一次——每个命令都会使用。","业务名称","行业 / 您销售什么","城市 / 区域","您的客户","品牌语气","主要优惠 / 价格","绝不说 / 避免","业务规模","小型","中型","大型","保存记忆","✅ 记忆已保存","清除","⏰ 例行任务","重复命令——每日或每周。","命令","每日","每周","＋ 添加例行任务","▶ 立即运行","删除","⏰ 例行任务到期","📚 命令库","适合您业务规模的现成命令。点击——编辑——发送。","⌨️ 快捷键","关闭","📈 工作分析","工作记录","已批准上限总计","按软件","仅保存在此设备上。客户数据绝不用于训练。","例行任务会提醒您，并在 Branleash AI 打开时运行。常开服务器调度即将推出——未经您批准，不会发送或花费任何费用。","尚无例行任务。","适合每种业务规模","一人 / 一店：每日帖子、价格回复、发票+库存、线索跟进——一个命令，任何费用前先批准。","成长团队：每周内容计划、活动计算、销售报告+预测、评价、审批一桌搞定。","多分店 / 代理：分店与客户报告、月度预算、团队任务、竞争计划——上限与审计优先。","已填入编辑器——编辑后发送。","日","时间",
"今日帖子","价格回复草稿","发票+库存检查","每周优惠视频","线索跟进","每周内容计划","带计算的活动","销售+预测","评价回复","游戏/应用推广","多分店报告","代理客户报告","月度预算计划","任务+审批","竞争+市场计划"],
ru:["🧠 Память бизнеса","Скажите один раз — используется в каждой команде.","Название бизнеса","Отрасль / что вы продаёте","Город / район","Ваши клиенты","Тон бренда","Главные предложения / цены","Никогда не говорить / избегать","Размер бизнеса","Малый","Средний","Крупный","Сохранить память","✅ Память сохранена","Очистить","⏰ Рутины","Повторяющиеся команды — ежедневно или еженедельно.","Команда","Ежедневно","Еженедельно","＋ Добавить рутину","▶ Запустить сейчас","Удалить","⏰ Срок рутины","📚 Библиотека команд","Готовые команды для размера вашего бизнеса. Нажмите — измените — отправьте.","⌨️ Сочетания клавиш","Закрыть","📈 Аналитика работы","рабочих записей","итог утверждённого лимита","По программам","Сохраняется только на этом устройстве. Данные клиентов никогда не используются для обучения.","Рутина напоминает и запускается, когда Branleash AI открыт. Постоянное серверное расписание скоро — ничего не отправляется и не тратится без вашего одобрения.","Рутин пока нет.","Для любого размера бизнеса","Один человек / один магазин: ежедневный пост, ответы о ценах, счёт + склад, сопровождение лидов — одна команда, одобрение до любых затрат.","Растущая команда: недельный план контента, расчёт кампании, отчёт продаж + прогноз, отзывы, одобрения за одним столом.","Несколько филиалов / агентство: отчёты филиалов и клиентов, месячный бюджет, задачи команды, план конкурентов — сначала лимиты и аудит.","Заполнено в редакторе — измените и отправьте.","День","Время",
"Пост на сегодня","Черновик ответа о цене","Счёт + проверка склада","Видео недельного предложения","Сопровождение лидов","Недельный план контента","Кампания с расчётом","Продажи + прогноз","Ответы на отзывы","Продвижение игры / приложения","Отчёт по филиалам","Отчёт клиента агентства","План месячного бюджета","Задачи + одобрения","Конкуренты + рынок"],
de:["🧠 Geschäftsgedächtnis","Einmal sagen — wird in jedem Befehl genutzt.","Geschäftsname","Branche / was Sie verkaufen","Stadt / Gebiet","Ihre Kunden","Markenton","Hauptangebote / Preise","Nie sagen / vermeiden","Geschäftsgröße","Klein","Mittel","Groß","Gedächtnis speichern","✅ Gedächtnis gespeichert","Löschen","⏰ Routinen","Wiederholte Befehle — täglich oder wöchentlich.","Befehl","Täglich","Wöchentlich","＋ Routine hinzufügen","▶ Jetzt ausführen","Löschen","⏰ Routine fällig","📚 Befehlsbibliothek","Fertige Befehle für Ihre Geschäftsgröße. Tippen — bearbeiten — senden.","⌨️ Tastaturkürzel","Schließen","📈 Arbeitsanalyse","Arbeitsdatensätze","Summe genehmigtes Limit","Nach Software","Nur auf diesem Gerät gespeichert. Kundendaten werden nie für Training genutzt.","Eine Routine erinnert Sie und läuft, wenn Branleash AI offen ist. Dauerhafte Server-Planung kommt bald — nichts wird ohne Ihre Genehmigung gesendet oder ausgegeben.","Noch keine Routinen.","Für jede Geschäftsgröße","Eine Person / ein Geschäft: täglicher Post, Preisantworten, Rechnung + Bestand, Lead-Nachverfolgung — ein Befehl, Genehmigung vor Kosten.","Wachsendes Team: wöchentlicher Content-Plan, Kampagnenberechnung, Verkaufsbericht + Prognose, Bewertungen, Genehmigungen an einem Tisch.","Mehrere Filialen / Agentur: Filial- und Kundenberichte, Monatsbudget, Teamaufgaben, Wettbewerberplan — Limits und Audit zuerst.","Im Editor ausgefüllt — bearbeiten, dann senden.","Tag","Zeit",
"Heutiger Post","Entwurf Preisantwort","Rechnung + Bestandsprüfung","Video Wochenangebot","Lead-Nachverfolgung","Wöchentlicher Content-Plan","Kampagne mit Berechnung","Verkauf + Prognose","Bewertungsantworten","Spiel- / App-Werbung","Bericht mehrerer Filialen","Agentur-Kundenbericht","Monatsbudget-Plan","Aufgaben + Genehmigungen","Wettbewerber + Markt"],
ja:["🧠 ビジネスメモリ","一度伝えるだけ — すべてのコマンドで使われます。","ビジネス名","業界 / 販売するもの","都市 / エリア","お客様","ブランドトーン","主なオファー / 価格","決して言わない / 避ける","ビジネス規模","小規模","中規模","大規模","メモリを保存","✅ メモリを保存しました","クリア","⏰ ルーチン","繰り返しコマンド — 毎日または毎週。","コマンド","毎日","毎週","＋ ルーチンを追加","▶ 今すぐ実行","削除","⏰ ルーチンの時間","📚 コマンドライブラリ","ビジネス規模に合った既製コマンド。タップ — 編集 — 送信。","⌨️ ショートカット","閉じる","📈 作業分析","作業記録","承認上限の合計","ソフトウェア別","このデバイスにのみ保存されます。顧客データは学習に決して使われません。","ルーチンはリマインドし、Branleash AI が開いているときに実行されます。常時サーバースケジュールは近日公開 — 承認なしに送信や支出はされません。","ルーチンはまだありません。","あらゆるビジネス規模に","一人 / 一店舗：毎日の投稿、価格返信、請求書＋在庫、リードフォロー — 1コマンド、費用の前に承認。","成長チーム：週間コンテンツ計画、キャンペーン計算、売上レポート＋予測、レビュー、承認を一つのデスクで。","複数店舗 / 代理店：店舗・顧客レポート、月次予算、チームタスク、競合計画 — 上限と監査が先。","エディタに入力しました — 編集して送信してください。","曜日","時間",
"今日の投稿","価格返信の下書き","請求書＋在庫確認","週間オファー動画","リードフォロー","週間コンテンツ計画","計算付きキャンペーン","売上＋予測","レビュー返信","ゲーム / アプリ宣伝","複数店舗レポート","代理店顧客レポート","月次予算計画","タスク＋承認","競合＋市場計画"]
};
function lang(){try{return localStorage.getItem("branleash_lang")||"en"}catch(e){return "en"}}
function T(k){var i=KEYS.indexOf(k),a=L[lang()]||L.en;return (i>-1&&a[i])||L.en[i]||k}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function load(k,d){try{return JSON.parse(localStorage.getItem(k)||"null")||d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var TPL=[
{size:"small",t:"t_s1",apps:"SCCMS → SCMS",gate:"🚀",en:"Make today's post for my business and publish it at the best time — caption in my brand tone",ur:"Mere business ke liye aaj ki post banao aur best time par publish karo — caption mere brand tone me"},
{size:"small",t:"t_s2",apps:"CMS",gate:"✏️",en:"Draft polite price replies for new customer questions — do not send, I will approve first",ur:"Naye customers ke price sawalon ke polite replies draft karo — bhejna nahi, pehle main approve karun ga"},
{size:"small",t:"t_s3",apps:"BMS",gate:"✅",en:"Create an invoice and check stock and today's sales",ur:"Invoice banao aur stock aur aaj ki sales check karo"},
{size:"small",t:"t_s4",apps:"SCCMS → SCMS",gate:"💳",en:"Make a short weekly offer video with voiceover and subtitles — show the total bill first",ur:"Weekly offer ki short video banao voiceover aur subtitles ke saath — pehle total bill dikhao"},
{size:"small",t:"t_s5",apps:"CMS",gate:"✏️",en:"Which leads should I follow up today? Draft the messages, do not send yet",ur:"Aaj kin leads ko follow up karun? Messages draft karo, abhi bhejna nahi"},
{size:"medium",t:"t_m1",apps:"SCCMS → SCMS",gate:"✏️",en:"Plan this week's content: 5 posts, 2 videos, captions and publish times — drafts first",ur:"Is haftay ka content plan banao: 5 posts, 2 videos, captions aur publish times — pehle drafts"},
{size:"medium",t:"t_m2",apps:"SCMS",gate:"📨",en:"Send a WhatsApp campaign to opt-in customers only — full calculation and my maximum cap first",ur:"Sirf opt-in customers ko WhatsApp campaign bhejo — full calculation aur mera maximum cap pehle"},
{size:"medium",t:"t_m3",apps:"BMS → CMS",gate:"✅",en:"Show this month's sales report, top products and pipeline forecast",ur:"Is mahine ki sales report, top products aur pipeline forecast dikhao"},
{size:"medium",t:"t_m4",apps:"CMS → SCMS",gate:"✏️",en:"Draft replies to new reviews in my brand tone — I approve before posting",ur:"Naye reviews ke replies mere brand tone me draft karo — post se pehle main approve karun ga"},
{size:"medium",t:"t_m5",apps:"GADMS → SCCMS → SCMS",gate:"💳",en:"Make a small game/app promotion for my business — character, graphics and a launch post, total bill first",ur:"Mere business ke liye choti game/app promotion banao — character, graphics aur launch post, total bill pehle"},
{size:"large",t:"t_l1",apps:"BMS → CMS",gate:"✅",en:"Multi-branch report: sales, stock, staff and leads per branch, with problems highlighted",ur:"Multi-branch report: har branch ki sales, stock, staff aur leads, problems highlight kar ke"},
{size:"large",t:"t_l2",apps:"SCMS → CMS → BMS",gate:"✏️",en:"Prepare this month's client report: campaigns, leads, sales and next month's plan",ur:"Is mahine ki client report tayyar karo: campaigns, leads, sales aur aglay mahine ka plan"},
{size:"large",t:"t_l3",apps:"SCMS → SCCMS",gate:"💳",en:"Plan my monthly budget across channels with trend analysis — allocation popup before any spend",ur:"Channels par mera monthly budget trend analysis ke saath plan karo — kharch se pehle allocation popup"},
{size:"large",t:"t_l4",apps:"BMS → CMS",gate:"✅",en:"Show team tasks, pending approvals and who is waiting on what",ur:"Team tasks, pending approvals aur kon kis ka wait kar raha hai dikhao"},
{size:"large",t:"t_l5",apps:"Branleash AI",gate:"💡",en:"Analyse my competitors and market gaps for my business size — clear recommendation, no generic advice",ur:"Mere business size ke hisaab se competitors aur market gaps analyse karo — clear recommendation, generic mashwara nahi"}];
function profile(){return load("branleash_biz_profile",{})}
function context(){var p=profile(),parts=[];
 [["name","Business"],["industry","Industry"],["city","City"],["audience","Customers"],["tone","Brand tone"],["offers","Offers"],["dont","Never say"],["size","Business size"]].forEach(function(x){if(p[x[0]])parts.push(x[1]+": "+p[x[0]])});
 return parts.length?"\n\n[Business Memory — use this, do not repeat it back] "+parts.join(" · "):""}
window.BranleashTop5={context:context,profile:profile,t:T};
/* ---------- styles: owner green, AA pairs in light + dark ---------- */
var css=".t5-drawer{position:fixed;inset:0 0 0 auto;width:min(380px,94vw);background:var(--card,#fff);color:var(--ink,#1a2420);border-left:1px solid var(--line,#e6ebe8);z-index:120;transform:translateX(105%);transition:transform .24s;overflow:auto;padding:20px 18px;box-shadow:-18px 0 50px rgba(0,0,0,.18)}"
+".t5-drawer.open{transform:none}.t5-drawer h3{margin:4px 0 2px;font-size:18px}.t5-sub{color:var(--muted,#43564b);font-size:13.5px;line-height:1.55}"
+".t5-f{display:block;margin:12px 0 4px;font-weight:700;font-size:13.5px}.t5-in{width:100%;padding:10px 12px;border:1px solid var(--line,#c9d4cc);border-radius:10px;background:var(--card,#fff);color:var(--ink,#1a2420);font:inherit}"
+".t5-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}.t5-btn{display:inline-flex;align-items:center;gap:7px;background:#0a7d4f;color:#fff;border:0;border-radius:999px;padding:10px 18px;font-weight:750;font-size:14.5px;cursor:pointer}"
+".t5-btn:hover{background:#065f3c}.t5-ghost{background:var(--card,#fff);color:var(--ink,#1a2420);border:1px solid var(--line,#c9d4cc)}.t5-ghost:hover{background:var(--soft,#eef5f1)}"
+".t5-seg{display:flex;gap:6px;margin:12px 0}.t5-seg button{flex:1;padding:9px;border-radius:999px;border:1px solid var(--line,#c9d4cc);background:var(--card,#fff);color:var(--ink,#1a2420);font-weight:700;cursor:pointer}"
+".t5-seg button.on{background:#0a7d4f;color:#fff;border-color:#0a7d4f}"
+".t5-card{border:1px solid var(--line,#e6ebe8);border-radius:15px;padding:13px 14px;margin-bottom:10px;width:100%;text-align:left;background:var(--card,#fff);color:var(--ink,#1a2420);cursor:pointer;font:inherit}"
+".t5-card:hover{border-color:#0a7d4f}.t5-card b{display:block;font-size:14.5px}.t5-card small{color:var(--muted,#43564b);line-height:1.5}"
+".t5-bar{height:9px;border-radius:99px;background:var(--soft,#eef5f1);overflow:hidden;margin:4px 0 10px}.t5-bar i{display:block;height:100%;background:#0a7d4f;border-radius:99px}"
+".t5-kbd{display:inline-block;border:1px solid var(--line,#c9d4cc);border-bottom-width:2px;border-radius:7px;padding:1px 8px;font-weight:700;font-size:12.5px;background:var(--soft,#eef5f1);color:var(--ink,#1a2420)}"
+".t5-sizes{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin:18px 0}"
+".t5-size{border:1px solid #d8e4dc;border-radius:18px;padding:18px;background:#fff;color:#1a2420}.t5-size h3{margin:0 0 8px;color:#065f3c}.t5-size p{color:#33473c;line-height:1.6;margin:0}"
+"body.dark .t5-size{background:#2a2a2a;border-color:#2e3531;color:#ecefec}body.dark .t5-size h3{color:#8fe8bc}body.dark .t5-size p{color:#c0c9c2}"
+"body.dark .t5-card:hover{border-color:#8fe8bc}body.dark .t5-seg button.on{background:#0a7d4f;color:#fff}"
+"@media(prefers-reduced-motion:reduce){.t5-drawer{transition:none}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function el(html){var d=document.createElement("div");d.innerHTML=html;return d.firstElementChild}
function toast5(m){if(window.toast)try{toast(m);return}catch(e){}
 var t=document.getElementById("toast");if(t){t.textContent=m;t.classList.add("show");setTimeout(function(){t.classList.remove("show")},2600)}}
function drawer(id,title,sub){
 var d=el('<aside class="t5-drawer" id="'+id+'" role="dialog" aria-label="'+esc(title)+'">'
 +'<div style="display:flex;align-items:flex-start;gap:10px"><div><h3>'+esc(title)+'</h3><p class="t5-sub">'+esc(sub)+'</p></div>'
 +'<button type="button" class="t5-x" aria-label="'+esc(T("close"))+'" style="margin-left:auto;font-size:17px;background:none;border:0;color:inherit;cursor:pointer">✕</button></div>'
 +'<div class="t5-body"></div></aside>');
 d.querySelector(".t5-x").onclick=function(){d.classList.remove("open")};
 document.body.appendChild(d);return d}
function openOnly(d){document.querySelectorAll(".t5-drawer.open").forEach(function(x){if(x!==d)x.classList.remove("open")});d.classList.toggle("open")}
document.addEventListener("keydown",function(e){if(e.key==="Escape")document.querySelectorAll(".t5-drawer.open").forEach(function(x){x.classList.remove("open")})});
/* ---------- Business Memory ---------- */
var memD=null;
function renderMemory(){
 if(!memD)memD=drawer("t5Memory",T("memory"),T("memory_sub"));
 var p=profile(),b=memD.querySelector(".t5-body");
 var fields=[["name","biz_name"],["industry","industry"],["city","city"],["audience","audience"],["tone","tone"],["offers","offers"],["dont","dont"]];
 b.innerHTML=fields.map(function(f){return '<label class="t5-f">'+esc(T(f[1]))+'</label><input class="t5-in" data-f="'+f[0]+'" value="'+esc(p[f[0]]||"")+'">'}).join("")
 +'<label class="t5-f">'+esc(T("size"))+'</label><div class="t5-seg" id="t5SizeSeg">'
 +["small","medium","large"].map(function(s){return '<button type="button" data-size="'+s+'" class="'+((p.size||"small")===s?"on":"")+'">'+esc(T(s))+'</button>'}).join("")+"</div>"
 +'<p class="t5-sub">'+esc(T("profile_note"))+'</p>'
 +'<div class="t5-row"><button type="button" class="t5-btn" id="t5MemSave">'+esc(T("save"))+'</button>'
 +'<button type="button" class="t5-btn t5-ghost" id="t5MemClear">'+esc(T("clear"))+'</button></div>';
 var size=p.size||"small";
 b.querySelectorAll("[data-size]").forEach(function(x){x.onclick=function(){size=x.getAttribute("data-size");
  b.querySelectorAll("[data-size]").forEach(function(y){y.classList.toggle("on",y===x)})}});
 b.querySelector("#t5MemSave").onclick=function(){var out={size:size};
  b.querySelectorAll("[data-f]").forEach(function(i){out[i.getAttribute("data-f")]=i.value.trim()});
  save("branleash_biz_profile",out);toast5(T("saved"));memD.classList.remove("open")};
 b.querySelector("#t5MemClear").onclick=function(){save("branleash_biz_profile",{});renderMemory()}}
/* ---------- Routines ---------- */
var rouD=null;
function routines(){return load("branleash_routines",[])}
function nextDue(r,now){var d=new Date(now);var hm=(r.time||"09:00").split(":");d.setHours(+hm[0]||9,+hm[1]||0,0,0);
 if(r.freq==="weekly"){var diff=((+r.day||1)-d.getDay()+7)%7;if(diff===0&&d<=now)diff=7;d.setDate(d.getDate()+diff)}
 else if(d<=now)d.setDate(d.getDate()+1);return d}
function renderRoutines(){
 if(!rouD)rouD=drawer("t5Routines",T("routines"),T("routines_sub"));
 var b=rouD.querySelector(".t5-body"),list=routines(),now=new Date();
 var days=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
 b.innerHTML=(list.length?list.map(function(r,i){
   return '<div class="t5-card" style="cursor:default"><b>'+esc(r.prompt)+'</b><small>'
   +esc(T(r.freq==="weekly"?"weekly":"daily"))+" · "+(r.freq==="weekly"?days[+r.day||1]+" ":"")+esc(r.time||"09:00")
   +" → "+nextDue(r,now).toLocaleString()+'</small><div class="t5-row" style="margin-top:9px">'
   +'<button type="button" class="t5-btn" data-run="'+i+'">'+esc(T("run_now"))+'</button>'
   +'<button type="button" class="t5-btn t5-ghost" data-del="'+i+'">'+esc(T("del"))+'</button></div></div>'}).join("")
  :'<p class="t5-sub">'+esc(T("no_routines"))+"</p>")
 +'<label class="t5-f">'+esc(T("command"))+'</label><textarea class="t5-in" id="t5RouPrompt" rows="2"></textarea>'
 +'<div class="t5-seg" id="t5RouFreq"><button type="button" data-freq="daily" class="on">'+esc(T("daily"))+'</button><button type="button" data-freq="weekly">'+esc(T("weekly"))+'</button></div>'
 +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><label class="t5-f">'+esc(T("day"))
 +'<select class="t5-in" id="t5RouDay">'+days.map(function(d,i){return '<option value="'+i+'">'+d+"</option>"}).join("")+"</select></label>"
 +'<label class="t5-f">'+esc(T("time"))+'<input class="t5-in" id="t5RouTime" type="time" value="09:00"></label></div>'
 +'<p class="t5-sub">'+esc(T("routine_note"))+'</p>'
 +'<div class="t5-row"><button type="button" class="t5-btn" id="t5RouAdd">'+esc(T("add"))+"</button></div>";
 var freq="daily";
 b.querySelectorAll("[data-freq]").forEach(function(x){x.onclick=function(){freq=x.getAttribute("data-freq");
  b.querySelectorAll("[data-freq]").forEach(function(y){y.classList.toggle("on",y===x)})}});
 b.querySelector("#t5RouAdd").onclick=function(){var p=b.querySelector("#t5RouPrompt").value.trim();if(!p)return;
  var l=routines();l.push({prompt:p,freq:freq,day:+b.querySelector("#t5RouDay").value,time:b.querySelector("#t5RouTime").value||"09:00",last:""});
  save("branleash_routines",l);renderRoutines()};
 b.querySelectorAll("[data-del]").forEach(function(x){x.onclick=function(){var l=routines();l.splice(+x.getAttribute("data-del"),1);save("branleash_routines",l);renderRoutines()}});
 b.querySelectorAll("[data-run]").forEach(function(x){x.onclick=function(){var r=routines()[+x.getAttribute("data-run")];
  rouD.classList.remove("open");fillComposer(r.prompt,true)}})}
function checkDue(){var now=new Date(),key=now.toISOString().slice(0,10),l=routines(),changed=false;
 l.forEach(function(r){var hm=(r.time||"09:00").split(":");
  var dueToday=r.freq!=="weekly"||now.getDay()===(+r.day||1);
  var past=now.getHours()>(+hm[0]||9)||(now.getHours()===(+hm[0]||9)&&now.getMinutes()>=(+hm[1]||0));
  if(dueToday&&past&&r.last!==key){r.last=key;changed=true;toast5(T("due")+": "+r.prompt);
   try{if(window.Notification&&Notification.permission==="granted")new Notification("Branleash AI",{body:T("due")+": "+r.prompt})}catch(e){}}});
 if(changed)save("branleash_routines",l)}
/* ---------- Command Library ---------- */
var libD=null;
function fillComposer(text,send){var i=document.getElementById("input");
 if(!i){location.href="/ai.html";try{localStorage.setItem("branleash_ai_draft_new",text)}catch(e){}return}
 i.value=text;i.focus();if(window.autoGrow)try{autoGrow()}catch(e){}
 if(send&&window.sendText)sendText(text);else toast5(T("edit_first"))}
function renderLibrary(){
 if(!libD)libD=drawer("t5Library",T("library"),T("library_sub"));
 var b=libD.querySelector(".t5-body"),size=profile().size||"small";
 function paint(){b.innerHTML='<div class="t5-seg">'
  +["small","medium","large"].map(function(s){return '<button type="button" data-size="'+s+'" class="'+(size===s?"on":"")+'">'+esc(T(s))+"</button>"}).join("")+"</div>"
  +TPL.filter(function(x){return x.size===size}).map(function(x,i){
    return '<button type="button" class="t5-card" data-tpl="'+x.t+'"><b>'+x.gate+" "+esc(T(x.t))+"</b><small>"+esc(x.apps)+"</small></button>"}).join("");
  b.querySelectorAll("[data-size]").forEach(function(x){x.onclick=function(){size=x.getAttribute("data-size");paint()}});
  b.querySelectorAll("[data-tpl]").forEach(function(x){x.onclick=function(){
   var t=TPL.filter(function(y){return y.t===x.getAttribute("data-tpl")})[0];
   libD.classList.remove("open");fillComposer(lang()==="roman-ur"?t.ur:t.en,false)}})}
 paint()}
/* ---------- Shortcuts ---------- */
var scD=null;
function renderShortcuts(){
 if(!scD)scD=drawer("t5Shortcuts",T("shortcuts"),"");
 var rows=[["Ctrl + Shift + O","＋ New chat"],["Ctrl + K","Search chats"],["Ctrl + /",T("shortcuts")],
  ["Ctrl + Shift + M",T("memory")],["Ctrl + Shift + R",T("routines")],["Ctrl + Shift + L",T("library")],
  ["Enter","Send"],["Shift + Enter","New line"],["Esc",T("close")]];
 scD.querySelector(".t5-body").innerHTML=rows.map(function(r){
  return '<div style="display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--line,#e6ebe8)"><span>'+esc(r[1])+'</span><span class="t5-kbd">'+esc(r[0])+"</span></div>"}).join("")}
/* ---------- Work analytics (inside Work drawer) ---------- */
function renderAnalytics(){
 var host=document.getElementById("workList");if(!host||document.getElementById("t5Analytics"))return;
 var recs=load("branleash_ai_work",[]),box=el('<div id="t5Analytics"></div>');
 var cap=recs.reduce(function(s,r){return s+(+r.billCap||0)},0);
 var byApp={};recs.forEach(function(r){(r.apps||[]).forEach(function(a){byApp[a]=(byApp[a]||0)+1})});
 var max=Math.max(1,Math.max.apply(null,Object.keys(byApp).map(function(k){return byApp[k]}).concat([0])));
 box.innerHTML="<h4>"+esc(T("analytics"))+'</h4><p class="t5-sub"><b>'+recs.length+"</b> "+esc(T("records"))
  +" · <b>$"+cap.toFixed(2)+"</b> "+esc(T("committed"))+"</p>"
  +(Object.keys(byApp).length?"<p class='t5-sub'><b>"+esc(T("by_software"))+"</b></p>"
   +Object.keys(byApp).sort().map(function(k){return '<div class="t5-sub">'+esc(k)+" · "+byApp[k]
     +'</div><div class="t5-bar"><i style="width:'+Math.round(byApp[k]/max*100)+'%"></i></div>'}).join(""):"");
 host.parentNode.insertBefore(box,host)}
/* ---------- wire up ---------- */
function navBtn(icon,label,fn){var foot=document.querySelector(".side .foot");if(!foot)return;
 var b=el('<button class="nav" type="button" data-t5="1">'+icon+" <span>"+esc(label)+"</span></button>");
 b.onclick=fn;var prof=foot.querySelector(".menuwrap");foot.insertBefore(b,prof||null)}
function init(){
 if(document.getElementById("input")){ /* ai.html */
  navBtn("🧠",T("memory").replace(/^🧠\s*/,""),function(){renderMemory();openOnly(memD)});
  navBtn("⏰",T("routines").replace(/^⏰\s*/,""),function(){renderRoutines();openOnly(rouD)});
  navBtn("📚",T("library").replace(/^📚\s*/,""),function(){renderLibrary();openOnly(libD)});
  navBtn("⌨️",T("shortcuts").replace(/^⌨️\s*/,""),function(){renderShortcuts();openOnly(scD)});
  renderAnalytics();
  var wb=document.getElementById("workBtnTop");if(wb)wb.addEventListener("click",function(){setTimeout(renderAnalytics,50)});
  checkDue();setInterval(checkDue,60000);
  document.addEventListener("keydown",function(e){
   if(!(e.ctrlKey||e.metaKey))return;var k=e.key.toLowerCase();
   if(k==="/"){e.preventDefault();renderShortcuts();openOnly(scD)}
   else if(e.shiftKey&&k==="m"){e.preventDefault();renderMemory();openOnly(memD)}
   else if(e.shiftKey&&k==="r"){e.preventDefault();renderRoutines();openOnly(rouD)}
   else if(e.shiftKey&&k==="l"){e.preventDefault();renderLibrary();openOnly(libD)}});
 }else{ /* marketing/guide pages: business-size parameters */
  var main=document.querySelector("main.wrap")||document.querySelector("main");
  if(main&&!document.getElementById("t5Sizes")){
   var sec=el('<section id="t5Sizes"><h2>'+esc(T("sizes_h"))+'</h2><div class="t5-sizes">'
    +[["small","small_b","🌱"],["medium","medium_b","🚀"],["large","large_b","🏢"]].map(function(s){
      return '<div class="t5-size"><h3>'+s[2]+" "+esc(T(s[0]))+"</h3><p>"+esc(T(s[1]))+"</p></div>"}).join("")
    +"</div></section>");
   main.appendChild(sec)}}
 if(window.__t5LangBound)return;window.__t5LangBound=1;
 document.addEventListener("branleash-lang",function(){
  document.querySelectorAll(".t5-drawer").forEach(function(d){d.remove()});memD=rouD=libD=scD=null;
  var s=document.getElementById("t5Sizes");if(s)s.remove();
  var a=document.getElementById("t5Analytics");if(a)a.remove();
  document.querySelectorAll(".side .foot .nav[data-t5]").forEach(function(n){n.remove()});
  init()})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
