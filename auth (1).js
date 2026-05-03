// ============================================
// routes/admin.js - لوحة تحكم الأدمن
// ============================================

const db = require('../database');
const { getUser } = require('../middleware/auth');

// التحقق من صلاحية الأدمن
function requireAdmin(req) {
  const user = getUser(req);
  if (!user) return { error: 'يجب تسجيل الدخول', status: 401 };
  const fullUser = db.users.findById(user.id);
  if (!fullUser || fullUser.role !== 'admin') {
    return { error: 'صلاحيات غير كافية - يجب أن تكون أدمن', status: 403 };
  }
  return { user: fullUser };
}

module.exports = async (ctx) => {
  const { method, params, body, query, json, req } = ctx;
  const [resource, action, id] = params;

  // التحقق من الصلاحيات لكل طلبات الأدمن
  const auth = requireAdmin(req);
  if (auth.error) { json(auth.status, { error: auth.error }); return true; }

  // ============================================
  // GET /api/admin/stats - إحصائيات لوحة التحكم
  // ============================================
  if (method === 'GET' && resource === 'stats') {
    const articles = db.articles.all();
    const totalViews = articles.reduce((s, a) => s + (a.views || 0), 0);
    const totalLikes = articles.reduce((s, a) => s + (a.likes || 0), 0);
    json(200, {
      counts: {
        articles: db.articles.count(),
        users: db.users.count(),
        comments: db.comments.count(),
        newsletter: db.newsletter.count(a => a.active === 1),
        contacts: db.contacts.count(a => a.status === 'new'),
        categories: db.categories.count(),
        stocks: db.stocks.count()
      },
      stats: {
        total_views: totalViews,
        total_likes: totalLikes,
        featured_articles: db.articles.count(a => a.featured === 1),
        published_articles: db.articles.count(a => a.status === 'published'),
        ai_requests: db.ai_logs.count()
      },
      recent: {
        articles: db.articles.sortBy('created_at', 'desc').slice(0, 5),
        comments: db.comments.sortBy('created_at', 'desc').slice(0, 5),
        contacts: db.contacts.sortBy('created_at', 'desc').slice(0, 5)
      },
      top_articles: db.articles.sortBy('views', 'desc').slice(0, 10)
    });
    return true;
  }

  // ============================================
  // ARTICLES CRUD
  // ============================================
  if (resource === 'articles') {
    if (method === 'GET' && !action) {
      json(200, { data: db.articles.all('id', 'DESC') });
      return true;
    }
    if (method === 'GET' && action) {
      const a = db.articles.findById(action);
      if (!a) { json(404, { error: 'غير موجود' }); return true; }
      json(200, { data: a });
      return true;
    }
    if (method === 'POST' && !action) {
      const required = ['title', 'category_id', 'author'];
      for (const f of required) if (!body[f]) { json(400, { error: `${f} مطلوب` }); return true; }
      const article = db.articles.insert({
        category_id: body.category_id,
        title: body.title,
        excerpt: body.excerpt || '',
        content: body.content || '',
        author: body.author,
        tag: body.tag || '',
        icon: body.icon || 'fa-newspaper',
        bg: body.bg || 'linear-gradient(135deg, #d4af37, #a67c00)',
        sentiment: body.sentiment || 'neutral',
        featured: body.featured ? 1 : 0,
        status: body.status || 'published'
      });
      json(201, { message: 'تم إنشاء المقال', data: article });
      return true;
    }
    if (method === 'PUT' && action) {
      const updates = {};
      ['title', 'excerpt', 'content', 'author', 'tag', 'icon', 'bg', 'sentiment', 'category_id', 'status'].forEach(k => {
        if (body[k] !== undefined) updates[k] = body[k];
      });
      if (body.featured !== undefined) updates.featured = body.featured ? 1 : 0;
      updates.updated_at = new Date().toISOString();
      const a = db.articles.update(action, updates);
      if (!a) { json(404, { error: 'غير موجود' }); return true; }
      json(200, { message: 'تم التحديث', data: a });
      return true;
    }
    if (method === 'DELETE' && action) {
      const ok = db.articles.delete(action);
      json(ok ? 200 : 404, ok ? { message: 'تم الحذف' } : { error: 'غير موجود' });
      return true;
    }
  }

  // ============================================
  // STOCKS CRUD
  // ============================================
  if (resource === 'stocks') {
    if (method === 'GET' && !action) {
      json(200, { data: db.stocks.all('sort_order', 'ASC') });
      return true;
    }
    if (method === 'POST' && !action) {
      if (!body.symbol) { json(400, { error: 'symbol مطلوب' }); return true; }
      const stock = db.stocks.insert({
        symbol: body.symbol.toUpperCase(),
        name: body.name || null,
        price: parseFloat(body.price) || 0,
        change_pct: parseFloat(body.change_pct) || 0,
        currency: body.currency || 'ج.م',
        is_index: body.is_index ? 1 : 0,
        sort_order: parseInt(body.sort_order) || 0
      });
      json(201, { data: stock });
      return true;
    }
    if (method === 'PUT' && action) {
      const updates = {};
      ['name', 'currency'].forEach(k => { if (body[k] !== undefined) updates[k] = body[k]; });
      if (body.price !== undefined) updates.price = parseFloat(body.price);
      if (body.change_pct !== undefined) updates.change_pct = parseFloat(body.change_pct);
      if (body.is_index !== undefined) updates.is_index = body.is_index ? 1 : 0;
      if (body.sort_order !== undefined) updates.sort_order = parseInt(body.sort_order);
      updates.updated_at = new Date().toISOString();
      const s = db.stocks.update(action, updates);
      json(s ? 200 : 404, s ? { data: s } : { error: 'غير موجود' });
      return true;
    }
    if (method === 'DELETE' && action) {
      const ok = db.stocks.delete(action);
      json(ok ? 200 : 404, ok ? { message: 'تم الحذف' } : { error: 'غير موجود' });
      return true;
    }
  }

  // ============================================
  // CATEGORIES CRUD
  // ============================================
  if (resource === 'categories') {
    if (method === 'GET' && !action) {
      json(200, { data: db.categories.all('sort_order', 'ASC') });
      return true;
    }
    if (method === 'POST' && !action) {
      if (!body.id || !body.title) { json(400, { error: 'id و title مطلوبان' }); return true; }
      try {
        const cat = db.categories.insert({
          id: body.id,
          title: body.title,
          subtitle: body.subtitle || '',
          icon: body.icon || 'fa-tag',
          color: body.color || '#d4af37',
          sort_order: parseInt(body.sort_order) || 0,
          active: 1
        });
        json(201, { data: cat });
      } catch (e) { json(400, { error: 'رقم القسم موجود بالفعل' }); }
      return true;
    }
    if (method === 'PUT' && action) {
      const updates = {};
      ['title', 'subtitle', 'icon', 'color'].forEach(k => { if (body[k] !== undefined) updates[k] = body[k]; });
      if (body.sort_order !== undefined) updates.sort_order = parseInt(body.sort_order);
      if (body.active !== undefined) updates.active = body.active ? 1 : 0;
      try {
        db.exec(`UPDATE categories SET ${Object.keys(updates).map(k => `${k} = ?`).join(', ')} WHERE id = ?`,
          ...Object.values(updates), action);
        const c = db.categories.find(c => c.id === action);
        json(200, { data: c });
      } catch (e) { json(500, { error: e.message }); }
      return true;
    }
    if (method === 'DELETE' && action) {
      try {
        db.exec(`DELETE FROM categories WHERE id = ?`, action);
        json(200, { message: 'تم الحذف' });
      } catch (e) { json(400, { error: 'لا يمكن الحذف - القسم يحتوي مقالات' }); }
      return true;
    }
  }

  // ============================================
  // USERS Management
  // ============================================
  if (resource === 'users') {
    if (method === 'GET' && !action) {
      const users = db.users.all('id', 'DESC').map(u => {
        const { password, ...safe } = u;
        return safe;
      });
      json(200, { data: users });
      return true;
    }
    if (method === 'PUT' && action) {
      const updates = {};
      ['name', 'role'].forEach(k => { if (body[k] !== undefined) updates[k] = body[k]; });
      if (body.active !== undefined) updates.active = body.active ? 1 : 0;
      const u = db.users.update(action, updates);
      if (u) { delete u.password; }
      json(u ? 200 : 404, u ? { data: u } : { error: 'غير موجود' });
      return true;
    }
    if (method === 'DELETE' && action) {
      const ok = db.users.delete(action);
      json(ok ? 200 : 404, ok ? { message: 'تم الحذف' } : { error: 'غير موجود' });
      return true;
    }
  }

  // ============================================
  // COMMENTS Moderation
  // ============================================
  if (resource === 'comments') {
    if (method === 'GET' && !action) {
      json(200, { data: db.comments.all('id', 'DESC') });
      return true;
    }
    if (method === 'PUT' && action) {
      const updates = {};
      if (body.status) updates.status = body.status;
      if (body.verified !== undefined) updates.verified = body.verified ? 1 : 0;
      const c = db.comments.update(action, updates);
      json(c ? 200 : 404, c ? { data: c } : { error: 'غير موجود' });
      return true;
    }
    if (method === 'DELETE' && action) {
      const ok = db.comments.delete(action);
      json(ok ? 200 : 404, ok ? { message: 'تم الحذف' } : { error: 'غير موجود' });
      return true;
    }
  }

  // ============================================
  // NEWSLETTER
  // ============================================
  if (resource === 'newsletter') {
    if (method === 'GET' && !action) {
      json(200, { data: db.newsletter.all('id', 'DESC') });
      return true;
    }
    if (method === 'DELETE' && action) {
      const ok = db.newsletter.delete(action);
      json(ok ? 200 : 404, ok ? { message: 'تم الحذف' } : { error: 'غير موجود' });
      return true;
    }
  }

  // ============================================
  // CONTACT MESSAGES
  // ============================================
  if (resource === 'contacts') {
    if (method === 'GET' && !action) {
      json(200, { data: db.contacts.all('id', 'DESC') });
      return true;
    }
    if (method === 'PUT' && action) {
      const c = db.contacts.update(action, { status: body.status || 'read' });
      json(c ? 200 : 404, c ? { data: c } : { error: 'غير موجود' });
      return true;
    }
    if (method === 'DELETE' && action) {
      const ok = db.contacts.delete(action);
      json(ok ? 200 : 404, ok ? { message: 'تم الحذف' } : { error: 'غير موجود' });
      return true;
    }
  }

  // ============================================
  // SETTINGS
  // ============================================
  if (resource === 'settings') {
    if (method === 'GET' && !action) {
      const settings = {};
      db.settings.all().forEach(s => { settings[s.key] = s.value; });
      json(200, { data: settings });
      return true;
    }
    if (method === 'PUT' && !action) {
      Object.entries(body).forEach(([key, value]) => {
        const exists = db.settings.find(s => s.key === key);
        if (exists) {
          db.exec(`UPDATE settings SET value = ?, updated_at = datetime('now') WHERE key = ?`, String(value), key);
        } else {
          db.settings.insert({ key, value: String(value) });
        }
      });
      json(200, { message: 'تم الحفظ' });
      return true;
    }
  }

  return false;
};
