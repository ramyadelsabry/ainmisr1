// ============================================
// بيانات الموقع - Ainmisr
// ============================================

// أسهم البورصة المصرية
const STOCKS_DATA = [
  { symbol: "EGX30", price: 32458.75, change: 2.85, up: true },
  { symbol: "EGX70", price: 4521.30, change: 1.42, up: true },
  { symbol: "EGX100", price: 9876.20, change: 0.95, up: true },
  { symbol: "COMI", name: "البنك التجاري الدولي", price: 85.40, change: 1.8, up: true },
  { symbol: "HRHO", name: "هيرميس القابضة", price: 24.15, change: 3.2, up: true },
  { symbol: "EAST", name: "الشرقية للدخان", price: 18.75, change: -0.5, up: false },
  { symbol: "TMGH", name: "طلعت مصطفى", price: 12.85, change: 2.1, up: true },
  { symbol: "OREG", name: "أوراسكوم", price: 9.50, change: -1.2, up: false },
  { symbol: "SWDY", name: "السويدي إليكتريك", price: 55.30, change: 4.5, up: true },
  { symbol: "EFIH", name: "المصرية للاتصالات", price: 38.90, change: 1.7, up: true },
  { symbol: "ABUK", name: "أبو قير للأسمدة", price: 42.60, change: -0.8, up: false },
  { symbol: "CLHO", name: "كليوباترا", price: 6.75, change: 2.9, up: true },
  { symbol: "GOLD", name: "الذهب (جرام 21)", price: 4850.00, change: 0.65, up: true, currency: "ج.م" },
  { symbol: "USD", name: "دولار أمريكي", price: 49.25, change: 0.15, up: true, currency: "ج.م" },
  { symbol: "EUR", name: "يورو", price: 53.80, change: -0.10, up: false, currency: "ج.م" },
  { symbol: "BTC", name: "بتكوين", price: 72500, change: 3.8, up: true, currency: "$" }
];

// أقسام الأخبار
const SECTIONS = [
  {
    id: "news",
    title: "أخبار",
    subtitle: "Latest News · أحدث المستجدات",
    icon: "fa-newspaper",
    color: "#d4af37",
    articles: [
      {
        title: "الرئيس السيسي يفتتح أكبر محطة طاقة شمسية في إفريقيا بأسوان",
        excerpt: "المشروع يوفر طاقة نظيفة لـ 2 مليون منزل ويعزز صادرات مصر من الكهرباء للدول المجاورة",
        author: "محمد عبدالله", time: "منذ 15 دقيقة", views: "12.5K",
        icon: "fa-solar-panel", sentiment: "positive", tag: "طاقة",
        bg: "linear-gradient(135deg, #ff8a00, #ffbc00)"
      },
      {
        title: "حكومة رقمية جديدة: كل الخدمات الحكومية على تطبيق واحد بحلول 2027",
        excerpt: "خطة طموحة لميكنة 1500 خدمة حكومية باستخدام تقنيات Blockchain والذكاء الاصطناعي",
        author: "سارة المصري", time: "منذ ساعة", views: "8.3K",
        icon: "fa-mobile-alt", sentiment: "positive", tag: "تكنولوجيا",
        bg: "linear-gradient(135deg, #0052cc, #00b4d8)"
      },
      {
        title: "مصر تتصدر الدول العربية في مؤشر الابتكار العالمي 2026",
        excerpt: "قفزة 15 مركزاً في المؤشر بفضل الاستثمارات في البحث العلمي وريادة الأعمال التكنولوجية",
        author: "خالد رمضان", time: "منذ ساعتين", views: "6.7K",
        icon: "fa-lightbulb", sentiment: "positive", tag: "ابتكار",
        bg: "linear-gradient(135deg, #8b5cf6, #ec4899)"
      },
      {
        title: "توقيع 18 اتفاقية تعاون علمي بين جامعات مصرية وهارفارد وMIT",
        excerpt: "برامج مشتركة لتبادل الطلاب والأبحاث في مجالات الذكاء الاصطناعي والطب الشخصي",
        author: "د. أحمد فتحي", time: "منذ 3 ساعات", views: "4.2K",
        icon: "fa-graduation-cap", sentiment: "positive", tag: "تعليم",
        bg: "linear-gradient(135deg, #1e3a8a, #3b82f6)"
      }
    ]
  },
  {
    id: "accidents",
    title: "حوادث",
    subtitle: "Incidents · آخر الحوادث والقضايا",
    icon: "fa-car-crash",
    color: "#e63946",
    articles: [
      {
        title: "الأمن يكشف لغز اختفاء سائح أوروبي بمنطقة الأهرامات بعد 72 ساعة",
        excerpt: "جهود مكثفة أسفرت عن العثور على السائح بحالة جيدة وضبط المتورطين في تضليل التحقيقات",
        author: "قسم الحوادث", time: "منذ 30 دقيقة", views: "25.4K",
        icon: "fa-search", sentiment: "neutral", tag: "قضية",
        bg: "linear-gradient(135deg, #2a2a2a, #555)"
      },
      {
        title: "حريق محدود بأحد مصانع العاشر من رمضان والدفاع المدني يسيطر خلال ساعة",
        excerpt: "لا إصابات بشرية والخسائر مادية محدودة - فتح تحقيق لمعرفة أسباب الحريق",
        author: "عمرو السيد", time: "منذ ساعة", views: "18.9K",
        icon: "fa-fire", sentiment: "negative", tag: "حريق",
        bg: "linear-gradient(135deg, #ff4d00, #8b0000)"
      },
      {
        title: "القبض على عصابة تزوير مستندات رسمية في 4 محافظات",
        excerpt: "ضبط أجهزة حديثة وختم مقلّد و2.5 مليون جنيه نقداً خلال مداهمات أمنية متزامنة",
        author: "محمد الشريف", time: "منذ 3 ساعات", views: "15.3K",
        icon: "fa-user-shield", sentiment: "neutral", tag: "أمني",
        bg: "linear-gradient(135deg, #1e1e1e, #3d3d3d)"
      },
      {
        title: "مرور القاهرة: تحويلات مرورية جديدة بسبب أعمال توسعة الطريق الدائري",
        excerpt: "مسارات بديلة لتجنب الاختناقات ابتداءً من الغد الأحد ولمدة 3 أسابيع",
        author: "إدارة المرور", time: "منذ 4 ساعات", views: "32.1K",
        icon: "fa-road", sentiment: "neutral", tag: "مرور",
        bg: "linear-gradient(135deg, #525252, #262626)"
      }
    ]
  },
  {
    id: "economy",
    title: "اقتصاد",
    subtitle: "Economy · البورصة والأعمال",
    icon: "fa-coins",
    color: "#d4af37",
    articles: [
      {
        title: "البورصة المصرية تحطم أرقامها القياسية: EGX30 يتجاوز 32 ألف نقطة",
        excerpt: "رؤوس أموال المستثمرين ترتفع 85 مليار جنيه في جلسة واحدة مع تدفقات أجنبية قياسية",
        author: "هبة الشيخ", time: "منذ 20 دقيقة", views: "45.8K",
        icon: "fa-chart-line", sentiment: "positive", tag: "بورصة",
        bg: "linear-gradient(135deg, #d4af37, #a67c00)"
      },
      {
        title: "صندوق النقد: مصر ضمن أسرع 5 اقتصادات نمواً في المنطقة خلال 2026",
        excerpt: "توقعات بنمو 5.8% وانخفاض التضخم إلى 6.5% بنهاية العام المالي الحالي",
        author: "د. محمود الحسيني", time: "منذ ساعة", views: "22.3K",
        icon: "fa-globe", sentiment: "positive", tag: "اقتصاد كلي",
        bg: "linear-gradient(135deg, #00b4d8, #0077b6)"
      },
      {
        title: "الذهب يكسر حاجز الـ5000 جنيه للجرام 21 لأول مرة في التاريخ",
        excerpt: "تحليل: أسباب الموجة الصاعدة وتوقعات الخبراء للأسعار في الأشهر القادمة",
        author: "نادر أبوالعينين", time: "منذ ساعتين", views: "67.2K",
        icon: "fa-ring", sentiment: "neutral", tag: "ذهب",
        bg: "linear-gradient(135deg, #ffd700, #b8860b)"
      },
      {
        title: "افتتاح أكبر مصنع بطاريات ليثيوم في الشرق الأوسط بقناة السويس",
        excerpt: "استثمارات 2.3 مليار دولار وفرص عمل لـ 8000 شاب مصري في مجال الطاقة المتجددة",
        author: "ياسر الشامي", time: "منذ 3 ساعات", views: "14.7K",
        icon: "fa-industry", sentiment: "positive", tag: "صناعة",
        bg: "linear-gradient(135deg, #065f46, #059669)"
      }
    ]
  },
  {
    id: "investigations",
    title: "تحقيقات",
    subtitle: "Investigations · تحقيقات حصرية مطوّلة",
    icon: "fa-user-secret",
    color: "#9333ea",
    articles: [
      {
        title: "حصري: كيف يعمل الذكاء الاصطناعي على إعادة تشكيل سوق العمل المصري؟",
        excerpt: "تحقيق موسع كشف اختفاء 12 مهنة وظهور 47 وظيفة جديدة - شهادات خبراء وأرقام صادمة",
        author: "فريق التحقيقات", time: "منذ ساعة", views: "38.5K",
        icon: "fa-brain", sentiment: "neutral", tag: "تحقيق",
        bg: "linear-gradient(135deg, #6e00ff, #00d4ff)"
      },
      {
        title: "ملف خاص: الأمن الغذائي المصري - هل نحن في أمان حتى 2050؟",
        excerpt: "أرقام حصرية عن الإنتاج والاستيراد وخطط زراعة الصحراء ومصادر المياه البديلة",
        author: "د. سمير هلال", time: "منذ 4 ساعات", views: "19.8K",
        icon: "fa-wheat-awn", sentiment: "neutral", tag: "تحقيق",
        bg: "linear-gradient(135deg, #ca8a04, #713f12)"
      },
      {
        title: "وراء الكواليس: كيف أصبحت القاهرة مركزاً عالمياً لصناعة الأفلام؟",
        excerpt: "استوديوهات جديدة واستثمارات هوليوود وبولييود - القصة الكاملة من الداخل",
        author: "مصطفى نبيل", time: "منذ 6 ساعات", views: "25.1K",
        icon: "fa-film", sentiment: "positive", tag: "تحقيق",
        bg: "linear-gradient(135deg, #7c2d12, #991b1b)"
      },
      {
        title: "تحقيق: كواليس حرب الفضاء بين أكبر شركات الاتصالات المصرية",
        excerpt: "استثمارات 50 مليار جنيه وسباق محموم على شبكات الجيل السادس والأقمار الصناعية",
        author: "إيمان عبدالعزيز", time: "منذ 8 ساعات", views: "16.4K",
        icon: "fa-satellite-dish", sentiment: "neutral", tag: "تحقيق",
        bg: "linear-gradient(135deg, #312e81, #4338ca)"
      }
    ]
  },
  {
    id: "art",
    title: "فن",
    subtitle: "Arts · السينما والموسيقى والمسرح",
    icon: "fa-palette",
    color: "#ec4899",
    articles: [
      {
        title: "مهرجان القاهرة السينمائي يعلن المشاركة الأكبر في تاريخه: 85 دولة",
        excerpt: "عروض حصرية لأحدث أفلام العالم وحضور ضيوف الشرف من هوليوود وبولييود",
        author: "ريهام كمال", time: "منذ ساعة", views: "14.2K",
        icon: "fa-film", sentiment: "positive", tag: "سينما",
        bg: "linear-gradient(135deg, #e11d48, #881337)"
      },
      {
        title: "عمرو دياب يطرح ألبومه الجديد ويحقق رقماً قياسياً في أول 24 ساعة",
        excerpt: "50 مليون استماع على المنصات العالمية وتصدر تريند تويتر في 12 دولة عربية",
        author: "مروة السعيد", time: "منذ 3 ساعات", views: "89.6K",
        icon: "fa-microphone", sentiment: "positive", tag: "موسيقى",
        bg: "linear-gradient(135deg, #be185d, #f472b6)"
      },
      {
        title: "إعادة افتتاح دار الأوبرا المصرية بعد أكبر عملية ترميم في تاريخها",
        excerpt: "تقنيات صوتية عالمية ومسرح ثلاثي الأبعاد وتجربة بصرية لا مثيل لها",
        author: "نهال إسماعيل", time: "منذ 5 ساعات", views: "11.3K",
        icon: "fa-building", sentiment: "positive", tag: "مسرح",
        bg: "linear-gradient(135deg, #7c2d12, #dc2626)"
      },
      {
        title: "نتفليكس تطلق أكبر مسلسل مصري بميزانية 200 مليون جنيه",
        excerpt: "بطولة نجوم الصف الأول وتصوير في 7 دول وإنتاج مشترك مع هوليوود",
        author: "أحمد السقا", time: "منذ 7 ساعات", views: "54.8K",
        icon: "fa-tv", sentiment: "positive", tag: "دراما",
        bg: "linear-gradient(135deg, #991b1b, #450a0a)"
      }
    ]
  }
];

// البودكاست
const PODCASTS = [
  {
    title: "نشرة الذكاء الاصطناعي اليومية",
    host: "يقدمها: Ainmisr AI (مولّدة بالذكاء الاصطناعي)",
    desc: "ملخص أهم أخبار اليوم في 10 دقائق بصوت طبيعي ومحلل",
    duration: "12:45",
    icon: "fa-robot",
    color: "linear-gradient(135deg, #6e00ff, #00d4ff)"
  },
  {
    title: "حوارات البورصة",
    host: "يقدمه: أحمد المصري",
    desc: "تحليل يومي لأسواق المال والاستثمار مع كبار الخبراء",
    duration: "28:10",
    icon: "fa-chart-line",
    color: "linear-gradient(135deg, #d4af37, #a67c00)"
  },
  {
    title: "بين السطور",
    host: "يقدمه: د. سلمى حسن",
    desc: "تحقيقات صوتية عميقة في القضايا التي تشغل الرأي العام",
    duration: "45:30",
    icon: "fa-microphone",
    color: "linear-gradient(135deg, #dc2626, #7f1d1d)"
  },
  {
    title: "مصر على الخريطة",
    host: "يقدمه: كريم الحكيم",
    desc: "بودكاست أسبوعي عن الملفات الجيوسياسية والدبلوماسية",
    duration: "55:20",
    icon: "fa-globe",
    color: "linear-gradient(135deg, #059669, #064e3b)"
  }
];

// الفيديوهات
const VIDEOS = {
  featured: {
    title: "وثائقي حصري: رحلة مصر الرقمية - من الورق إلى السحابة",
    views: "1.2 مليون مشاهدة",
    duration: "45:20",
    date: "أمس",
    bg: "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)",
    icon: "fa-film"
  },
  list: [
    { title: "مقابلة حصرية مع أكبر مستثمر عربي في وادي السيليكون", duration: "12:34", views: "420K", icon: "fa-play" },
    { title: "جولة داخل أكبر مركز بيانات في إفريقيا بالعاصمة الإدارية", duration: "8:45", views: "215K", icon: "fa-server" },
    { title: "تقرير خاص: المشروعات القومية في أسبوع", duration: "15:22", views: "680K", icon: "fa-city" },
    { title: "نشرة البورصة المصورة - تحليل يومي بالرسومات", duration: "6:18", views: "145K", icon: "fa-chart-bar" },
    { title: "كواليس حصرية من مهرجان الجونة السينمائي", duration: "10:05", views: "320K", icon: "fa-video" }
  ]
};

// ميزات الذكاء الاصطناعي
const AI_FEATURES = [
  {
    icon: "fa-file-lines",
    title: "الملخص الذكي",
    desc: "تلخيص أي مقال طويل في 30 ثانية بالنقاط الأساسية مع احتفاظ بالدقة"
  },
  {
    icon: "fa-volume-high",
    title: "القراءة الصوتية",
    desc: "استمع لأي مقال بصوت عربي طبيعي وتحكم في السرعة والنبرة"
  },
  {
    icon: "fa-language",
    title: "ترجمة فورية",
    desc: "ترجمة أي خبر إلى 50 لغة بدقة عالية من خلال نماذج الذكاء الاصطناعي"
  },
  {
    icon: "fa-face-smile",
    title: "تحليل المشاعر",
    desc: "تحليل ذكي لنبرة الخبر (إيجابي - سلبي - محايد) ومؤشر الموثوقية"
  },
  {
    icon: "fa-bullseye",
    title: "توصيات مخصصة",
    desc: "خوارزميات تتعلم من اهتماماتك وتقدم لك الأخبار التي تهمك فقط"
  },
  {
    icon: "fa-chart-pie",
    title: "تحليل البورصة",
    desc: "توقعات ذكية لحركة الأسهم وتنبيهات فورية للفرص الاستثمارية"
  },
  {
    icon: "fa-shield-halved",
    title: "كاشف الأخبار الكاذبة",
    desc: "تقنية متقدمة للتحقق من مصداقية المعلومات ومطابقتها مع مصادر موثوقة"
  },
  {
    icon: "fa-comments",
    title: "محادثة ذكية",
    desc: "اسأل المساعد الذكي عن أي خبر واحصل على إجابات وتحليلات فورية"
  }
];
