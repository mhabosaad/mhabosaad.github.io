/* ==========================================================
   ملف الإعدادات المركزي — MHABOSAAD
   كل بيانات التواصل والخدمات والأعمال تُقرأ من هنا فقط.
   عدّل القيم هنا، وسيتحدّث الموقع كله تلقائياً
   (الشريط العلوي، قسم تواصل معي، النماذج، الفوتر، زر الجوال الثابت).
   ========================================================== */

window.SITE_CONFIG = {
  brand: {
    name: "MHABOSAAD",
    nameAr: "محمد المطرفي",
    slogan: "خل فكرتك تتحرك.",
    year: 2026,
    // ضع مسار شعارك الأصلي هنا بعد رفعه إلى المجلد assets/img
    // مثال: "assets/img/logo.png" — إذا تُرك فارغاً يظهر الاسم كنص.
    logo: "assets/img/logo.png"
  },

  contact: {
    // الرقم بالصيغة الدولية بدون مسافات (يُستخدم للاتصال وواتساب)
    phone: "+966598851450",
    // طريقة عرض الرقم للزوار
    phoneDisplay: "+966 59 885 1450",
    snapchat: "https://snapchat.com/t/3v7Guxh5",
    tiktok: "https://www.tiktok.com/@mhabosaad?_r=1&_t=ZS-9CKu6Nl0YWy",
    instagram: "https://www.instagram.com/mhabosaad?avpt=MXVoZWljZ25mbzA2cg%3D%3D&utm_source=qr",
    youtube: "https://www.youtube.com/@mhabosaad",
    // المعرّفات الظاهرة بجانب الروابط (اتركها فارغة إن لم ترد إظهارها)
    tiktokHandle: "@mhabosaad",
    instagramHandle: "@mhabosaad",
    youtubeHandle: "@mhabosaad",
    snapchatHandle: "",
    // الرسالة الافتراضية عند فتح واتساب من أزرار التواصل
    whatsappGreeting: "السلام عليكم، تواصلت معك من موقع MHABOSAAD"
  },

  // رسالة الترحيب التي تظهر للزائر عند دخول الموقع
  welcome: {
    enabled: false,           // متوقفة لإبقاء الرئيسية هادئة. اجعلها true لتشغيلها
    text: "تشرفني إضافتك لحسابي في السناب شات",
    button: "تابع",
    delaySeconds: 1.5,        // بعد كم ثانية تظهر
    hideDays: 7               // لا تظهر لنفس الزائر مرة ثانية قبل هذه المدة بعد إغلاقها
  },

  services: [
    {
      id: "lens",
      icon: "lens",
      title: "تصميم عدسات سناب شات والواقع المعزز",
      desc: "عدسات تفاعلية وإبداعية للأفراد والعلامات التجارية والمناسبات.",
      cta: "اطلب عدسة سناب شات",
      fields: [
        { id: "lensType", label: "نوع العدسة", type: "select", required: true,
          options: ["عدسة مناسبة (زواج، تخرج، عيد…)", "عدسة علامة تجارية", "عدسة تفاعلية / لعبة", "أخرى"] },
        { id: "lensIdea", label: "وصف الفكرة", type: "textarea", required: true },
        { id: "refs", label: "هل توجد صور أو مراجع؟", type: "radio", options: ["نعم", "لا"] }
      ]
    },
    {
      id: "motion",
      icon: "motion",
      title: "موشن جرافيك وإعلانات",
      desc: "فيديوهات إعلانية متحركة تقدم مشروعك بأسلوب جذاب واحترافي.",
      cta: "اطلب موشن جرافيك",
      fields: [
        { id: "idea", label: "فكرة الإعلان", type: "textarea", required: true },
        { id: "duration", label: "مدة الفيديو المطلوبة", type: "select", required: true,
          options: ["15 ثانية", "30 ثانية", "60 ثانية", "أكثر من دقيقة", "غير متأكد"] },
        { id: "voice", label: "هل يوجد تعليق صوتي؟", type: "radio", options: ["نعم", "لا", "أحتاج مساعدة"] },
        { id: "identity", label: "هل توجد هوية بصرية أو شعار؟", type: "radio", options: ["نعم", "لا"] }
      ]
    },
    {
      id: "design",
      icon: "design",
      title: "التصميم والخدمات الإبداعية",
      desc: "تصاميم إعلانية وهويات بصرية ومحتوى بصري للمشاريع.",
      cta: "اطلب تصميماً",
      fields: [
        { id: "designType", label: "نوع التصميم", type: "select", required: true,
          options: ["تصميم إعلاني", "هوية بصرية", "محتوى إطلاق منتج", "أخرى"] },
        { id: "size", label: "المقاس أو المنصة", type: "text", placeholder: "مثال: سناب شات 9:16 أو منشور إنستغرام" },
        { id: "brand", label: "هل توجد هوية بصرية أو شعار؟", type: "radio", options: ["نعم", "لا"] }
      ]
    },
    {
      id: "learn",
      icon: "learn",
      title: "المحتوى التعليمي التقني والذكاء الاصطناعي",
      desc: "شروحات تقنية وأدوات وبرومبتات تساعدك على الاستفادة من التقنيات الحديثة.",
      cta: "شاهد سلسلة تعليم Claude",
      link: "claude.html"   // خدمة تعليمية: الزر ينقل لصفحة السلسلة، بدون نموذج طلب
    },
    {
      id: "support",
      icon: "support",
      title: "الدعم التقني",
      desc: "حلول تقنية ومساعدة في المشكلات المتعلقة بالتطبيقات والمواقع والأنظمة.",
      cta: "اطلب الدعم التقني",
      descRequired: false, // «شرح المشكلة» يكفي هنا، فوصف الطلب اختياري
      fields: [
        { id: "issueType", label: "نوع المشكلة", type: "select", required: true,
          options: ["مشكلة في الجوال", "مشكلة في تطبيق", "مشكلة في موقع", "إعداد أو ضبط", "أخرى"] },
        { id: "device", label: "نوع الجهاز أو التطبيق أو الموقع", type: "text", required: true,
          placeholder: "مثال: iPhone 15 أو تطبيق سناب شات" },
        { id: "details", label: "شرح المشكلة", type: "textarea", required: true }
      ]
    },
    {
      id: "arar",
      icon: "promo",
      title: "الترويج الإعلاني عبر سناب شات",
      desc: "حملات إعلانية للوصول إلى الجمهور المستهدف في مدينة عرعر.",
      cta: "شاهد الباقات والأسعار",
      page: "snapchat-ads-arar.html", // الضغط على الخدمة ينقل لصفحة الخدمة، والنموذج يُفتح من أزرار الباقات
      nameLabel: "الاسم الكامل",
      noEmail: true,
      descLabel: "وصف مختصر للإعلان",
      fileLabel: "صورة أو فيديو الإعلان",
      filePreview: true,
      fields: [
        { id: "adType", label: "نوع الإعلان", type: "select", required: true,
          options: ["مطعم", "مقهى", "متجر", "حساب سناب شات", "موقع إلكتروني", "منتج", "خدمة أخرى"] },
        { id: "business", label: "اسم النشاط التجاري", type: "text", required: true },
        { id: "link", label: "رابط الحساب أو الموقع", type: "text", attrs: 'dir="ltr" inputmode="url" autocapitalize="none"' }
      ],
      // الباقات: عدّل السعر والعدد هنا فتتحدث البطاقات والنموذج ورسالة واتساب.
      // views هدف تسويقي مقترح وليس رقماً مضموناً.
      // عند تعديلها عدّل أيضاً النص والبيانات المنظمة في snapchat-ads-arar.html
      packages: [
        { id: "basic", name: "الباقة الأساسية", views: 30000, price: 300, days: 5, note: "بداية مناسبة للتعريف بنشاطك أو تجربة الإعلان لأول مرة." },
        { id: "medium", name: "الباقة المتوسطة", views: 60000, price: 600, days: 5, note: "هدف ظهور أعلى خلال نفس المدة، تناسب عرضاً أو منتجاً جديداً." },
        { id: "pro", name: "الباقة الاحترافية", views: 90000, price: 900, days: 5, note: "أعلى هدف ظهور بين الباقات، تناسب الافتتاحات والمواسم." }
      ],
      // العرض الترويجي: enabled: false يخفي العرض من البطاقات والقسم والنموذج.
      // note سطر اختياري يظهر أسفل العرض (مثلاً تاريخ الانتهاء عندما تحدده)، واتركه فارغاً لإخفائه.
      offer: {
        enabled: true,
        title: "اطلب أي باقة ترويج واحصل على فيديو موشن جرافيك إعلاني مجاناً!",
        badge: "هدية",
        short: "فيديو موشن جرافيك مجاناً",
        points: [
          "العرض يشمل الباقات الثلاث.",
          "فيديو موشن جرافيك إعلاني واحد مع كل طلب باقة.",
          "إعلان تجاري قصير مناسب للنشر في سناب شات.",
          "مدة الترويج 5 أيام داخل مدينة عرعر."
        ],
        formText: "مع باقتك فيديو موشن جرافيك إعلاني واحد مجاناً، قصير ومناسب للنشر في سناب شات. أرفق ما لديك من شعار وصور ومعلومات لإعداده.",
        note: ""
      },
      terms: { label: "قرأت شروط الخدمة وأوافق عليها", link: "snapchat-ads-arar.html#terms" }
    },
    {
      id: "voice",
      icon: "voice",
      title: "استوديو توليد الأصوات بالذكاء الاصطناعي",
      desc: "تحويل النصوص إلى أصوات باستخدام تقنيات الذكاء الاصطناعي.",
      cta: "افتح استوديو الأصوات",
      link: "voice.html"   // أداة مجانية: الزر ينقل لصفحة الاستوديو، بدون نموذج طلب
    }
  ],

  /* آراء العملاء
     يكتب العميل رأيه من زر «اكتب رأيك» في الموقع، ويصلك على واتساب.
     لنشر رأي وافق صاحبه على نشره: انسخ عنصراً بالشكل التالي داخل القائمة.
     { name: "اسم العميل أو صفته", business: "اسم النشاط (اختياري)",
       service: "الخدمة", rating: 5, text: "نص الرأي كما كتبه العميل" }
     القائمة فارغة حالياً: لا تُعرض أي آراء حتى تضيف آراء حقيقية. */
  testimonials: [
    { name: "مشعل العنزي", business: "", service: "تصميم إعلانات الموشن جرافيك", rating: 5, text: "اشكرك تصميم بطل 🤙🏻" },
    { name: "ريم العنزي", business: "", service: "تصميم عدسات سناب شات والواقع المعزز", rating: 5, text: "طلبت عدسه و صراحه روعه و سرعة تسليم" }
  ],

  /* معرض الأعمال
     لإضافة عمل حقيقي: انسخ عنصراً، غيّر البيانات، واجعل demo: false.
     name: اسم المشروع المختصر الظاهر تحت الصورة (اختياري، وبدونه يظهر title)
     image: مسار صورة داخل assets/img (مثال "assets/img/work-1.jpg")
     video: مسار فيديو داخل assets/works يُشغَّل داخل الموقع (اختياري)
     link: رابط الفيديو أو العمل (اختياري) — مع الفيديو يظهر كزر تحته باسم linkLabel
     wide: true للفيديو الأفقي 16:9 (يفتح المشغّل بعرض أكبر)
     category: motion | explainer | design | lens | tech */
  portfolio: [
    { name: "حلول هتان", title: "إعلان موشن جرافيك لشركة حلول هتان للخدمات التجارية", category: "motion",
      image: "assets/works/halool-hattan-poster.jpg", video: "assets/works/halool-hattan-ad.mp4", link: "", demo: false },
    { name: "مملكة الهدايا", title: "موشن جرافيك لحفل افتتاح متجر مملكة الهدايا", category: "motion",
      image: "assets/works/kingdom-of-gifts-poster.jpg", video: "assets/works/kingdom-of-gifts-opening.mp4", link: "", demo: false },
    { name: "مدرسة كعب بن مالك الابتدائية", title: "فيديو توعوي عن الاختبارات لمدرسة كعب بن مالك الابتدائية", category: "explainer",
      image: "assets/works/kaab-bin-malik-poster.jpg", video: "assets/works/kaab-bin-malik-exams.mp4", wide: true, link: "", demo: false },
    { name: "كوفي VERSITO", title: "موشن جرافيك إعلاني لكوفي VERSITO", category: "motion",
      image: "assets/works/versito-poster.jpg", video: "assets/works/versito-motion.mp4", link: "", demo: false },
    { name: "قيلة يوم", title: "موشن جرافيك إعلاني لـ قيلة يوم", category: "motion",
      image: "assets/works/qilat-yom-poster.jpg", video: "assets/works/qilat-yom-motion.mp4", link: "", demo: false },
    { name: "Friends Donuts", title: "موشن جرافيك إعلاني لـ Friends Donuts", category: "motion",
      image: "assets/works/friends-donuts-poster.jpg", video: "assets/works/friends-donuts-motion.mp4", link: "", demo: false },
    { name: "كوفي عتيق", title: "موشن جرافيك إعلاني لكوفي عتيق", category: "motion",
      image: "assets/works/ateeg-poster.jpg", video: "assets/works/ateeg-motion.mp4", link: "", demo: false },
    { name: "الإبلاغ عن المشاهدات الجوية", title: "فيديو تعريفي: الإبلاغ عن المشاهدات الجوية المشبوهة", category: "explainer",
      image: "assets/works/aerial-report-poster.jpg", video: "assets/works/aerial-report-explainer.mp4", link: "", demo: false },
    { name: "متجر نقوة الزيت", title: "إعلان متحرك لمتجر نقوة الزيت الإلكتروني", category: "motion",
      image: "assets/works/naqwat-alzayt-poster.jpg", video: "assets/works/naqwat-alzayt-motion.mp4", link: "", demo: false },
    { name: "مطعم سيلين", title: "فيديو إعلاني لمطعم سيلين", category: "motion",
      image: "assets/works/celine-restaurant-poster.jpg", video: "assets/works/celine-restaurant-ad.mp4", link: "", demo: false },
    { name: "مؤسسة ركن يزن", title: "فيديو إعلاني لمؤسسة ركن يزن لحرث الأراضي البعلية", category: "motion",
      image: "assets/works/rukn-yazan-poster.jpg", video: "assets/works/rukn-yazan-ad.mp4", link: "", demo: false },
    { name: "الثانوية الرابعة عشرة للبنات بعرعر", title: "فيديو تشويقي للمدرسة الثانوية الرابعة عشرة للبنات بعرعر", category: "motion",
      image: "assets/works/school14-poster.jpg", video: "assets/works/school14-teaser.mp4", link: "", demo: false },
    { name: "تطبيق تاسكر", title: "تصميم إعلاني لإطلاق تطبيق تاسكر", category: "design",
      image: "assets/works/tasker-poster.jpg", video: "assets/works/tasker-launch.mp4", link: "", demo: false },
    { name: "لعبة المتاهة التفاعلية", title: "عدسة سناب شات: لعبة متاهة تفاعلية", category: "lens",
      image: "assets/works/maze-lens-poster.jpg", video: "assets/works/maze-lens.mp4", loop: true,
      link: "https://www.snapchat.com/unlock/?type=SNAPCODE&uuid=78515e8d98e644d5bfa853fe078cbb2a&metadata=01",
      linkLabel: "جرّب العدسة في سناب شات", demo: false }
  ]
};
