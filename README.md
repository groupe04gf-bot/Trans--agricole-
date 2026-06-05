# ناقل الخضار - تعليمات نشر التطبيق على GitHub Pages

## 📱 كيفية تثبيت التطبيق على الهاتف بعد الرفع

---

## 🚀 خطوات الرفع على GitHub Pages

### الخطوة 1: إنشاء Repository جديد
1. افتح [github.com](https://github.com) وسجّل الدخول
2. اضغط على **New repository** (علامة + في الأعلى)
3. سمِّ الـ Repository: `naqil-khudaar` (أو أي اسم تريده)
4. اجعله **Public** (عام)
5. اضغط **Create repository**

### الخطوة 2: رفع الملفات
افتح Terminal أو استخدم GitHub Desktop:

```bash
# انتقل إلى مجلد الملفات
cd path/to/pwa-package

# ابدأ git
git init
git add .
git commit -m "رفع تطبيق ناقل الخضار"

# ربط بـ GitHub (استبدل USERNAME باسم حسابك)
git remote add origin https://github.com/USERNAME/naqil-khudaar.git
git branch -M main
git push -u origin main
```

### الخطوة 3: تفعيل GitHub Pages
1. افتح الـ Repository على GitHub
2. اذهب إلى **Settings** → **Pages**
3. في **Source** اختر: **Deploy from a branch**
4. في **Branch** اختر: **main** / **root**
5. اضغط **Save**
6. انتظر دقيقة ثم ستظهر رسالة: *"Your site is live at https://USERNAME.github.io/naqil-khudaar/"*

---

## 📲 تثبيت التطبيق على الهاتف

### أندرويد (Chrome)
1. افتح الرابط في **Chrome**
2. ستظهر رسالة **"إضافة إلى الشاشة الرئيسية"** في الأسفل تلقائياً
3. أو اضغط ⋮ (القائمة) → **"تثبيت التطبيق"** أو **"إضافة إلى الشاشة الرئيسية"**
4. اضغط **تثبيت** ✅
5. ستجد أيقونة التطبيق على الشاشة الرئيسية

### iOS (iPhone/iPad)
1. افتح الرابط في **Safari** (مهم: ليس Chrome)
2. اضغط على زر **المشاركة** (Share) ⬆️ في الأسفل
3. مرّر للأسفل واضغط **"إضافة إلى الشاشة الرئيسية"**
4. اكتب اسماً للتطبيق ثم اضغط **إضافة**
5. ستجد الأيقونة على الشاشة الرئيسية

---

## ✨ مزايا التطبيق بعد التثبيت

- ✅ **يفتح بدون حواف** (بدون شريط عنوان URL)
- ✅ **يعمل بدون إنترنت** (بفضل Service Worker)
- ✅ **أيقونة مخصصة** على الشاشة الرئيسية
- ✅ **شاشة تحميل** (Splash Screen) مخصصة
- ✅ **لون شريط الحالة** أخضر يتناسب مع التطبيق
- ✅ **البيانات محفوظة محلياً** في الهاتف

---

## 📁 هيكل الملفات

```
naqil-khudaar/
├── index.html          ← التطبيق الرئيسي
├── manifest.json       ← إعدادات PWA
├── sw.js               ← Service Worker (العمل بدون إنترنت)
├── icon.svg            ← الأيقونة الأصلية
└── icons/
    ├── icon-72x72.png
    ├── icon-96x96.png
    ├── icon-128x128.png
    ├── icon-144x144.png
    ├── icon-152x152.png
    ├── icon-192x192.png
    ├── icon-384x384.png
    ├── icon-512x512.png
    └── apple-touch-icon.png
```

---

## ❓ ملاحظات مهمة

- GitHub Pages **مجاني** تماماً للمستودعات العامة
- الرابط سيكون: `https://USERNAME.github.io/REPO-NAME/`
- البيانات تُحفظ **محلياً في كل جهاز** (localStorage)
- التطبيق يعمل **offline** بالكامل بعد أول فتح
