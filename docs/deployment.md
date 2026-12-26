<div dir="rtl">

# خطوات النشر

الترتيب مهم: السيرفر أولًا، ثم التطبيق لأنه يحتاج عنوان السيرفر، ثم الموقع لأنه يحتاج رابط التطبيق.

القيم السرية تُكتب في لوحة الخدمة نفسها، ولا تُكتب في أي ملف داخل المستودع.

## 1. السيرفر على Render

| الإعداد | القيمة |
|---|---|
| Root Directory | `server` |
| Build Command | `npm ci` |
| Start Command | `node index.js` |
| Health Check Path | `/api/health` |

المتغيرات المطلوبة وشرحها في `server/.env.example`. ضع في `API_URL` عنوان السيرفر المنشور، لأن روابط تأكيد البريد تُبنى منه.

بعد النشر:

1. افتح `/api/health` وتأكد أن الرد `ok`. هذا الفحص لا يتأكد من قاعدة البيانات، فتأكد في سجل Render من سطر `MongoDB Connected`.
2. الخطة المجانية توقف السيرفر بعد 15 دقيقة دون استخدام، وأول طلب بعدها قد يحتاج أكثر من دقيقة.

## 2. تطبيق أندرويد

1. أنشئ مفتاح توقيع خارج مجلد المشروع، واحفظ منه نسخة احتياطية. من دونه لا يمكن تحديث التطبيق عند من ثبّته.
2. أنشئ الملف `client/damanah_app/android/key.properties` وفيه `storeFile` و`storePassword` و`keyAlias` و`keyPassword`. الملف مستثنى من git.
3. ابنِ التطبيق بعنوان السيرفر المنشور:

<div dir="ltr">

```bash
cd client/damanah_app
flutter build apk --release --dart-define=API_BASE_URL=https://YOUR-SERVER.onrender.com
```

</div>

من دون `key.properties` يُوقَّع التطبيق بمفتاح التجربة، فلا تنشر هذه النسخة.

4. ارفع الملف في صفحة Releases على GitHub.

## 3. الموقع على Vercel

| الإعداد | القيمة |
|---|---|
| Root Directory | `site` |
| `APK_URL` | رابط ملف APK من آخر إصدار |
| `GITHUB_URL` | رابط المستودع |
| `SITE_URL` | عنوان الموقع، ويُترك فارغًا إذا كان عنوان Vercel الأساسي |

الرابط الفارغ يخفي زره. بعد تغيير أي قيمة أعد النشر من لوحة Vercel.

## 4. لوحة الأدمن

تعمل محليًا على `http://localhost:3000`. إذا نشرتها، فضع عنوانها في `ADMIN_URL` على السيرفر وعنوان السيرفر في `VITE_API_BASE_URL` عند البناء.

</div>
