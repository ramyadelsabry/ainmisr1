// ============================================
// routes/index.js - الراوتر الموحد
// ============================================

const articles = require('./articles');
const categories = require('./categories');
const stocks = require('./stocks');
const search = require('./search');
const ai = require('./ai');
const auth = require('./auth');
const newsletter = require('./newsletter');
const contact = require('./contact');
const comments = require('./comments');
const trending = require('./trending');
const admin = require('./admin');

// موزع الطلبات على الوحدات المتخصصة
async function dispatch(ctx) {
  const { pathname, req } = ctx;
  const method = req.method;

  // تقسيم المسار
  const parts = pathname.split('/').filter(Boolean); // ['api', 'articles', '1']
  if (parts[0] !== 'api') return false;
  const module = parts[1];

  const handlers = {
    articles, categories, stocks, search, ai, auth,
    newsletter, contact, comments, trending, admin
  };

  const handler = handlers[module];
  if (!handler) return false;

  ctx.params = parts.slice(2);
  ctx.method = method;
  return await handler(ctx);
}

module.exports = { dispatch };
