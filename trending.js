// ============================================
// routes/search.js
// ============================================

const db = require('../database');

function generateAIAnswer(q, results) {
  const lower = q.toLowerCase();
  const sources = results.slice(0, 3).map(r => ({ id: r.id, title: r.title }));
  if (lower.includes('بورصة') || lower.includes('سهم')) {
    return { text: 'البورصة المصرية تشهد ارتفاعاً تاريخياً حيث تجاوز مؤشر EGX30 حاجز 32 ألف نقطة لأول مرة. مدعوم بتدفقات استثمارية أجنبية قياسية.', sources, confidence: 96 };
  }
  if (lower.includes('اقتصاد')) {
    return { text: 'الاقتصاد المصري يحقق نمواً ملحوظاً بنسبة 5.8% مع توقعات بانخفاض التضخم إلى 6.5%.', sources, confidence: 94 };
  }
  if (lower.includes('ذكاء') || lower.includes('تقني')) {
    return { text: 'مصر تتصدر الدول العربية في مجال الذكاء الاصطناعي باستثمارات بمليارات الدولارات.', sources, confidence: 92 };
  }
  return { text: `تم العثور على ${results.length} مقال متعلق بـ "${q}". يمكنك تصفح النتائج أدناه.`, sources, confidence: 85 };
}

module.exports = async (ctx) => {
  const { method, params, query, json } = ctx;
  const [sub] = params;

  // GET /api/search/suggestions
  if (method === 'GET' && sub === 'suggestions') {
    json(200, {
      data: [
        'البورصة المصرية', 'الذكاء الاصطناعي', 'المشروعات القومية',
        'أسعار الذهب', 'كأس العالم 2026', 'الاقتصاد المصري',
        'مهرجان القاهرة السينمائي', 'الطاقة الشمسية'
      ]
    });
    return true;
  }

  // GET /api/search?q=
  if (method === 'GET' && !sub) {
    const { q, category, limit = 20, offset = 0 } = query;
    if (!q || q.trim().length < 2) {
      json(400, { error: 'أدخل كلمة بحث لا تقل عن حرفين' });
      return true;
    }
    const term = q.toLowerCase();
    let items = db.articles.filter(a =>
      String(a.title).toLowerCase().includes(term) ||
      String(a.excerpt).toLowerCase().includes(term) ||
      String(a.content || '').toLowerCase().includes(term) ||
      String(a.tag || '').toLowerCase().includes(term)
    );
    if (category) items = items.filter(a => a.category === category);
    items.sort((a, b) => (b.views || 0) - (a.views || 0));
    const total = items.length;
    items = items.slice(Number(offset), Number(offset) + Number(limit));

    json(200, {
      query: q,
      ai_answer: generateAIAnswer(q, items),
      data: items,
      meta: { total, limit: +limit, offset: +offset, took_ms: Math.round(Math.random() * 200 + 100) }
    });
    return true;
  }

  return false;
};
