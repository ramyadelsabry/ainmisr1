// ============================================
// routes/articles.js - مع SQLite
// ============================================

const db = require('../database');

module.exports = async (ctx) => {
  const { method, params, query, body, json } = ctx;
  const [id, action] = params;

  // GET /api/articles
  if (method === 'GET' && !id) {
    const { category, limit = 20, offset = 0, sort = 'published_at', order = 'desc' } = query;
    let items = db.articles.all();
    if (category) items = items.filter(a => a.category_id === category);
    items.sort((a, b) => {
      const sign = order === 'asc' ? 1 : -1;
      if (typeof a[sort] === 'number') return sign * (a[sort] - b[sort]);
      return sign * String(a[sort] || '').localeCompare(String(b[sort] || ''));
    });
    const total = items.length;
    items = items.slice(Number(offset), Number(offset) + Number(limit));
    json(200, {
      data: items,
      meta: { total, limit: +limit, offset: +offset, has_more: +offset + items.length < total }
    });
    return true;
  }

  // GET /api/articles/trending
  if (method === 'GET' && id === 'trending') {
    const limit = Number(query.limit || 5);
    const top = db.articles.sortBy('views', 'desc').slice(0, limit)
      .map(a => ({ id: a.id, title: a.title, category: a.category_id, views: a.views }));
    json(200, { data: top });
    return true;
  }

  // GET /api/articles/featured
  if (method === 'GET' && id === 'featured') {
    const items = db.articles.filter(a => a.featured === 1).slice(0, 6);
    json(200, { data: items });
    return true;
  }

  // GET /api/articles/:id
  if (method === 'GET' && id && !action) {
    const article = db.articles.findById(id);
    if (!article) { json(404, { error: 'المقال غير موجود' }); return true; }
    db.articles.update(id, { views: (article.views || 0) + 1 });
    const related = db.articles
      .filter(a => a.category_id === article.category_id && a.id !== article.id)
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 3)
      .map(a => ({ id: a.id, title: a.title, category: a.category_id, excerpt: a.excerpt, icon: a.icon, bg: a.bg }));
    json(200, { data: { ...article, views: (article.views || 0) + 1 }, related });
    return true;
  }

  // POST /api/articles/:id/like
  if (method === 'POST' && id && action === 'like') {
    const article = db.articles.findById(id);
    if (!article) { json(404, { error: 'المقال غير موجود' }); return true; }
    const updated = db.articles.update(id, { likes: (article.likes || 0) + 1 });
    json(200, { success: true, likes: updated.likes });
    return true;
  }

  return false;
};
