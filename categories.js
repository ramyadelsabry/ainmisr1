// ============================================
// routes/comments.js
// ============================================

const db = require('../database');
const { getUser } = require('../middleware/auth');

module.exports = async (ctx) => {
  const { method, params, body, json, req } = ctx;
  const [articleId, action] = params;

  // POST /api/comments/like/:id
  if (method === 'POST' && articleId === 'like' && action) {
    const comment = db.comments.findById(action);
    if (!comment) { json(404, { error: 'التعليق غير موجود' }); return true; }
    const updated = db.comments.update(action, { likes: (comment.likes || 0) + 1 });
    json(200, { success: true, likes: updated.likes });
    return true;
  }

  // GET /api/comments/:articleId
  if (method === 'GET' && articleId) {
    const items = db.comments.filter(c => c.article_id === Number(articleId))
      .sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')))
      .slice(0, 100);
    json(200, { data: items, total: items.length });
    return true;
  }

  // POST /api/comments/:articleId
  if (method === 'POST' && articleId) {
    const { author_name, content } = body;
    if (!content || content.trim().length < 2) { json(400, { error: 'التعليق قصير جداً' }); return true; }
    if (content.length > 1000) { json(400, { error: 'التعليق طويل جداً' }); return true; }
    const offensive = ['سب', 'شتم', 'إهانة'];
    if (offensive.some(w => content.includes(w))) {
      json(400, { error: 'التعليق يحتوي محتوى غير مناسب' }); return true;
    }
    const user = getUser(req);
    const authorName = user ? user.email.split('@')[0] : author_name;
    if (!authorName) { json(400, { error: 'أدخل اسمك' }); return true; }
    const comment = db.comments.insert({
      article_id: Number(articleId),
      user_id: user?.id || null,
      author_name: authorName,
      content,
      likes: 0,
      verified: user ? 1 : 0
    });
    json(201, { message: 'تم نشر التعليق', data: comment });
    return true;
  }

  return false;
};
