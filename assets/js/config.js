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
    // المعرّفات الظاهرة بجانب الروابط (اتركها فارغة إن لم ترد إظهارها)
    tiktokHandle: "@mhabosaad",
    instagramHandle: "@mhabosaad",
    snapchatHandle: "",
    // الرسالة الافتراضية عند فتح واتساب من أزرار التواصل
    whatsappGreeting: "السلام عليكم، تواصلت معك من موقع MHABOSAAD"
  },

  // رسالة الترحيب التي تظهر للزائر عند دخول الموقع
  welcome: {
    enabled: true,            // اجعلها false لإيقاف الرسالة
    text: "تشرفني إضافتك لحسابي في السناب شات",
    button: "تابع",
    delaySeconds: 1.5,        // بعد كم ثانية تظهر
    hideDays: 7               // لا تظهر لنفس الزائر مرة ثانية قبل هذه المدة بعد إغلاقها
  },

  services: [
    {
      id: "motion",
      icon: "motion",
      title: "موشن جرافيك إعلاني",
      desc: "نحوّل فكرتك إلى فيديو إعلاني متحرك يجذب الانتباه ويقدم مشروعك بطريقة إبداعية.",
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
      id: "support",
      icon: "support",
      title: "الدعم التقني",
      desc: "مساعدتك في حل المشكلات التقنية وتقديم خدمات الدعم الفني للتطبيقات والمواقع والأنظمة.",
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
      id: "lens",
      icon: "lens",
      title: "طلب عدسات سناب شات",
      desc: "اطلب تصميم وتطوير عدسة سناب شات تناسب فكرتك أو مناسبتك أو علامتك التجارية.",
      cta: "اطلب عدسة سناب شات",
      fields: [
        { id: "lensType", label: "نوع العدسة", type: "select", required: true,
          options: ["عدسة مناسبة (زواج، تخرج، عيد…)", "عدسة علامة تجارية", "عدسة تفاعلية / لعبة", "أخرى"] },
        { id: "lensIdea", label: "وصف الفكرة", type: "textarea", required: true },
        { id: "refs", label: "هل توجد صور أو مراجع؟", type: "radio", options: ["نعم", "لا"] }
      ]
    }
  ],

  /* معرض الأعمال
     لإضافة عمل حقيقي: انسخ عنصراً، غيّر البيانات، واجعل demo: false.
     image: مسار صورة داخل assets/img (مثال "assets/img/work-1.jpg")
     video: مسار فيديو داخل assets/works يُشغَّل داخل الموقع (اختياري)
     link: رابط الفيديو أو العمل (اختياري) — مع الفيديو يظهر كزر تحته باسم linkLabel
     category: motion | explainer | design | lens | tech */
  portfolio: [
    { title: "موشن جرافيك إعلاني لكوفي VERSITO", category: "motion",
      image: "assets/works/versito-poster.jpg", video: "assets/works/versito-motion.mp4", link: "", demo: false },
    { title: "موشن جرافيك إعلاني لـ قيلة يوم", category: "motion",
      image: "assets/works/qilat-yom-poster.jpg", video: "assets/works/qilat-yom-motion.mp4", link: "", demo: false },
    { title: "موشن جرافيك إعلاني لـ Friends Donuts", category: "motion",
      image: "assets/works/friends-donuts-poster.jpg", video: "assets/works/friends-donuts-motion.mp4", link: "", demo: false },
    { title: "موشن جرافيك إعلاني لكوفي عتيق", category: "motion",
      image: "assets/works/ateeg-poster.jpg", video: "assets/works/ateeg-motion.mp4", link: "", demo: false },
    { title: "فيديو تعريفي: الإبلاغ عن المشاهدات الجوية المشبوهة", category: "explainer",
      image: "assets/works/aerial-report-poster.jpg", video: "assets/works/aerial-report-explainer.mp4", link: "", demo: false },
    { title: "إعلان متحرك لمتجر نقوة الزيت الإلكتروني", category: "motion",
      image: "assets/works/naqwat-alzayt-poster.jpg", video: "assets/works/naqwat-alzayt-motion.mp4", link: "", demo: false },
    { title: "تصميم إعلاني لإطلاق تطبيق تاسكر", category: "design",
      image: "assets/works/tasker-poster.jpg", video: "assets/works/tasker-launch.mp4", link: "", demo: false },
    { title: "عدسة سناب شات: لعبة متاهة تفاعلية", category: "lens",
      image: "assets/works/maze-lens-poster.jpg", video: "assets/works/maze-lens.mp4", loop: true,
      link: "https://www.snapchat.com/unlock/?type=SNAPCODE&uuid=78515e8d98e644d5bfa853fe078cbb2a&metadata=01",
      linkLabel: "جرّب العدسة في سناب شات", demo: false },
    { title: "إعلان متحرك لمتجر إلكتروني", category: "motion", image: "", link: "", demo: true },
    { title: "تصميم إعلاني لإطلاق منتج", category: "design", image: "", link: "", demo: true },
    { title: "عدسة سناب لمناسبة تخرج", category: "lens", image: "", link: "", demo: true },
    { title: "ضبط وتجهيز أجهزة فريق عمل", category: "tech", image: "", link: "", demo: true },
    { title: "فيديو تعريفي لخدمة رقمية", category: "motion", image: "", link: "", demo: true },
    { title: "عدسة تفاعلية لعلامة تجارية", category: "lens", image: "", link: "", demo: true }
  ]
};
