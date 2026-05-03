# Ainmisr - Backend API + Admin Dashboard

> تطبيق كامل (Monolithic) لموقع Ainmisr الإخباري بـ **SQLite** + لوحة تحكم احترافية، بُني بـ **Node.js فقط** بدون أي مكتبات خارجية.

## ✨ المميزات

- **Zero Dependencies** — Node.js built-in فقط (http, fs, crypto, **node:sqlite**)
- **قاعدة بيانات SQLite حقيقية** بـ 10 جداول مفهرسة
- **لوحة تحكم احترافية** (`/admin.html`) لإدارة كل المحتوى
- **نظام مصادقة كامل** مع JWT-style tokens + scrypt
- **Rate Limiting** ذكي منفصل للـ AI والـ API
- **CORS + Security Headers** جاهزة
- **زرع بيانات تلقائي** + حساب أدمن افتراضي

## 🚀 التشغيل

```bash
cd backend
npm start    # أو: node --experimental-sqlite server.js
```

يعمل على: `http://localhost:3000`

## 🔐 الأدمن الافتراضي

- **البريد**: `admin@ainmisr.com`
- **كلمة المرور**: `admin123`
- **لوحة التحكم**: `http://localhost:3000/admin.html`

## 📋 نقاط النهاية (Endpoints)

### 📰 المقالات
| Method | Path | الوصف |
|--------|------|-------|
| GET | `/api/articles` | قائمة المقالات (`?category=`, `?limit=`, `?offset=`) |
| GET | `/api/articles/:id` | جلب مقال + المقالات ذات الصلة |
| GET | `/api/articles/trending` | الأكثر قراءة |
| GET | `/api/articles/featured` | المقالات المميزة |
| POST | `/api/articles/:id/like` | إعجاب |

### 📁 الأقسام
| Method | Path | الوصف |
|--------|------|-------|
| GET | `/api/categories` | كل الأقسام مع عدد المقالات |
| GET | `/api/categories/:id` | مقالات قسم معين |

### 💰 البورصة
| Method | Path | الوصف |
|--------|------|-------|
| GET | `/api/stocks` | كل الأسهم |
| GET | `/api/stocks/:symbol` | سهم معين + تاريخ 30 يوم |
| GET | `/api/stocks/summary/market` | ملخص السوق |
| POST | `/api/stocks/refresh` | تحديث الأسعار |

### 🔍 البحث
| Method | Path | الوصف |
|--------|------|-------|
| GET | `/api/search?q=` | بحث ذكي مع إجابة AI |
| GET | `/api/search/suggestions` | اقتراحات البحث |

### 🤖 الذكاء الاصطناعي
| Method | Path | الـ Body |
|--------|------|---------|
| POST | `/api/ai/summary` | `{article_id}` أو `{text}` |
| POST | `/api/ai/translate` | `{text, from, to}` |
| POST | `/api/ai/sentiment` | `{text}` |
| POST | `/api/ai/fact-check` | `{text, url?}` |
| POST | `/api/ai/chat` | `{message}` |
| POST | `/api/ai/personalize` | `{interests[], count}` |
| GET | `/api/ai/stats` | إحصائيات الاستخدام |

### 🔐 المصادقة
| Method | Path | الـ Body |
|--------|------|---------|
| POST | `/api/auth/register` | `{name, email, password}` |
| POST | `/api/auth/login` | `{email, password}` |
| POST | `/api/auth/logout` | - |
| GET | `/api/auth/me` | يتطلب Bearer token |
| PUT | `/api/auth/me` | تحديث الحساب |
| POST | `/api/auth/bookmark/:articleId` | حفظ مقال |
| GET | `/api/auth/bookmarks` | قائمة المحفوظات |

### 📧 النشرة البريدية
| Method | Path | الـ Body |
|--------|------|---------|
| POST | `/api/newsletter/subscribe` | `{email}` |
| POST | `/api/newsletter/unsubscribe` | `{email}` |
| GET | `/api/newsletter/stats` | الإحصائيات |

### 📞 التواصل والتعليقات
| Method | Path | |
|--------|------|-|
| POST | `/api/contact` | `{name, email, phone?, subject?, message}` |
| GET | `/api/comments/:articleId` | تعليقات مقال |
| POST | `/api/comments/:articleId` | `{author_name, content}` |
| POST | `/api/comments/like/:id` | إعجاب بتعليق |

### 🔥 التريندات
| Method | Path | |
|--------|------|-|
| GET | `/api/trending` | كل التريندات |
| GET | `/api/trending/breaking` | الأخبار العاجلة |

## 🧪 الاختبارات

```bash
node test.js
```

يُشغّل 25 اختبار شامل يغطي كل نقاط النهاية.

## 📁 بنية المشروع

```
backend/
├── server.js              # الخادم الرئيسي
├── database.js            # قاعدة بيانات JSON
├── seed.js                # البيانات الأولية
├── package.json
├── test.js                # اختبارات شاملة
├── middleware/
│   └── auth.js            # JWT + password hashing
├── routes/
│   ├── index.js           # الموزع
│   ├── articles.js
│   ├── categories.js
│   ├── stocks.js
│   ├── search.js
│   ├── ai.js              # 6 مميزات AI
│   ├── auth.js
│   ├── newsletter.js
│   ├── contact.js
│   ├── comments.js
│   └── trending.js
└── data/                  # ملفات JSON تلقائية
    ├── articles.json
    ├── users.json
    ├── stocks.json
    └── ...
```

## 🔒 الأمان

- كلمات المرور تُخزَّن مُشفّرة بـ scrypt + salt عشوائي
- التوكن موقّع بـ HMAC-SHA256 ويحتوي تاريخ انتهاء
- Rate limiting: 200 طلب/15 دقيقة للـ API العام، 60/دقيقة للـ AI
- حماية من Path Traversal، XSS، CSRF
- Security Headers: X-Content-Type-Options, X-Frame-Options
- CORS مفتوح للاستخدام العام (غيّره في الإنتاج)

## 📦 متطلبات النظام

- Node.js 18 أو أحدث (للـ fetch وبعض الأدوات الحديثة)
- لا توجد مكتبات خارجية تحتاج لتثبيت

## 🌐 ربط الـ Frontend

الخادم يخدم ملفات الـ Frontend تلقائياً. فقط شغّل:

```bash
node server.js
```

واذهب إلى `http://localhost:3000` لرؤية الموقع كاملاً.

أو استخدم `api-client.js` في صفحة HTML منفصلة:

```html
<script src="api-client.js"></script>
<script>
  API.articles.list().then(res => console.log(res.data));
  API.auth.login('user@test.com', 'password').then(res => console.log(res));
</script>
```

## 📊 الإنتاج (Production)

قبل النشر، غيّر:

1. `JWT_SECRET` في البيئة: `export JWT_SECRET=your-strong-secret`
2. CORS settings في `server.js`
3. Rate limits حسب حجم الاستخدام المتوقع
4. إعداد HTTPS (Reverse proxy مثل nginx)
