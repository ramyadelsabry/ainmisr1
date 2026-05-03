// ============================================
// routes/auth.js
// ============================================

const db = require('../database');
const { sign, getUser, hashPassword, verifyPassword } = require('../middleware/auth');

module.exports = async (ctx) => {
  const { method, params, body, json, req } = ctx;
  const [action, sub] = params;

  // POST /api/auth/register
  if (action === 'register' && method === 'POST') {
    const { name, email, password } = body;
    if (!name || !email || !password) {
      json(400, { error: 'كل الحقول مطلوبة' }); return true;
    }
    if (password.length < 6) {
      json(400, { error: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' }); return true;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      json(400, { error: 'بريد إلكتروني غير صالح' }); return true;
    }
    const existing = db.users.find(u => u.email === email);
    if (existing) { json(409, { error: 'البريد مستخدم بالفعل' }); return true; }

    const user = db.users.insert({
      name, email,
      password: hashPassword(password),
      role: 'user',
      avatar: null,
      email_verified: 0
    });
    const token = sign({ id: user.id, email: user.email });
    const { password: _, ...safeUser } = user;
    json(201, { message: 'تم إنشاء الحساب بنجاح', token, user: safeUser });
    return true;
  }

  // POST /api/auth/login
  if (action === 'login' && method === 'POST') {
    const { email, password } = body;
    if (!email || !password) { json(400, { error: 'البريد وكلمة المرور مطلوبان' }); return true; }
    const user = db.users.find(u => u.email === email);
    if (!user || !verifyPassword(password, user.password)) {
      json(401, { error: 'البريد أو كلمة المرور غير صحيحة' }); return true;
    }
    const token = sign({ id: user.id, email: user.email });
    const { password: _, ...safeUser } = user;
    json(200, { message: 'تم تسجيل الدخول', token, user: safeUser });
    return true;
  }

  // POST /api/auth/logout
  if (action === 'logout' && method === 'POST') {
    json(200, { message: 'تم تسجيل الخروج' });
    return true;
  }

  // GET /api/auth/me
  if (action === 'me' && method === 'GET') {
    const u = getUser(req);
    if (!u) { json(401, { error: 'يجب تسجيل الدخول' }); return true; }
    const user = db.users.findById(u.id);
    if (!user) { json(404, { error: 'المستخدم غير موجود' }); return true; }
    const { password: _, ...safe } = user;
    json(200, { user: safe });
    return true;
  }

  // PUT /api/auth/me
  if (action === 'me' && method === 'PUT') {
    const u = getUser(req);
    if (!u) { json(401, { error: 'يجب تسجيل الدخول' }); return true; }
    const updates = {};
    if (body.name) updates.name = body.name;
    if (body.avatar) updates.avatar = body.avatar;
    if (body.interests) updates.interests = JSON.stringify(body.interests);
    if (Object.keys(updates).length === 0) {
      json(400, { error: 'لا يوجد ما يُحدّث' }); return true;
    }
    const user = db.users.update(u.id, updates);
    const { password: _, ...safe } = user;
    json(200, { message: 'تم التحديث', user: safe });
    return true;
  }

  // POST /api/auth/bookmark/:articleId
  if (action === 'bookmark' && method === 'POST') {
    const u = getUser(req);
    if (!u) { json(401, { error: 'يجب تسجيل الدخول' }); return true; }
    const articleId = Number(sub);
    const existing = db.bookmarks.find(b => b.user_id === u.id && b.article_id === articleId);
    if (existing) {
      db.bookmarks.delete(existing.id);
      json(200, { message: 'تم إزالة المقال من المحفوظات', bookmarked: false });
      return true;
    }
    db.bookmarks.insert({ user_id: u.id, article_id: articleId });
    json(200, { message: 'تم حفظ المقال', bookmarked: true });
    return true;
  }

  // GET /api/auth/bookmarks
  if (action === 'bookmarks' && method === 'GET') {
    const u = getUser(req);
    if (!u) { json(401, { error: 'يجب تسجيل الدخول' }); return true; }
    const userBookmarks = db.bookmarks.filter(b => b.user_id === u.id);
    const articles = userBookmarks.map(b => db.articles.findById(b.article_id)).filter(Boolean);
    json(200, { data: articles });
    return true;
  }

  return false;
};
