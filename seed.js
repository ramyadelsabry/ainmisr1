// ============================================
// زرع البيانات الأولية في SQLite
// ============================================

module.exports = function seed(db) {
  // ====== الأقسام ======
  const categories = [
    { id: 'news', title: 'أخبار', subtitle: 'Latest News', icon: 'fa-newspaper', color: '#d4af37', sort_order: 1 },
    { id: 'accidents', title: 'حوادث', subtitle: 'Incidents', icon: 'fa-car-crash', color: '#e63946', sort_order: 2 },
    { id: 'economy', title: 'اقتصاد', subtitle: 'Economy', icon: 'fa-coins', color: '#d4af37', sort_order: 3 },
    { id: 'investigations', title: 'تحقيقات', subtitle: 'Investigations', icon: 'fa-user-secret', color: '#9333ea', sort_order: 4 },
    { id: 'art', title: 'فن', subtitle: 'Arts', icon: 'fa-palette', color: '#ec4899', sort_order: 5 },
    { id: 'podcast', title: 'بودكاست', subtitle: 'Podcasts', icon: 'fa-podcast', color: '#6e00ff', sort_order: 6 },
    { id: 'video', title: 'فيديو', subtitle: 'Videos', icon: 'fa-video', color: '#00d4ff', sort_order: 7 }
  ];
  categories.forEach(c => db.categories.insert(c));
  console.log('  ✓ تم زرع', categories.length, 'قسم');

  // ====== المقالات ======
  const articles = [
    { category_id: 'news', title: 'الرئيس السيسي يفتتح أكبر محطة طاقة شمسية في إفريقيا بأسوان', excerpt: 'المشروع يوفر طاقة نظيفة لـ 2 مليون منزل ويعزز صادرات مصر من الكهرباء للدول المجاورة', content: 'افتتح الرئيس اليوم أكبر محطة طاقة شمسية في إفريقيا بأسوان.', author: 'محمد عبدالله', tag: 'طاقة', icon: 'fa-solar-panel', bg: 'linear-gradient(135deg, #ff8a00, #ffbc00)', sentiment: 'positive', views: 12500, likes: 320, featured: 1 },
    { category_id: 'news', title: 'حكومة رقمية جديدة: كل الخدمات الحكومية على تطبيق واحد بحلول 2027', excerpt: 'خطة طموحة لميكنة 1500 خدمة حكومية باستخدام تقنيات Blockchain والذكاء الاصطناعي', content: 'كشفت الحكومة عن خطة طموحة لميكنة 1500 خدمة.', author: 'سارة المصري', tag: 'تكنولوجيا', icon: 'fa-mobile-alt', bg: 'linear-gradient(135deg, #0052cc, #00b4d8)', sentiment: 'positive', views: 8300, likes: 189, featured: 0 },
    { category_id: 'news', title: 'مصر تتصدر الدول العربية في مؤشر الابتكار العالمي 2026', excerpt: 'قفزة 15 مركزاً في المؤشر بفضل الاستثمارات في البحث العلمي', content: 'حققت مصر قفزة قياسية.', author: 'خالد رمضان', tag: 'ابتكار', icon: 'fa-lightbulb', bg: 'linear-gradient(135deg, #8b5cf6, #ec4899)', sentiment: 'positive', views: 6700, likes: 142, featured: 0 },
    { category_id: 'news', title: 'توقيع 18 اتفاقية تعاون علمي بين جامعات مصرية وهارفارد وMIT', excerpt: 'برامج مشتركة لتبادل الطلاب والأبحاث في مجالات الذكاء الاصطناعي', content: 'وقّعت الجامعات المصرية 18 اتفاقية.', author: 'د. أحمد فتحي', tag: 'تعليم', icon: 'fa-graduation-cap', bg: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', sentiment: 'positive', views: 4200, likes: 98, featured: 0 },

    { category_id: 'accidents', title: 'الأمن يكشف لغز اختفاء سائح أوروبي بمنطقة الأهرامات بعد 72 ساعة', excerpt: 'جهود مكثفة أسفرت عن العثور على السائح بحالة جيدة', content: 'نجحت قوات الأمن.', author: 'قسم الحوادث', tag: 'قضية', icon: 'fa-search', bg: 'linear-gradient(135deg, #2a2a2a, #555)', sentiment: 'neutral', views: 25400, likes: 412, featured: 1 },
    { category_id: 'accidents', title: 'حريق محدود بأحد مصانع العاشر من رمضان والدفاع المدني يسيطر خلال ساعة', excerpt: 'لا إصابات بشرية والخسائر مادية محدودة', content: 'شب حريق محدود.', author: 'عمرو السيد', tag: 'حريق', icon: 'fa-fire', bg: 'linear-gradient(135deg, #ff4d00, #8b0000)', sentiment: 'negative', views: 18900, likes: 87, featured: 0 },
    { category_id: 'accidents', title: 'القبض على عصابة تزوير مستندات رسمية في 4 محافظات', excerpt: 'ضبط أجهزة حديثة وختم مقلّد و2.5 مليون جنيه نقداً', content: 'ألقت قوات الأمن القبض.', author: 'محمد الشريف', tag: 'أمني', icon: 'fa-user-shield', bg: 'linear-gradient(135deg, #1e1e1e, #3d3d3d)', sentiment: 'neutral', views: 15300, likes: 203, featured: 0 },
    { category_id: 'accidents', title: 'مرور القاهرة: تحويلات مرورية جديدة بسبب أعمال توسعة الطريق الدائري', excerpt: 'مسارات بديلة لتجنب الاختناقات', content: 'أعلنت إدارة مرور القاهرة.', author: 'إدارة المرور', tag: 'مرور', icon: 'fa-road', bg: 'linear-gradient(135deg, #525252, #262626)', sentiment: 'neutral', views: 32100, likes: 78, featured: 0 },

    { category_id: 'economy', title: 'البورصة المصرية تحطم أرقامها القياسية: EGX30 يتجاوز 32 ألف نقطة', excerpt: 'رؤوس أموال المستثمرين ترتفع 85 مليار جنيه في جلسة واحدة', content: 'شهدت البورصة المصرية اليوم واحدة من أقوى جلساتها التاريخية.', author: 'هبة الشيخ', tag: 'بورصة', icon: 'fa-chart-line', bg: 'linear-gradient(135deg, #d4af37, #a67c00)', sentiment: 'positive', views: 45800, likes: 892, featured: 1 },
    { category_id: 'economy', title: 'صندوق النقد: مصر ضمن أسرع 5 اقتصادات نمواً في المنطقة خلال 2026', excerpt: 'توقعات بنمو 5.8% وانخفاض التضخم إلى 6.5%', content: 'أكد صندوق النقد الدولي.', author: 'د. محمود الحسيني', tag: 'اقتصاد كلي', icon: 'fa-globe', bg: 'linear-gradient(135deg, #00b4d8, #0077b6)', sentiment: 'positive', views: 22300, likes: 456, featured: 0 },
    { category_id: 'economy', title: 'الذهب يكسر حاجز الـ5000 جنيه للجرام 21 لأول مرة في التاريخ', excerpt: 'تحليل: أسباب الموجة الصاعدة وتوقعات الخبراء', content: 'كسر الذهب حاجز الـ5000 جنيه.', author: 'نادر أبوالعينين', tag: 'ذهب', icon: 'fa-ring', bg: 'linear-gradient(135deg, #ffd700, #b8860b)', sentiment: 'neutral', views: 67200, likes: 1203, featured: 0 },
    { category_id: 'economy', title: 'افتتاح أكبر مصنع بطاريات ليثيوم في الشرق الأوسط بقناة السويس', excerpt: 'استثمارات 2.3 مليار دولار وفرص عمل لـ 8000 شاب مصري', content: 'افتُتح اليوم أكبر مصنع.', author: 'ياسر الشامي', tag: 'صناعة', icon: 'fa-industry', bg: 'linear-gradient(135deg, #065f46, #059669)', sentiment: 'positive', views: 14700, likes: 267, featured: 0 },

    { category_id: 'investigations', title: 'حصري: كيف يعمل الذكاء الاصطناعي على إعادة تشكيل سوق العمل المصري؟', excerpt: 'تحقيق موسع كشف اختفاء 12 مهنة وظهور 47 وظيفة جديدة', content: 'تحقيق مطوّل.', author: 'فريق التحقيقات', tag: 'تحقيق', icon: 'fa-brain', bg: 'linear-gradient(135deg, #6e00ff, #00d4ff)', sentiment: 'neutral', views: 38500, likes: 712, featured: 1 },
    { category_id: 'investigations', title: 'ملف خاص: الأمن الغذائي المصري - هل نحن في أمان حتى 2050؟', excerpt: 'أرقام حصرية عن الإنتاج والاستيراد', content: 'ملف خاص.', author: 'د. سمير هلال', tag: 'تحقيق', icon: 'fa-wheat-awn', bg: 'linear-gradient(135deg, #ca8a04, #713f12)', sentiment: 'neutral', views: 19800, likes: 345, featured: 0 },
    { category_id: 'investigations', title: 'وراء الكواليس: كيف أصبحت القاهرة مركزاً عالمياً لصناعة الأفلام؟', excerpt: 'استوديوهات جديدة واستثمارات هوليوود', content: 'تحقيق.', author: 'مصطفى نبيل', tag: 'تحقيق', icon: 'fa-film', bg: 'linear-gradient(135deg, #7c2d12, #991b1b)', sentiment: 'positive', views: 25100, likes: 478, featured: 0 },
    { category_id: 'investigations', title: 'تحقيق: كواليس حرب الفضاء بين أكبر شركات الاتصالات المصرية', excerpt: 'استثمارات 50 مليار جنيه', content: 'تحقيق.', author: 'إيمان عبدالعزيز', tag: 'تحقيق', icon: 'fa-satellite-dish', bg: 'linear-gradient(135deg, #312e81, #4338ca)', sentiment: 'neutral', views: 16400, likes: 234, featured: 0 },

    { category_id: 'art', title: 'مهرجان القاهرة السينمائي يعلن المشاركة الأكبر في تاريخه: 85 دولة', excerpt: 'عروض حصرية لأحدث أفلام العالم', content: 'أعلن مهرجان القاهرة.', author: 'ريهام كمال', tag: 'سينما', icon: 'fa-film', bg: 'linear-gradient(135deg, #e11d48, #881337)', sentiment: 'positive', views: 14200, likes: 289, featured: 1 },
    { category_id: 'art', title: 'عمرو دياب يطرح ألبومه الجديد ويحقق رقماً قياسياً في أول 24 ساعة', excerpt: '50 مليون استماع على المنصات العالمية', content: 'طرح النجم عمرو دياب.', author: 'مروة السعيد', tag: 'موسيقى', icon: 'fa-microphone', bg: 'linear-gradient(135deg, #be185d, #f472b6)', sentiment: 'positive', views: 89600, likes: 2340, featured: 0 },
    { category_id: 'art', title: 'إعادة افتتاح دار الأوبرا المصرية بعد أكبر عملية ترميم في تاريخها', excerpt: 'تقنيات صوتية عالمية ومسرح ثلاثي الأبعاد', content: 'أعيد افتتاح دار الأوبرا.', author: 'نهال إسماعيل', tag: 'مسرح', icon: 'fa-building', bg: 'linear-gradient(135deg, #7c2d12, #dc2626)', sentiment: 'positive', views: 11300, likes: 156, featured: 0 },
    { category_id: 'art', title: 'نتفليكس تطلق أكبر مسلسل مصري بميزانية 200 مليون جنيه', excerpt: 'بطولة نجوم الصف الأول', content: 'أعلنت نتفليكس.', author: 'أحمد السقا', tag: 'دراما', icon: 'fa-tv', bg: 'linear-gradient(135deg, #991b1b, #450a0a)', sentiment: 'positive', views: 54800, likes: 1089, featured: 0 }
  ];
  articles.forEach(a => db.articles.insert(a));
  console.log('  ✓ تم زرع', articles.length, 'مقال');

  // ====== الأسهم ======
  const stocks = [
    { symbol: 'EGX30', name: null, price: 32458.75, change_pct: 2.85, currency: 'نقطة', is_index: 1, sort_order: 1 },
    { symbol: 'EGX70', name: null, price: 4521.30, change_pct: 1.42, currency: 'نقطة', is_index: 1, sort_order: 2 },
    { symbol: 'EGX100', name: null, price: 9876.20, change_pct: 0.95, currency: 'نقطة', is_index: 1, sort_order: 3 },
    { symbol: 'COMI', name: 'البنك التجاري الدولي', price: 85.40, change_pct: 1.8, currency: 'ج.م', is_index: 0, sort_order: 4 },
    { symbol: 'HRHO', name: 'هيرميس القابضة', price: 24.15, change_pct: 3.2, currency: 'ج.م', is_index: 0, sort_order: 5 },
    { symbol: 'EAST', name: 'الشرقية للدخان', price: 18.75, change_pct: -0.5, currency: 'ج.م', is_index: 0, sort_order: 6 },
    { symbol: 'TMGH', name: 'طلعت مصطفى', price: 12.85, change_pct: 2.1, currency: 'ج.م', is_index: 0, sort_order: 7 },
    { symbol: 'OREG', name: 'أوراسكوم', price: 9.50, change_pct: -1.2, currency: 'ج.م', is_index: 0, sort_order: 8 },
    { symbol: 'SWDY', name: 'السويدي إليكتريك', price: 55.30, change_pct: 4.5, currency: 'ج.م', is_index: 0, sort_order: 9 },
    { symbol: 'EFIH', name: 'المصرية للاتصالات', price: 38.90, change_pct: 1.7, currency: 'ج.م', is_index: 0, sort_order: 10 },
    { symbol: 'ABUK', name: 'أبو قير للأسمدة', price: 42.60, change_pct: -0.8, currency: 'ج.م', is_index: 0, sort_order: 11 },
    { symbol: 'CLHO', name: 'كليوباترا', price: 6.75, change_pct: 2.9, currency: 'ج.م', is_index: 0, sort_order: 12 },
    { symbol: 'GOLD', name: 'الذهب (جرام 21)', price: 4850.00, change_pct: 0.65, currency: 'ج.م', is_index: 0, sort_order: 13 },
    { symbol: 'USD', name: 'دولار أمريكي', price: 49.25, change_pct: 0.15, currency: 'ج.م', is_index: 0, sort_order: 14 },
    { symbol: 'EUR', name: 'يورو', price: 53.80, change_pct: -0.10, currency: 'ج.م', is_index: 0, sort_order: 15 },
    { symbol: 'BTC', name: 'بتكوين', price: 72500, change_pct: 3.8, currency: '$', is_index: 0, sort_order: 16 }
  ];
  stocks.forEach(s => db.stocks.insert(s));
  console.log('  ✓ تم زرع', stocks.length, 'سهم');

  // ====== المستخدم الأدمن الافتراضي ======
  const crypto = require('crypto');
  function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${hash}`;
  }
  db.users.insert({
    name: 'المدير العام',
    email: 'admin@ainmisr.com',
    password: hashPassword('admin123'),
    role: 'admin',
    email_verified: 1,
    active: 1
  });
  console.log('  ✓ تم إنشاء حساب الأدمن (admin@ainmisr.com / admin123)');

  // ====== تعليقات تجريبية ======
  const comments = [
    { article_id: 9, author_name: 'أحمد محمود', content: 'تحليل ممتاز ومعلومات قيمة، شكراً للكاتبة.', likes: 45, verified: 1 },
    { article_id: 9, author_name: 'سارة علي', content: 'أخيراً ارتفاعات حقيقية!', likes: 28, verified: 0 },
    { article_id: 9, author_name: 'محمد الخبير', content: 'الإصلاحات الاقتصادية بدأت تؤتي ثمارها.', likes: 89, verified: 1 }
  ];
  comments.forEach(c => db.comments.insert(c));
  console.log('  ✓ تم زرع', comments.length, 'تعليق');

  // ====== الإعدادات الافتراضية ======
  const settings = [
    { key: 'site_name', value: 'Ainmisr' },
    { key: 'site_description', value: 'أول موقع إخباري عربي يعتمد على الذكاء الاصطناعي' },
    { key: 'admin_email', value: 'admin@ainmisr.com' },
    { key: 'maintenance_mode', value: '0' }
  ];
  settings.forEach(s => db.settings.insert(s));

  console.log('✅ اكتمل زرع البيانات\n');
};
