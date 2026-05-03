// ============================================
// Ainmisr - Backend Server
// بناء من Node.js built-in modules فقط (بدون مكتبات خارجية)
// ============================================

const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const db = require('./database');
const routes = require('./routes');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, '..');

// ====== ملفات Static ======
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

function serveStatic(req, res, pathname) {
  // حماية Path Traversal
  const safe = path.normalize(pathname).replace(/^(\.\.[\/\\])+/, '');
  let filePath = path.join(PUBLIC_DIR, safe === '/' ? '/index.html' : safe);
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      fs.createReadStream(path.join(PUBLIC_DIR, '404.html')).pipe(res);
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'public, max-age=3600'
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

// ====== قراءة body من الطلب ======
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 2 * 1024 * 1024) { // 2MB limit
        req.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try { resolve(JSON.parse(body)); }
      catch (e) { resolve({}); }
    });
    req.on('error', reject);
  });
}

// ====== Rate Limiting (in-memory, per-bucket) ======
const rateLimits = { general: new Map(), ai: new Map() };
function checkRateLimit(ip, bucket = 'general', limit = 100, windowMs = 15 * 60 * 1000) {
  const store = rateLimits[bucket];
  const now = Date.now();
  if (!store.has(ip)) store.set(ip, []);
  const times = store.get(ip).filter(t => now - t < windowMs);
  if (times.length >= limit) return false;
  times.push(now);
  store.set(ip, times);
  return true;
}

// تنظيف الـ rate limits كل ساعة
setInterval(() => {
  const now = Date.now();
  for (const bucket of Object.values(rateLimits)) {
    for (const [ip, times] of bucket.entries()) {
      const filtered = times.filter(t => now - t < 15 * 60 * 1000);
      if (filtered.length === 0) bucket.delete(ip);
      else bucket.set(ip, filtered);
    }
  }
}, 60 * 60 * 1000);

// ====== Response Helpers ======
function json(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY'
  });
  res.end(JSON.stringify(data));
}

// ====== Router ======
async function handleAPI(req, res, pathname, query) {
  // CORS Preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    return res.end();
  }

  // Rate Limiting
  const ip = req.socket.remoteAddress;
  const isAI = pathname.startsWith('/api/ai');
  // الطلب يُحسب في الـ bucket المخصص فقط (ai أو general)، بدون خلط
  if (isAI && !checkRateLimit(ip, 'ai', 60, 60000)) {
    return json(res, 429, { error: 'الذكاء الاصطناعي مشغول، حاول بعد دقيقة' });
  }
  if (!isAI && !checkRateLimit(ip, 'general', 200, 900000)) {
    return json(res, 429, { error: 'تجاوزت الحد المسموح، حاول بعد قليل' });
  }

  // قراءة body إذا POST/PUT
  let body = {};
  if (['POST', 'PUT', 'DELETE'].includes(req.method)) {
    try { body = await readBody(req); }
    catch (e) { return json(res, 400, { error: 'Invalid request body' }); }
  }

  // نقطة الحالة الرئيسية
  if (pathname === '/api' || pathname === '/api/') {
    return json(res, 200, {
      name: 'Ainmisr API',
      version: '1.0.0',
      status: 'running',
      timestamp: new Date().toISOString(),
      endpoints: {
        articles: '/api/articles',
        categories: '/api/categories',
        stocks: '/api/stocks',
        search: '/api/search?q=',
        ai: {
          summary: 'POST /api/ai/summary',
          translate: 'POST /api/ai/translate',
          sentiment: 'POST /api/ai/sentiment',
          factCheck: 'POST /api/ai/fact-check',
          chat: 'POST /api/ai/chat',
          personalize: 'POST /api/ai/personalize'
        },
        auth: {
          register: 'POST /api/auth/register',
          login: 'POST /api/auth/login',
          me: 'GET /api/auth/me'
        },
        newsletter: 'POST /api/newsletter/subscribe',
        contact: 'POST /api/contact',
        comments: '/api/comments/:articleId',
        trending: '/api/trending'
      }
    });
  }

  // توجيه للوحدات
  const context = { req, res, body, query, pathname, ip, json: (s, d) => json(res, s, d) };
  try {
    const handled = await routes.dispatch(context);
    if (!handled) json(res, 404, { error: 'Endpoint not found', path: pathname });
  } catch (err) {
    console.error('[API Error]', err);
    json(res, err.status || 500, { error: err.message || 'خطأ في الخادم' });
  }
}

// ====== الخادم الرئيسي ======
const server = http.createServer(async (req, res) => {
  const parsed = url.parse(req.url, true);
  const pathname = parsed.pathname;

  if (pathname === '/api' || pathname.startsWith('/api/')) {
    return handleAPI(req, res, pathname, parsed.query);
  }
  // خدمة الـ Frontend
  serveStatic(req, res, pathname);
});

server.listen(PORT, () => {
  console.log('\n╔══════════════════════════════════════════════╗');
  console.log('║                                              ║');
  console.log('║     🟡 Ainmisr - Backend Server 🟡          ║');
  console.log('║                                              ║');
  console.log(`║     → الموقع: http://localhost:${PORT}          ║`);
  console.log(`║     → API:    http://localhost:${PORT}/api      ║`);
  console.log('║                                              ║');
  console.log('║     AI-Powered News Platform                 ║');
  console.log('║     Zero Dependencies - Pure Node.js         ║');
  console.log('║                                              ║');
  console.log('╚══════════════════════════════════════════════╝\n');
  console.log('📊 قاعدة البيانات: جاهزة');
  console.log('🔒 الأمان: Rate Limiting + CORS + Security Headers');
  console.log('🚀 جاهز لاستقبال الطلبات\n');
});

module.exports = server;
