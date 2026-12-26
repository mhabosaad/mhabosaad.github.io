# موقع MHABOSAAD — محمد المطرفي

موقع ثابت (HTML + CSS + JavaScript) بدون أي خدمة مدفوعة، جاهز للنشر مجاناً على GitHub Pages أو Cloudflare Pages.

## هيكل الملفات
```
index.html              الصفحة الرئيسية (أربعة أقسام فقط: الواجهة، خدماتي، أعمالي، تواصل معي)
snapchat-ads-arar.html  الترويج الإعلاني: الباقات والأسعار والشروط
voice.html              استوديو توليد الأصوات
claude.html             سلسلة تعليم Claude
network.html            فحص الشبكة
reviews.html            آراء العملاء ونموذج كتابة الرأي
about.html              من نحن
assets/css/style.css    التصميم والهوية البصرية
assets/js/config.js     ← ملف الإعدادات المركزي (التواصل، الخدمات، الأعمال)
assets/js/icons.js      أيقونات المنصات الرسمية (Simple Icons — مجانية)
assets/js/main.js       منطق الموقع (لا يحتاج تعديلاً)
assets/img/             ضع هنا الشعار وصور الأعمال
.nojekyll               لازم لـ GitHub Pages
```

## تعديل بيانات التواصل
كل البيانات في `assets/js/config.js` داخل `contact`:
- `phone`: الرقم الدولي بدون مسافات (يُستخدم للاتصال وواتساب).
- `phoneDisplay`: شكل الرقم الظاهر للزوار.
- `snapchat` / `tiktok` / `instagram`: الروابط.
عدّلها مرة واحدة فتتحدث في: أيقونات الواجهة، قسم تواصل معي، نماذج الطلب، الفوتر، وزر الجوال الثابت.

## إضافة الشعار
1. ارفع الشعار إلى `assets/img/logo.png`.
2. في `config.js` غيّر `logo: ""` إلى `logo: "assets/img/logo.png"`.

## إضافة عمل حقيقي للمعرض
في `config.js` داخل `portfolio` انسخ عنصراً وغيّره:
```js
{ name: "الاسم المختصر", title: "اسم العمل", category: "motion", image: "assets/img/work-1.jpg", link: "رابط الفيديو", demo: false }
```
الأقسام: `motion` موشن، `design` تصاميم، `lens` عدسات، `tech` تقني. احذف العناصر التجريبية (`demo: true`) عند إضافة أعمالك.

## التشغيل على جهازك
افتح `index.html` مباشرة في المتصفح، أو شغّل خادماً محلياً:
```
python3 -m http.server 8000
```
ثم افتح http://localhost:8000

## النشر المجاني — GitHub Pages
1. أنشئ حساباً مجانياً على github.com.
2. New repository ← الاسم مثلاً `mhabosaad` ← Public ← Create.
3. Add file ← Upload files ← اسحب **محتويات** المجلد (index.html ومجلد assets وملف .nojekyll) ← Commit changes.
4. Settings ← Pages ← Source: Deploy from a branch ← Branch: `main` / `(root)` ← Save.
5. بعد دقيقة أو دقيقتين يصبح الموقع على: `https://اسم-حسابك.github.io/mhabosaad/`

## النشر المجاني — Cloudflare Pages (بديل)
1. أنشئ حساباً مجانياً على dash.cloudflare.com.
2. Workers & Pages ← Create ← Pages ← Upload assets.
3. اكتب اسم المشروع (مثلاً `mhabosaad`) ← ارفع المجلد ← Deploy.
4. الرابط: `https://mhabosaad.pages.dev`

## كيف يعمل طلب الخدمة
يعبّئ العميل النموذج ← يضغط «تجهيز الطلب» ← يفتح واتساب برسالة فيها كل التفاصيل إلى رقمك.
لا توجد قاعدة بيانات، ولا يُحفظ أي طلب في الموقع. الملفات المرفقة يرسلها العميل داخل محادثة واتساب.
