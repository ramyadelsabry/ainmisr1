// ============================================
// routes/stocks.js
// ============================================

const db = require('../database');

module.exports = async (ctx) => {
  const { method, params, json } = ctx;
  const [first, second] = params;

  // GET /api/stocks
  if (method === 'GET' && !first) {
    const stocks = db.stocks.all().sort((a, b) => (b.is_index || 0) - (a.is_index || 0) || a.id - b.id);
    json(200, { data: stocks, updated_at: new Date().toISOString() });
    return true;
  }

  // GET /api/stocks/summary/market
  if (method === 'GET' && first === 'summary' && second === 'market') {
    const all = db.stocks.all();
    const indices = all.filter(s => s.is_index === 1);
    const rest = all.filter(s => s.is_index !== 1);
    const risers = rest.filter(s => s.change_pct > 0).length;
    const fallers = rest.filter(s => s.change_pct < 0).length;
    const stable = rest.filter(s => s.change_pct === 0).length;
    const topGainers = [...rest].sort((a, b) => b.change_pct - a.change_pct).slice(0, 5);
    const topLosers = [...rest].sort((a, b) => a.change_pct - b.change_pct).slice(0, 5);
    json(200, {
      indices,
      summary: {
        total_stocks: rest.length,
        risers, fallers, stable,
        risers_pct: Math.round((risers / Math.max(1, rest.length)) * 100),
        fallers_pct: Math.round((fallers / Math.max(1, rest.length)) * 100)
      },
      top_gainers: topGainers,
      top_losers: topLosers,
      updated_at: new Date().toISOString()
    });
    return true;
  }

  // POST /api/stocks/refresh
  if (method === 'POST' && first === 'refresh') {
    db.stocks.all().forEach(s => {
      const flux = (Math.random() - 0.5) * 0.4;
      const newChange = parseFloat(((s.change_pct || 0) + flux).toFixed(2));
      const newPrice = parseFloat((s.price * (1 + flux / 100)).toFixed(2));
      db.stocks.update(s.id, { price: newPrice, change_pct: newChange });
    });
    const updated = db.stocks.all().sort((a, b) => (b.is_index || 0) - (a.is_index || 0));
    json(200, { data: updated, message: 'تم تحديث الأسعار' });
    return true;
  }

  // GET /api/stocks/:symbol
  if (method === 'GET' && first) {
    const stock = db.stocks.find(s => s.symbol === first.toUpperCase());
    if (!stock) { json(404, { error: 'السهم غير موجود' }); return true; }
    const history = [];
    for (let i = 29; i >= 0; i--) {
      const v = (Math.random() - 0.5) * 0.05;
      history.push({
        date: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
        price: parseFloat((stock.price * (1 + v)).toFixed(2))
      });
    }
    json(200, { data: stock, history });
    return true;
  }

  return false;
};
