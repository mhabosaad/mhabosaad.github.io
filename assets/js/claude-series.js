/* ==========================================================
   بيانات سلسلة «تعليم Claude» — كل محتوى صفحة السلسلة من هنا فقط.
   عدّل العناوين والأوصاف والصور والروابط هنا، والصفحة تتحدث تلقائياً.

   لكل حلقة:
   - title: عنوان الحلقة
   - desc: وصف قصير
   - thumb: صورة مصغرة داخل assets/claude (مثال "assets/claude/ep01.jpg")
            إذا تُركت فارغة تظهر بطاقة مصممة برقم الحلقة.
   - video: مصدر الفيديو، أحد التالي:
       • ملف فيديو داخل المشروع: "assets/claude/ep01.mp4"
       • رابط يوتيوب: "https://www.youtube.com/watch?v=XXXX" أو "https://youtu.be/XXXX"
   - link: رابط خارجي للحلقة (سناب شات، تيك توك…) يظهر كزر إذا لم يوجد video
   - linkLabel: نص زر الرابط الخارجي (اختياري)
   - available: true عندما تكون الحلقة جاهزة للمشاهدة، false = «قريباً»
   ========================================================== */

window.CLAUDE_SERIES = {
  title: "تعلم Claude من الصفر إلى الاحتراف",
  name: "تعليم Claude",
  desc: "سلسلة تعليمية متكاملة يقدمها محمد المطرفي، تأخذك خطوة بخطوة للتعرف على Claude، وفهم أدواته وميزاته، واستخدام الذكاء الاصطناعي في إنجاز أعمالك ومشاريعك.",
  presenter: "محمد المطرفي",
  snapchatHandle: "MHABOSAAD",
  // صورة/شعار السلسلة (اختياري). إذا تُرك فارغاً يُستخدم شعار MHABOSAAD.
  cover: "",

  episodes: [
    { title: "مقدمة السلسلة والتعريف بها", desc: "تعرّف على سلسلة تعليم Claude وما ستتعلمه في حلقاتها.", thumb: "", video: "", link: "", available: false },
    { title: "تحميل تطبيق Claude وتسجيل الدخول", desc: "خطوات تحميل التطبيق وإنشاء الحساب وتسجيل الدخول.", thumb: "", video: "", link: "", available: false },
    { title: "التعرف على واجهة Claude وبدء المحادثات واختيار النماذج", desc: "جولة في واجهة Claude، وكيف تبدأ محادثة وتختار النموذج المناسب.", thumb: "", video: "", link: "", available: false },
    { title: "التعرف على إمكانيات Claude وطريقة استخدامه", desc: "ما الذي يستطيع Claude فعله، وكيف تستخدمه بالطريقة الصحيحة.", thumb: "", video: "", link: "", available: false },
    { title: "رفع الصور والملفات والمستندات PDF وWord وExcel", desc: "كيف ترفع صورك وملفاتك ومستنداتك لـ Claude وتطلب منه تحليلها.", thumb: "", video: "", link: "", available: false },
    { title: "إنشاء Motion Graphics باحترافية", desc: "استخدام Claude في صناعة موشن جرافيك احترافي.", thumb: "", video: "", link: "", available: false },
    { title: "تطبيقات واستخدامات Claude العملية", desc: "أمثلة عملية لاستخدام Claude في أعمالك اليومية.", thumb: "", video: "", link: "", available: false },
    { title: "التصميم بالذكاء الاصطناعي باستخدام Claude Design", desc: "التصميم باستخدام Claude وميزة Claude Design.", thumb: "", video: "", link: "", available: false },
    { title: "إنشاء Projects في Claude", desc: "كيف تنشئ مشروعاً في Claude وتنظم فيه ملفاتك ومحادثاتك.", thumb: "", video: "", link: "", available: false },
    { title: "إنشاء الملفات والأعمال الجاهزة", desc: "كيف تطلب من Claude ملفات وأعمالاً جاهزة للاستخدام.", thumb: "", video: "", link: "", available: false },
    { title: "استخدام ميزة Artifacts", desc: "إنشاء أدوات وتطبيقات تفاعلية بميزة Artifacts.", thumb: "", video: "", link: "", available: false },
    { title: "إنتاج الفيديو باستخدام الذكاء الاصطناعي", desc: "تجهيز مشروع فيديو احترافي بمساعدة الذكاء الاصطناعي.", thumb: "", video: "", link: "", available: false }
  ],

  /* «تطبيق عملي لما تعلمته»
     image: صورة التطبيق داخل assets/claude
     link: رابط التطبيق
     available: true عند إضافة الرابط */
  apps: [
    { title: "التطبيق العملي الأول", desc: "سيُضاف وصف التطبيق ورابطه قريباً.", image: "", link: "", available: false },
    { title: "التطبيق العملي الثاني", desc: "سيُضاف وصف التطبيق ورابطه قريباً.", image: "", link: "", available: false }
  ]
};
