/* ==========================================================
   بيانات سلسلة «تعليم Claude» — كل محتوى صفحة السلسلة من هنا فقط.
   عدّل العناوين والأوصاف والصور والروابط هنا، والصفحة تتحدث تلقائياً.

   لكل حلقة:
   - title: عنوان الحلقة
   - desc: وصف قصير
   - thumb: صورة مصغرة (اختياري). إذا تُركت فارغة تُؤخذ صورة YouTube الرسمية تلقائياً،
            وإن لم تتوفر تظهر بطاقة مصممة برقم الحلقة.
   - video: مصدر الفيديو، أحد التالي:
       • ملف فيديو داخل المشروع: "assets/claude/ep01.mp4"
       • رابط يوتيوب: "https://youtube.com/shorts/XXXX" أو "https://www.youtube.com/watch?v=XXXX" أو "https://youtu.be/XXXX"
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
    { title: "مقدمة السلسلة والتعريف بها", desc: "تعرّف على سلسلة تعليم Claude وما ستتعلمه في حلقاتها.", thumb: "", video: "https://youtube.com/shorts/ONt5CO2ciYM", link: "", available: true },
    { title: "تحميل تطبيق Claude وتسجيل الدخول", desc: "خطوات تحميل التطبيق وإنشاء الحساب وتسجيل الدخول.", thumb: "", video: "https://youtube.com/shorts/8UkC_PxmBz8", link: "", available: true },
    { title: "التعرف على واجهة Claude وبدء المحادثات واختيار النماذج", desc: "جولة في واجهة Claude، وكيف تبدأ محادثة وتختار النموذج المناسب.", thumb: "", video: "https://youtube.com/shorts/TuKijf7NpoM", link: "", available: true },
    { title: "التعرف على إمكانيات Claude وطريقة استخدامه", desc: "ما الذي يستطيع Claude فعله، وكيف تستخدمه بالطريقة الصحيحة.", thumb: "", video: "https://youtube.com/shorts/907-vdoY5_o", link: "", available: true },
    { title: "رفع الصور والملفات والمستندات PDF وWord وExcel", desc: "كيف ترفع صورك وملفاتك ومستنداتك لـ Claude وتطلب منه تحليلها.", thumb: "", video: "https://youtube.com/shorts/P3t8LgQ6fN0", link: "", available: true },
    { title: "إنشاء Motion Graphics باحترافية", desc: "استخدام Claude في صناعة موشن جرافيك احترافي.", thumb: "", video: "https://youtube.com/shorts/yiRPtviOIGQ", link: "", available: true },
    { title: "تطبيقات واستخدامات Claude العملية", desc: "أمثلة عملية لاستخدام Claude في أعمالك اليومية.", thumb: "", video: "https://youtube.com/shorts/16za8m6v76c", link: "", available: true },
    { title: "التصميم بالذكاء الاصطناعي باستخدام Claude Design", desc: "التصميم باستخدام Claude وميزة Claude Design.", thumb: "", video: "https://youtube.com/shorts/l62BT3nBgi0", link: "", available: true },
    { title: "إنشاء Projects في Claude", desc: "كيف تنشئ مشروعاً في Claude وتنظم فيه ملفاتك ومحادثاتك.", thumb: "", video: "https://youtube.com/shorts/Be2Nbku6vec", link: "", available: true },
    { title: "إنشاء الملفات والأعمال الجاهزة", desc: "كيف تطلب من Claude ملفات وأعمالاً جاهزة للاستخدام.", thumb: "", video: "https://youtube.com/shorts/cy6_NzBQPrs", link: "", available: true },
    { title: "استخدام ميزة Artifacts", desc: "إنشاء أدوات وتطبيقات تفاعلية بميزة Artifacts.", thumb: "", video: "https://youtube.com/shorts/jYS5XCggJLs", link: "", available: true },
    { title: "إنتاج الفيديو باستخدام الذكاء الاصطناعي", desc: "تجهيز مشروع فيديو احترافي بمساعدة الذكاء الاصطناعي.", thumb: "", video: "https://youtube.com/shorts/CSCScUn9aUc", link: "", available: true }
  ],

  /* «تطبيق عملي لما تعلمته» — نفس حقول الحلقات (title, desc, thumb, video, available) */
  apps: [
    { title: "التطبيق العملي الأول", desc: "هذا الفيديو ما صورته", thumb: "", video: "https://youtube.com/shorts/ZwJOuLm0Ip0", available: true },
    { title: "التطبيق العملي الثاني", desc: "لا تطلب من Claude فيديو موشن وتنتظر", thumb: "", video: "https://youtube.com/shorts/wNBdanMVGJc", available: true }
  ]
};
