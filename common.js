// ============================================
// Ainmisr - الوظائف المشتركة بين كل الصفحات
// ============================================

// ====== الهيدر المشترك ======
const HEADER_HTML = `
<!-- شريط الأخبار العاجلة -->
<div class="breaking-bar">
  <div class="breaking-label"><i class="fas fa-bolt"></i> عاجل</div>
  <div class="breaking-ticker">
    <div class="ticker-content">
      <span>البورصة المصرية تغلق على ارتفاع قياسي بنسبة 2.8%</span>
      <span>وزير الخارجية: مصر تقود جهود وقف إطلاق النار في المنطقة</span>
      <span>الذكاء الاصطناعي يكشف عن اكتشاف أثري جديد في الأقصر</span>
      <span>إطلاق أول قمر صناعي مصري بتقنية الذكاء الاصطناعي</span>
    </div>
  </div>
  <div class="breaking-time" id="liveTime"></div>
</div>

<!-- شريط البورصة -->
<div class="stocks-bar">
  <div class="stocks-label"><i class="fas fa-chart-line"></i> البورصة المصرية</div>
  <div class="stocks-ticker" id="stocksTicker"></div>
</div>

<!-- الهيدر الرئيسي -->
<header class="main-header">
  <div class="header-top">
    <div class="header-date"><i class="far fa-calendar-alt"></i> <span id="arabicDate"></span></div>
    <div class="header-weather"><i class="fas fa-sun"></i> <span>القاهرة 28°</span></div>
    <div class="header-social">
      <a href="#"><i class="fab fa-facebook-f"></i></a>
      <a href="#"><i class="fab fa-twitter"></i></a>
      <a href="#"><i class="fab fa-youtube"></i></a>
      <a href="#"><i class="fab fa-instagram"></i></a>
      <a href="#"><i class="fab fa-tiktok"></i></a>
    </div>
  </div>
  <div class="header-main">
    <div class="logo-section">
      <a href="index.html" class="logo">
        <div class="logo-icon">
          <svg viewBox="0 0 100 100" width="60" height="60">
            <defs>
              <linearGradient id="goldGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f4d03f"/>
                <stop offset="50%" stop-color="#d4af37"/>
                <stop offset="100%" stop-color="#a67c00"/>
              </linearGradient>
            </defs>
            <ellipse cx="50" cy="50" rx="45" ry="25" fill="none" stroke="url(#goldGrad2)" stroke-width="3"/>
            <circle cx="50" cy="50" r="18" fill="url(#goldGrad2)"/>
            <circle cx="50" cy="50" r="8" fill="#0a0a0a"/>
            <circle cx="53" cy="47" r="3" fill="#fff"/>
          </svg>
        </div>
        <div class="logo-text">
          <h1>Ainmisr</h1>
          <span>AINMISR · النبض الأول للخبر</span>
        </div>
      </a>
    </div>
    <div class="header-actions">
      <button class="action-btn ai-btn" onclick="openAIAssistant()">
        <i class="fas fa-robot"></i> <span>المساعد الذكي</span> <span class="pulse-dot"></span>
      </button>
      <a href="search.html" class="action-btn"><i class="fas fa-search"></i></a>
      <button class="action-btn" onclick="toggleDarkMode()"><i class="fas fa-moon" id="themeIcon"></i></button>
      <a href="login.html" class="action-btn subscribe-btn"><i class="far fa-user"></i> دخول</a>
    </div>
  </div>
  <nav class="main-nav">
    <ul>
      <li><a href="index.html"><i class="fas fa-home"></i> الرئيسية</a></li>
      <li><a href="category.html?cat=news"><i class="fas fa-newspaper"></i> أخبار</a></li>
      <li><a href="category.html?cat=accidents"><i class="fas fa-car-crash"></i> حوادث</a></li>
      <li><a href="category.html?cat=economy"><i class="fas fa-coins"></i> اقتصاد</a></li>
      <li><a href="category.html?cat=investigations"><i class="fas fa-user-secret"></i> تحقيقات</a></li>
      <li><a href="category.html?cat=art"><i class="fas fa-palette"></i> فن</a></li>
      <li><a href="index.html#podcast"><i class="fas fa-podcast"></i> بودكاست</a></li>
      <li><a href="index.html#video"><i class="fas fa-video"></i> فيديو</a></li>
      <li class="nav-ai"><a href="index.html#ai"><i class="fas fa-brain"></i> ذكاء اصطناعي <span class="new-badge">جديد</span></a></li>
    </ul>
  </nav>
</header>
`;

// ====== الفوتر المشترك ======
const FOOTER_HTML = `
<footer class="main-footer">
  <div class="footer-top">
    <div class="footer-col brand-col">
      <div class="logo">
        <div class="logo-icon">
          <svg viewBox="0 0 100 100" width="50" height="50">
            <ellipse cx="50" cy="50" rx="45" ry="25" fill="none" stroke="#d4af37" stroke-width="3"/>
            <circle cx="50" cy="50" r="18" fill="#d4af37"/>
            <circle cx="50" cy="50" r="8" fill="#0a0a0a"/>
          </svg>
        </div>
        <div><h3>Ainmisr</h3><small>النبض الأول للخبر</small></div>
      </div>
      <p>أول موقع إخباري عربي يعتمد كلياً على الذكاء الاصطناعي لتقديم الأخبار الدقيقة والمحايدة على مدار الساعة.</p>
      <div class="footer-social">
        <a href="#"><i class="fab fa-facebook-f"></i></a>
        <a href="#"><i class="fab fa-twitter"></i></a>
        <a href="#"><i class="fab fa-youtube"></i></a>
        <a href="#"><i class="fab fa-instagram"></i></a>
        <a href="#"><i class="fab fa-tiktok"></i></a>
        <a href="#"><i class="fab fa-whatsapp"></i></a>
      </div>
    </div>
    <div class="footer-col">
      <h4>الأقسام</h4>
      <ul>
        <li><a href="category.html?cat=news">أخبار</a></li>
        <li><a href="category.html?cat=accidents">حوادث</a></li>
        <li><a href="category.html?cat=economy">اقتصاد</a></li>
        <li><a href="category.html?cat=investigations">تحقيقات</a></li>
        <li><a href="category.html?cat=art">فن</a></li>
        <li><a href="index.html#podcast">بودكاست</a></li>
        <li><a href="index.html#video">فيديو</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>عن Ainmisr</h4>
      <ul>
        <li><a href="about.html">من نحن</a></li>
        <li><a href="about.html#team">فريق التحرير</a></li>
        <li><a href="#">سياسة الخصوصية</a></li>
        <li><a href="#">شروط الاستخدام</a></li>
        <li><a href="contact.html">اتصل بنا</a></li>
        <li><a href="#">الإعلان معنا</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>النشرة البريدية</h4>
      <p>احصل على أهم الأخبار ملخصة بالذكاء الاصطناعي في بريدك يومياً.</p>
      <form class="newsletter-form" onsubmit="subscribeNewsletter(event)">
        <input type="email" placeholder="بريدك الإلكتروني" required>
        <button type="submit"><i class="fas fa-paper-plane"></i> اشترك</button>
      </form>
      <div class="app-links">
        <a href="#"><i class="fab fa-apple"></i> App Store</a>
        <a href="#"><i class="fab fa-google-play"></i> Google Play</a>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <p>© 2026 Ainmisr - جميع الحقوق محفوظة | مدعوم بالذكاء الاصطناعي 🤖</p>
    <p>صُنع بـ <i class="fas fa-heart" style="color:#d4af37"></i> في القاهرة</p>
  </div>
</footer>

<!-- المساعد الذكي العائم -->
<div class="ai-assistant-widget" id="aiAssistant">
  <div class="ai-header">
    <div class="ai-avatar"><i class="fas fa-robot"></i><span class="status-dot"></span></div>
    <div class="ai-info"><h4>Ainmisr AI</h4><small>مساعدك الإخباري الذكي</small></div>
    <button class="ai-close" onclick="openAIAssistant()"><i class="fas fa-times"></i></button>
  </div>
  <div class="ai-chat" id="aiChat">
    <div class="ai-message bot">
      <i class="fas fa-robot"></i>
      <div class="msg-bubble">
        مرحباً بك في <strong>Ainmisr</strong>! 👋<br>
        أنا مساعدك الذكي. يمكنني تلخيص الأخبار، تحليل البورصة، ترجمة المحتوى، والقراءة الصوتية.<br>كيف يمكنني مساعدتك اليوم؟
      </div>
    </div>
  </div>
  <div class="ai-quick-actions">
    <button onclick="aiQuickAction('summary')">📰 ملخص اليوم</button>
    <button onclick="aiQuickAction('trends')">📈 البورصة</button>
    <button onclick="aiQuickAction('custom')">🎯 لك وحدك</button>
  </div>
  <div class="ai-input">
    <input type="text" id="aiInput" placeholder="اسأل عن أي خبر..." onkeypress="if(event.key==='Enter')sendAIMessage()">
    <button onclick="sendAIMessage()"><i class="fas fa-paper-plane"></i></button>
    <button onclick="voiceInput()" title="الإدخال الصوتي"><i class="fas fa-microphone"></i></button>
  </div>
</div>
<button class="ai-floating-btn" onclick="openAIAssistant()">
  <i class="fas fa-robot"></i> <span class="ai-pulse"></span>
</button>
`;

// ====== تثبيت الهيدر والفوتر ======
document.addEventListener('DOMContentLoaded', () => {
  const headerEl = document.getElementById('header-placeholder');
  const footerEl = document.getElementById('footer-placeholder');
  if (headerEl) headerEl.innerHTML = HEADER_HTML;
  if (footerEl) footerEl.innerHTML = FOOTER_HTML;
  initCommon();
});

function initCommon() {
  initLiveClock();
  initArabicDate();
  initStockTicker();
  initReadingProgress();
  applyStoredTheme();
}

// ====== الساعة الحية ======
function initLiveClock() {
  const el = document.getElementById('liveTime');
  if (!el) return;
  const update = () => {
    const now = new Date();
    el.textContent = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };
  update();
  setInterval(update, 1000);
}

// ====== التاريخ العربي ======
function initArabicDate() {
  const el = document.getElementById('arabicDate');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleDateString('ar-EG-u-ca-gregory', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}

// ====== شريط البورصة ======
function initStockTicker() {
  const ticker = document.getElementById('stocksTicker');
  if (!ticker || typeof STOCKS_DATA === 'undefined') return;
  const build = () => STOCKS_DATA.map(s => {
    const arrow = s.up ? 'fa-caret-up' : 'fa-caret-down';
    const cls = s.up ? 'up' : 'down';
    const sign = s.up ? '+' : '';
    const curr = s.currency || 'ج.م';
    const name = s.name || s.symbol;
    return `<div class="stock-item">
      <span class="symbol">${name}</span>
      <span class="price">${s.price.toLocaleString('ar-EG')} ${curr}</span>
      <span class="change ${cls}"><i class="fas ${arrow}"></i>${sign}${s.change}%</span>
    </div>`;
  }).join('');
  // لف المحتوى في حاوية داخلية للحركة السلسة بدون تشويش على التخطيط
  ticker.innerHTML = `<div class="stocks-ticker-inner">${build() + build()}</div>`;

  setInterval(() => {
    STOCKS_DATA.forEach(s => {
      const flux = (Math.random() - 0.5) * 0.4;
      s.change = parseFloat((s.change + flux).toFixed(2));
      s.up = s.change >= 0;
      s.price = parseFloat((s.price * (1 + flux/100)).toFixed(2));
    });
    ticker.innerHTML = `<div class="stocks-ticker-inner">${build() + build()}</div>`;
  }, 5000);
}

// ====== الوضع المظلم/الفاتح ======
function toggleDarkMode() {
  document.body.classList.toggle('light-mode');
  const icon = document.getElementById('themeIcon');
  const isLight = document.body.classList.contains('light-mode');
  if (icon) icon.className = isLight ? 'fas fa-sun' : 'fas fa-moon';
  try { localStorage.setItem('theme', isLight ? 'light' : 'dark'); } catch(e){}
  showToast(isLight ? '☀ تم تفعيل الوضع الفاتح' : '🌙 تم تفعيل الوضع الفاخر');
}

function applyStoredTheme() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
      document.body.classList.add('light-mode');
      const icon = document.getElementById('themeIcon');
      if (icon) icon.className = 'fas fa-sun';
    }
  } catch(e){}
}

// ====== شريط تقدم القراءة ======
function initReadingProgress() {
  if (document.querySelector('.reading-progress')) return;
  const bar = document.createElement('div');
  bar.className = 'reading-progress';
  document.body.appendChild(bar);
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    bar.style.width = pct + '%';
  });
}

// ====== المساعد الذكي ======
let aiOpen = false;
function openAIAssistant() {
  aiOpen = !aiOpen;
  const el = document.getElementById('aiAssistant');
  if (el) el.classList.toggle('active', aiOpen);
}

function sendAIMessage() {
  const input = document.getElementById('aiInput');
  const msg = input.value.trim();
  if (!msg) return;
  const chat = document.getElementById('aiChat');
  chat.insertAdjacentHTML('beforeend', `<div class="ai-message user"><div class="msg-bubble">${msg}</div></div>`);
  input.value = '';
  chat.scrollTop = chat.scrollHeight;
  setTimeout(() => {
    const resp = generateAIResponse(msg);
    chat.insertAdjacentHTML('beforeend', `<div class="ai-message bot"><i class="fas fa-robot"></i><div class="msg-bubble">${resp}</div></div>`);
    chat.scrollTop = chat.scrollHeight;
  }, 800);
}

function generateAIResponse(msg) {
  const lower = msg.toLowerCase();
  if (lower.includes('بورصة') || lower.includes('سهم') || lower.includes('استثمار')) {
    return `📊 <strong>تحليل البورصة:</strong><br>EGX30 يرتفع <span style="color:#00c896">+2.85%</span> متجاوزاً 32 ألف نقطة. السويدي إليكتريك أبرز الرابحين +4.5%.<br><small>💡 جلسة إيجابية مع سيولة أجنبية قياسية</small>`;
  }
  if (lower.includes('اقتصاد') || lower.includes('دولار') || lower.includes('ذهب')) {
    return `💰 <strong>الأسعار الآن:</strong><br>• الدولار: 49.25 ج.م<br>• اليورو: 53.80 ج.م<br>• الذهب (21): 4,850 ج.م<br>• بتكوين: $72,500`;
  }
  if (lower.includes('ملخص') || lower.includes('اليوم')) {
    return `📰 <strong>أهم أخبار اليوم:</strong><ul><li>البورصة تحطم أرقامها القياسية</li><li>افتتاح أكبر محطة طاقة شمسية في إفريقيا</li><li>مصر تتصدر مؤشر الابتكار العربي</li></ul>`;
  }
  if (lower.includes('طقس')) return `☀ طقس القاهرة: 28° مشمس<br>الإسكندرية: 25° | أسوان: 35°`;
  if (lower.includes('مرحبا') || lower.includes('اهلا') || lower.includes('السلام')) return `أهلاً بك! 🌟 يمكنك سؤالي عن: البورصة، الاقتصاد، الأخبار، الطقس.`;
  if (lower.includes('شكر')) return `العفو! 🙏 في خدمتك دائماً.`;
  return `🤔 وجدت <strong>3 مقالات</strong> متعلقة بما تبحث عنه. هل تريد:<ul><li>📄 ملخصاً سريعاً</li><li>🔍 تحليلاً مفصلاً</li><li>🔊 قراءة صوتية</li></ul>`;
}

function aiQuickAction(type) {
  const msgs = {
    summary: 'أعطني ملخص أهم أخبار اليوم',
    trends: 'ما حالة البورصة الآن؟',
    custom: 'اقترح علي أخباراً تناسب اهتماماتي'
  };
  document.getElementById('aiInput').value = msgs[type];
  sendAIMessage();
}

function voiceInput() {
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    return showToast('⚠ المتصفح لا يدعم الإدخال الصوتي');
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const rec = new SR();
  rec.lang = 'ar-EG';
  rec.start();
  showToast('🎙 جاري الاستماع...');
  rec.onresult = e => {
    document.getElementById('aiInput').value = e.results[0][0].transcript;
    sendAIMessage();
  };
  rec.onerror = () => showToast('⚠ تعذّر التعرف على الصوت');
}

// ====== القراءة الصوتية ======
function readAloudText(text) {
  if (!('speechSynthesis' in window)) return showToast('⚠ المتصفح لا يدعم القراءة الصوتية');
  speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'ar-EG';
  utter.rate = 0.95;
  speechSynthesis.speak(utter);
  showToast('🔊 جاري القراءة...');
}

// ====== Toast ======
function showToast(msg) {
  const toast = document.createElement('div');
  toast.style.cssText = `position:fixed;bottom:100px;right:30px;background:linear-gradient(135deg,#d4af37,#a67c00);color:#0a0a0a;padding:14px 25px;border-radius:10px;font-weight:600;box-shadow:0 10px 30px rgba(212,175,55,0.4);z-index:10000;font-family:inherit;animation:slideInRight 0.3s ease-out;`;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s ease-out reverse';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

const style = document.createElement('style');
style.textContent = `@keyframes slideInRight { from { transform: translateX(-100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`;
document.head.appendChild(style);

// ====== الاشتراك في النشرة ======
function subscribeNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  showToast(`✔ تم اشتراكك بنجاح: ${input.value}`);
  input.value = '';
}

// ====== Service Worker (PWA) ======
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(()=>{});
  });
}
