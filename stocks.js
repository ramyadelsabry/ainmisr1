// ============================================
// routes/contact.js
// ============================================

const db = require('../database');

module.exports = async (ctx) => {
  const { method, body, json } = ctx;

  // POST /api/contact
  if (method === 'POST') {
    const { name, email, phone, subject, message } = body;
    if (!name || !email || !message) {
      json(400, { error: 'الاسم والبريد والرسالة مطلوبة' }); return true;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      json(400, { error: 'بريد إلكتروني غير صالح' }); return true;
    }
    if (message.length < 10) {
      json(400, { error: 'الرسالة قصيرة جداً' }); return true;
    }
    const msg = db.contacts.insert({
      name, email, phone: phone || null,
      subject: subject || null, message,
      status: 'new'
    });
    json(201, {
      message: 'تم استلام رسالتك بنجاح! سنرد خلال 24 ساعة',
      id: msg.id
    });
    return true;
  }

  // GET /api/contact
  if (method === 'GET') {
    const messages = db.contacts.sortBy('created_at', 'desc').slice(0, 100);
    json(200, { data: messages });
    return true;
  }

  return false;
};
