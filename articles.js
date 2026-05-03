// ============================================
// middleware/auth.js - نظام JWT مبسّط بدون مكتبات
// ============================================

const crypto = require('crypto');
const SECRET = process.env.JWT_SECRET || 'ayn-masr-super-secret-change-in-production';

// إصدار توكن بسيط (base64 JSON + HMAC signature)
function sign(payload, expiresInMs = 30 * 24 * 60 * 60 * 1000) {
  const data = {
    ...payload,
    iat: Date.now(),
    exp: Date.now() + expiresInMs
  };
  const b64 = Buffer.from(JSON.stringify(data)).toString('base64url');
  const signature = crypto.createHmac('sha256', SECRET).update(b64).digest('base64url');
  return `${b64}.${signature}`;
}

function verify(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [b64, signature] = parts;
  const expected = crypto.createHmac('sha256', SECRET).update(b64).digest('base64url');
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  try {
    const data = JSON.parse(Buffer.from(b64, 'base64url').toString('utf-8'));
    if (data.exp && data.exp < Date.now()) return null;
    return data;
  } catch (e) { return null; }
}

function getUser(req) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return null;
  return verify(auth.substring(7));
}

// Hash الكلمة السرية بـ scrypt (built-in)
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  if (!stored || !stored.includes(':')) return false;
  const [salt, hash] = stored.split(':');
  const testHash = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(testHash));
}

module.exports = { sign, verify, getUser, hashPassword, verifyPassword };
