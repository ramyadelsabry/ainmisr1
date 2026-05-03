// ============================================
// قاعدة بيانات SQLite - Ainmisr
// تستخدم node:sqlite المدمج (لا تحتاج تثبيت)
// ============================================

const { DatabaseSync } = require('node:sqlite');
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const DB_PATH = path.join(DATA_DIR, 'ainmisr.db');
const db = new DatabaseSync(DB_PATH);

// تفعيل المفاتيح الأجنبية والوضع الآمن
db.exec('PRAGMA foreign_keys = ON');
db.exec('PRAGMA journal_mode = WAL');

// ============================================
// إنشاء الجداول (SQL DDL)
// ============================================
const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL,
  email       TEXT UNIQUE NOT NULL,
  password    TEXT NOT NULL,
  avatar      TEXT,
  role        TEXT DEFAULT 'user',
  interests   TEXT,
  email_verified INTEGER DEFAULT 0,
  active      INTEGER DEFAULT 1,
  created_at  TEXT DEFAULT (datetime('now')),
  updated_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS categories (
  id          TEXT PRIMARY KEY,
  title       TEXT NOT NULL,
  subtitle    TEXT,
  icon        TEXT,
  color       TEXT,
  sort_order  INTEGER DEFAULT 0,
  active      INTEGER DEFAULT 1,
  created_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS articles (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  category_id TEXT NOT NULL,
  title       TEXT NOT NULL,
  excerpt     TEXT,
  content     TEXT,
  author      TEXT,
  tag         TEXT,
  icon        TEXT,
  bg          TEXT,
  sentiment   TEXT DEFAULT 'neutral',
  views       INTEGER DEFAULT 0,
  likes       INTEGER DEFAULT 0,
  featured    INTEGER DEFAULT 0,
  status      TEXT DEFAULT 'published',
  published_at TEXT DEFAULT (datetime('now')),
  created_at  TEXT DEFAULT (datetime('now')),
  updated_at  TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS comments (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  article_id  INTEGER NOT NULL,
  user_id     INTEGER,
  author_name TEXT NOT NULL,
  content     TEXT NOT NULL,
  likes       INTEGER DEFAULT 0,
  verified    INTEGER DEFAULT 0,
  status      TEXT DEFAULT 'approved',
  created_at  TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS newsletter (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  email       TEXT UNIQUE NOT NULL,
  active      INTEGER DEFAULT 1,
  subscribed_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS contacts (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  phone       TEXT,
  subject     TEXT,
  message     TEXT NOT NULL,
  status      TEXT DEFAULT 'new',
  created_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS bookmarks (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER NOT NULL,
  article_id  INTEGER NOT NULL,
  created_at  TEXT DEFAULT (datetime('now')),
  UNIQUE(user_id, article_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS stocks (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  symbol      TEXT UNIQUE NOT NULL,
  name        TEXT,
  price       REAL NOT NULL,
  change_pct  REAL DEFAULT 0,
  currency    TEXT DEFAULT 'ج.م',
  is_index    INTEGER DEFAULT 0,
  sort_order  INTEGER DEFAULT 0,
  updated_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ai_logs (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  feature     TEXT NOT NULL,
  input_text  TEXT,
  output_text TEXT,
  user_id     INTEGER,
  response_time_ms INTEGER,
  created_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS settings (
  key         TEXT PRIMARY KEY,
  value       TEXT,
  updated_at  TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_articles_category ON articles(category_id);
CREATE INDEX IF NOT EXISTS idx_articles_published ON articles(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_featured ON articles(featured);
CREATE INDEX IF NOT EXISTS idx_articles_status ON articles(status);
CREATE INDEX IF NOT EXISTS idx_comments_article ON comments(article_id);
CREATE INDEX IF NOT EXISTS idx_stocks_symbol ON stocks(symbol);
`;

db.exec(SCHEMA);

// ============================================
// واجهة Store موحدة لكل الجداول
// ============================================
class Table {
  constructor(name) {
    this.name = name;
  }

  all(orderBy = 'id', dir = 'ASC') {
    return db.prepare(`SELECT * FROM ${this.name} ORDER BY ${orderBy} ${dir}`).all();
  }

  findById(id) {
    return db.prepare(`SELECT * FROM ${this.name} WHERE id = ?`).get(Number(id) || id);
  }

  find(predicate) {
    return this.all().find(predicate);
  }

  filter(predicate) {
    return this.all().filter(predicate);
  }

  count(predicate) {
    if (!predicate) return db.prepare(`SELECT COUNT(*) as c FROM ${this.name}`).get().c;
    return this.all().filter(predicate).length;
  }

  insert(data) {
    const keys = Object.keys(data);
    const placeholders = keys.map(() => '?').join(', ');
    const values = keys.map(k => {
      const v = data[k];
      if (typeof v === 'object' && v !== null) return JSON.stringify(v);
      if (typeof v === 'boolean') return v ? 1 : 0;
      return v;
    });
    const sql = `INSERT INTO ${this.name} (${keys.join(', ')}) VALUES (${placeholders})`;
    const result = db.prepare(sql).run(...values);
    return this.findById(result.lastInsertRowid);
  }

  update(id, data) {
    const keys = Object.keys(data);
    const sets = keys.map(k => `${k} = ?`).join(', ');
    const values = keys.map(k => {
      const v = data[k];
      if (typeof v === 'object' && v !== null) return JSON.stringify(v);
      if (typeof v === 'boolean') return v ? 1 : 0;
      return v;
    });
    values.push(Number(id) || id);
    const sql = `UPDATE ${this.name} SET ${sets} WHERE id = ?`;
    db.prepare(sql).run(...values);
    return this.findById(id);
  }

  delete(id) {
    const result = db.prepare(`DELETE FROM ${this.name} WHERE id = ?`).run(Number(id) || id);
    return result.changes > 0;
  }

  query(sql, ...params) {
    return db.prepare(sql).all(...params);
  }

  exec(sql, ...params) {
    return db.prepare(sql).run(...params);
  }

  sortBy(col, dir = 'desc') {
    return this.all(col, dir.toUpperCase());
  }

  // مساعدات للتقسيم
  paginate(items, limit = 20, offset = 0) {
    return items.slice(offset, offset + limit);
  }

  // saveSync للتوافق العكسي
  saveSync() {}
}

// ============================================
// إنشاء واجهات الجداول
// ============================================
const tables = {
  users: new Table('users'),
  categories: new Table('categories'),
  articles: new Table('articles'),
  comments: new Table('comments'),
  newsletter: new Table('newsletter'),
  contacts: new Table('contacts'),
  bookmarks: new Table('bookmarks'),
  stocks: new Table('stocks'),
  ai_logs: new Table('ai_logs'),
  settings: new Table('settings'),
  raw: db,                // الوصول المباشر لـ SQLite
  exec: (sql) => db.exec(sql),
  prepare: (sql) => db.prepare(sql)
};

// ============================================
// زرع البيانات الأولية لو الجداول فاضية
// ============================================
if (tables.articles.count() === 0) {
  console.log('🌱 زرع البيانات الأولية...');
  require('./seed')(tables);
}

console.log('✓ قاعدة بيانات SQLite جاهزة:', DB_PATH);
console.log(`  → ${tables.articles.count()} مقال`);
console.log(`  → ${tables.categories.count()} قسم`);
console.log(`  → ${tables.stocks.count()} سهم`);
console.log(`  → ${tables.users.count()} مستخدم`);
console.log(`  → ${tables.comments.count()} تعليق`);

module.exports = tables;
