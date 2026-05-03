// ============================================
// routes/categories.js - مع SQLite
// ============================================

const db = require('../database');

module.exports = async (ctx) => {
  const { method, params, query, json } = ctx;
  const [catId] = params;

  // GET /api/categories
  if (method === 'GET' && !catId) {
    const cats = db.categories.all('sort_order', 'ASC').filter(c => c.active === 1);
    const data = cats.map(c => ({
      id: c.id, ...c,
      articles_count: db.articles.filter(a => a.category_id === c.id).length
    }));
    json(200, { data });
    return true;
  }

  // GET /api/categories/:id
  if (method === 'GET' && catId) {
    const category = db.categories.find(c => c.id === catId);
    if (!category) { json(404, { error: 'القسم غير موجود' }); return true; }
    const limit = Number(query.limit || 20);
    const offset = Number(query.offset || 0);
    const all = db.articles.filter(a => a.category_id === catId)
      .sort((a, b) => String(b.published_at || '').localeCompare(String(a.published_at || '')));
    const items = all.slice(offset, offset + limit);
    const total = all.length;
    const total_views = all.reduce((s, a) => s + (a.views || 0), 0);
    json(200, {
      category: { id: catId, ...category },
      data: items,
      meta: { total, total_views, limit, offset }
    });
    return true;
  }

  return false;
};
