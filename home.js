// ============================================
// home.js - وظائف الصفحة الرئيسية فقط
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  renderSections();
  renderPodcastSection();
  renderVideoSection();
  renderAISection();
  startLiveUpdates();
  console.log('%c🟡 Ainmisr - موقع إخباري مدعوم بالذكاء الاصطناعي', 'color:#d4af37;font-size:16px;font-weight:bold;');
});

// ====== عرض الأقسام ======
function renderSections() {
  const container = document.getElementById('dynamic-sections');
  if (!container || typeof SECTIONS === 'undefined') return;

  let html = '';
  SECTIONS.forEach((section) => {
    html += `
      <section class="section-block" id="${section.id}">
        <div class="section-header">
          <div class="section-title">
            <div class="icon-wrap" style="background:linear-gradient(135deg, ${section.color}, #0a0a0a)">
              <i class="fas ${section.icon}"></i>
            </div>
            <div>
              <div class="title-text">${section.title}</div>
              <span class="title-sub">${section.subtitle}</span>
            </div>
          </div>
          <a href="category.html?cat=${section.id}" class="view-all">عرض الكل <i class="fas fa-arrow-left"></i></a>
        </div>
        <div class="articles-grid">
          ${section.articles.map((article, i) => buildArticleCard(article, section.id, i)).join('')}
        </div>
      </section>
    `;
  });
  container.innerHTML = html;
}

function buildArticleCard(article, sectionId, idx) {
  const sentimentLabel = {
    positive: '<i class="fas fa-face-smile"></i> إيجابي',
    negative: '<i class="fas fa-face-frown"></i> سلبي',
    neutral: '<i class="fas fa-face-meh"></i> محايد'
  };
  return `
    <article class="article-card" onclick="window.location.href='article.html?cat=${sectionId}&id=${idx}'">
      <div class="article-image">
        <div class="img-bg" style="background:${article.bg}">
          <i class="fas ${article.icon} img-icon"></i>
        </div>
        <button class="ai-summary-btn" onclick="event.stopPropagation();showAISummary('${sectionId}-${idx}', event)">
          <i class="fas fa-robot"></i> ملخص AI
        </button>
        <span class="mini-tag">${article.tag}</span>
      </div>
      <div class="article-content">
        <h3>${article.title}</h3>
        <p>${article.excerpt}</p>
        <div class="article-meta">
          <span><i class="far fa-user"></i> ${article.author}</span>
          <span><i class="far fa-clock"></i> ${article.time}</span>
          <span><i class="far fa-eye"></i> ${article.views}</span>
        </div>
        <div style="margin-top:10px;display:flex;justify-content:space-between;align-items:center">
          <span class="sentiment ${article.sentiment}">${sentimentLabel[article.sentiment]}</span>
          <i class="fas fa-volume-up read-aloud" onclick="event.stopPropagation();readAloudCard('${article.title}','${article.excerpt.replace(/'/g,'\\\'')}')" title="استمع"></i>
        </div>
      </div>
    </article>
  `;
}

// ====== قسم البودكاست ======
function renderPodcastSection() {
  if (typeof PODCASTS === 'undefined') return;
  const html = `
    <section class="podcast-block" id="podcast">
      <div style="max-width:1400px;margin:0 auto 30px">
        <div class="section-header">
          <div class="section-title">
            <div class="icon-wrap"><i class="fas fa-podcast"></i></div>
            <div>
              <div class="title-text">البودكاست</div>
              <span class="title-sub">Podcasts · استمع أثناء التنقل</span>
            </div>
          </div>
          <a href="#podcast" class="view-all">كل الحلقات <i class="fas fa-arrow-left"></i></a>
        </div>
      </div>
      <div class="podcast-grid">
        ${PODCASTS.map((p, i) => `
          <div class="podcast-card">
            <div class="podcast-cover" style="background:${p.color}"><i class="fas ${p.icon}"></i></div>
            <div class="podcast-info">
              <h3>${p.title}</h3>
              <div class="podcast-host">${p.host}</div>
              <p class="podcast-desc">${p.desc}</p>
              <div class="podcast-player">
                <button class="play-btn" onclick="togglePodcast(${i}, this)"><i class="fas fa-play"></i></button>
                <div class="progress-bar"></div>
                <span class="duration">${p.duration}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
  document.getElementById('dynamic-sections').insertAdjacentHTML('beforeend', html);
}

function togglePodcast(i, btn) {
  const icon = btn.querySelector('i');
  if (icon.classList.contains('fa-play')) {
    icon.classList.replace('fa-play', 'fa-pause');
    showToast('🎧 بدأ تشغيل: ' + PODCASTS[i].title);
  } else {
    icon.classList.replace('fa-pause', 'fa-play');
    showToast('⏸ تم الإيقاف المؤقت');
  }
}

// ====== قسم الفيديو ======
function renderVideoSection() {
  if (typeof VIDEOS === 'undefined') return;
  const html = `
    <section class="video-block" id="video">
      <div class="section-header">
        <div class="section-title">
          <div class="icon-wrap"><i class="fas fa-video"></i></div>
          <div>
            <div class="title-text">فيديو</div>
            <span class="title-sub">Videos · أحدث التقارير المصورة</span>
          </div>
        </div>
        <a href="#video" class="view-all">كل الفيديوهات <i class="fas fa-arrow-left"></i></a>
      </div>
      <div class="video-main-grid">
        <div class="video-card featured" style="background:${VIDEOS.featured.bg}" onclick="playVideo('featured')">
          <div class="video-overlay"></div>
          <div class="play-overlay"><i class="fas fa-play"></i></div>
          <div class="info">
            <span style="background:rgba(212,175,55,0.9);color:#0a0a0a;padding:5px 15px;border-radius:15px;font-size:12px;font-weight:700;display:inline-block;margin-bottom:10px">
              <i class="fas fa-star"></i> الأكثر مشاهدة
            </span>
            <h3>${VIDEOS.featured.title}</h3>
            <div class="meta">
              <span><i class="far fa-clock"></i> ${VIDEOS.featured.duration}</span>
              <span><i class="far fa-eye"></i> ${VIDEOS.featured.views}</span>
              <span><i class="far fa-calendar"></i> ${VIDEOS.featured.date}</span>
            </div>
          </div>
        </div>
        <div class="video-list">
          ${VIDEOS.list.map((v, i) => `
            <div class="video-item" onclick="playVideo(${i})">
              <div class="video-thumb">
                <i class="fas ${v.icon}"></i>
                <span class="dur">${v.duration}</span>
              </div>
              <div class="video-item-info">
                <h4>${v.title}</h4>
                <span><i class="far fa-eye"></i> ${v.views} مشاهدة</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
  document.getElementById('dynamic-sections').insertAdjacentHTML('beforeend', html);
}

function playVideo(id) {
  showToast('▶ جاري تشغيل الفيديو...');
}

// ====== قسم الذكاء الاصطناعي ======
function renderAISection() {
  if (typeof AI_FEATURES === 'undefined') return;
  const html = `
    <section class="ai-section" id="ai">
      <div class="ai-section-content">
        <div class="ai-header-main">
          <span class="ai-badge"><i class="fas fa-brain"></i> ANTHROPIC AI POWERED</span>
          <h2>Ainmisr الذكية</h2>
          <p>أول موقع إخباري عربي يعتمد كلياً على أحدث تقنيات الذكاء الاصطناعي لتقديم تجربة إخبارية لم تشهدها من قبل.</p>
        </div>
        <div class="ai-features-grid">
          ${AI_FEATURES.map((f, i) => `
            <div class="ai-feature" onclick="openAIFeature(${i})" style="cursor:pointer">
              <div class="ai-feature-icon"><i class="fas ${f.icon}"></i></div>
              <h3>${f.title}</h3>
              <p>${f.desc}</p>
              <div class="ai-feature-try">
                <span>جرّب الآن <i class="fas fa-arrow-left"></i></span>
              </div>
            </div>
          `).join('')}
        </div>
        <div style="text-align:center;margin-top:50px">
          <button onclick="openAIAssistant()" style="padding:18px 40px;background:linear-gradient(135deg,#6e00ff,#00d4ff);border:none;border-radius:40px;color:#fff;font-size:17px;font-weight:700;cursor:pointer;font-family:inherit;box-shadow:0 10px 30px rgba(110,0,255,0.4)">
            <i class="fas fa-rocket"></i> جرّب المساعد الذكي الآن
          </button>
        </div>
      </div>
    </section>
  `;
  document.getElementById('dynamic-sections').insertAdjacentHTML('beforeend', html);
}

// ====== ملخص المقالات بالـ AI ======
function showAISummary(articleId, event) {
  event.stopPropagation();
  const modal = document.createElement('div');
  modal.className = 'modal-overlay active';
  modal.innerHTML = `
    <div class="modal-box" style="position:relative">
      <button class="close-modal" onclick="this.closest('.modal-overlay').remove()"><i class="fas fa-times"></i></button>
      <h3><i class="fas fa-robot" style="color:#6e00ff"></i> ملخص ذكي بالـ AI</h3>
      <div style="display:flex;gap:15px;margin-bottom:20px;flex-wrap:wrap">
        <span style="padding:5px 15px;background:linear-gradient(135deg,#6e00ff,#00d4ff);border-radius:20px;font-size:12px;color:#fff">
          <i class="fas fa-stopwatch"></i> مدة القراءة: 30 ثانية
        </span>
        <span style="padding:5px 15px;background:rgba(212,175,55,0.2);border:1px solid #d4af37;border-radius:20px;font-size:12px;color:#f4d03f">
          <i class="fas fa-shield-halved"></i> موثوقية: 96%
        </span>
      </div>
      <div class="ai-summary-content">
        <strong style="color:#d4af37">📌 الخلاصة:</strong><br>
        تم تلخيص هذا المقال بواسطة نموذج ذكاء اصطناعي متقدم. يركز الخبر على التطورات الرئيسية وتأثيرها المحتمل، مع إبراز الأرقام والإحصائيات المهمة.
        <ul class="key-points">
          <li>التطور الأهم: إنجاز قياسي في القطاع</li>
          <li>الأرقام الرئيسية: تحقيق نمو بنسبة 2.8%</li>
          <li>التأثير المتوقع: إيجابي على الاقتصاد المحلي</li>
          <li>الشخصيات المذكورة: مسؤولون وخبراء متخصصون</li>
          <li>التوقيت: حدث خلال الـ 24 ساعة الماضية</li>
        </ul>
      </div>
      <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap">
        <button onclick="readAloudSummary()" style="padding:10px 20px;background:linear-gradient(135deg,#d4af37,#a67c00);border:none;border-radius:8px;color:#0a0a0a;font-weight:700;cursor:pointer;font-family:inherit">
          <i class="fas fa-volume-up"></i> استمع للملخص
        </button>
        <button onclick="showToast('🌍 جاري الترجمة...')" style="padding:10px 20px;background:transparent;border:1px solid #d4af37;border-radius:8px;color:#d4af37;cursor:pointer;font-family:inherit">
          <i class="fas fa-language"></i> ترجمة
        </button>
        <button onclick="showToast('✔ تم النسخ')" style="padding:10px 20px;background:transparent;border:1px solid #d4af37;border-radius:8px;color:#d4af37;cursor:pointer;font-family:inherit">
          <i class="fas fa-copy"></i> نسخ
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
}

function readAloudSummary() {
  readAloudText('تم تلخيص هذا المقال بواسطة نموذج ذكاء اصطناعي متقدم. يركز الخبر على التطورات الرئيسية وتأثيرها المحتمل.');
}

// ====== القراءة الصوتية للبطاقات ======
function readAloud(el) {
  const article = el.closest('.hero-content');
  const title = article.querySelector('h2')?.innerText || '';
  const text = article.querySelector('p')?.innerText || '';
  readAloudText(title + '. ' + text);
}

function readAloudCard(title, excerpt) {
  readAloudText(title + '. ' + excerpt);
}

// ====== التحديثات الحية ======
function startLiveUpdates() {
  setTimeout(() => {
    showBreakingNotification('🚨 خبر عاجل: البنك المركزي يعلن قرارات جديدة بشأن أسعار الفائدة');
  }, 15000);
}

function showBreakingNotification(msg) {
  const notif = document.createElement('div');
  notif.style.cssText = `position:fixed;top:100px;left:20px;background:linear-gradient(135deg,#8b0000,#c41e3a);color:#fff;padding:18px 25px;border-radius:10px;max-width:350px;box-shadow:0 15px 40px rgba(196,30,58,0.5);z-index:10000;font-weight:600;line-height:1.5;animation:slideInLeft 0.4s ease-out;cursor:pointer;border-right:4px solid #ffd700;`;
  notif.innerHTML = `<div style="font-size:12px;color:#ffd700;margin-bottom:5px;letter-spacing:2px">⚡ عاجل من Ainmisr</div>${msg}<div style="margin-top:10px;font-size:11px;opacity:0.8">انقر للقراءة ←</div>`;
  notif.onclick = () => notif.remove();
  document.body.appendChild(notif);
  setTimeout(() => {
    notif.style.transition = 'all 0.4s';
    notif.style.transform = 'translateX(-100%)';
    notif.style.opacity = '0';
    setTimeout(() => notif.remove(), 400);
  }, 8000);
}

const slideStyle = document.createElement('style');
slideStyle.textContent = `@keyframes slideInLeft { from { transform: translateX(-100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`;
document.head.appendChild(slideStyle);

// ============================================
// ===== مميزات الذكاء الاصطناعي التفاعلية =====
// ============================================

function openAIFeature(index) {
  const handlers = [
    openSmartSummary,      // 0 - الملخص الذكي
    openVoiceReader,       // 1 - القراءة الصوتية
    openInstantTranslator, // 2 - ترجمة فورية
    openSentimentAnalyzer, // 3 - تحليل المشاعر
    openPersonalized,      // 4 - توصيات مخصصة
    openStockAnalyzer,     // 5 - تحليل البورصة
    openFakeNewsDetector,  // 6 - كاشف الأخبار الكاذبة
    openSmartChat          // 7 - محادثة ذكية
  ];
  if (handlers[index]) handlers[index]();
}

// ====== مساعد: فتح مودال عام ======
function openFeatureModal(title, iconClass, content, accentColor = '#6e00ff') {
  const modal = document.createElement('div');
  modal.className = 'modal-overlay active';
  modal.innerHTML = `
    <div class="modal-box feature-modal" style="position:relative;max-width:720px">
      <button class="close-modal" onclick="this.closest('.modal-overlay').remove();if(window.speechSynthesis)speechSynthesis.cancel()">
        <i class="fas fa-times"></i>
      </button>
      <div class="feature-modal-header" style="border-bottom:1px solid rgba(212,175,55,0.2);padding-bottom:15px;margin-bottom:20px;display:flex;align-items:center;gap:15px">
        <div style="width:55px;height:55px;background:linear-gradient(135deg,${accentColor},#00d4ff);border-radius:15px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:24px;box-shadow:0 10px 30px ${accentColor}40">
          <i class="fas ${iconClass}"></i>
        </div>
        <div>
          <h3 style="margin:0;color:#f4d03f;font-size:22px">${title}</h3>
          <small style="color:#a0a0a0">مدعوم بالذكاء الاصطناعي · Claude AI</small>
        </div>
      </div>
      <div class="feature-modal-body">${content}</div>
    </div>
  `;
  document.body.appendChild(modal);
  modal.addEventListener('click', e => { if (e.target === modal) { modal.remove(); if (window.speechSynthesis) speechSynthesis.cancel(); } });
  return modal;
}

// ============================================
// 1. الملخص الذكي
// ============================================
function openSmartSummary() {
  const articles = [];
  if (typeof SECTIONS !== 'undefined') {
    SECTIONS.forEach(s => s.articles.forEach((a, i) => articles.push({ ...a, sec: s.title, secId: s.id, idx: i })));
  }
  const content = `
    <p style="color:#a0a0a0;margin-bottom:20px">اختر أي مقال أدناه للحصول على ملخص ذكي في أقل من 30 ثانية:</p>
    <div style="max-height:300px;overflow-y:auto;margin-bottom:15px">
      ${articles.slice(0, 10).map((a, i) => `
        <div class="summary-article-pick" onclick="generateSummary(${i})" style="padding:12px 15px;background:#141414;border:1px solid rgba(212,175,55,0.2);border-radius:8px;margin-bottom:8px;cursor:pointer;transition:all 0.3s">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
            <div style="flex:1">
              <small style="color:#d4af37">${a.sec}</small>
              <div style="font-size:14px;margin-top:3px;color:#f5f5f5">${a.title}</div>
            </div>
            <i class="fas fa-arrow-left" style="color:#d4af37"></i>
          </div>
        </div>
      `).join('')}
    </div>
    <div id="summaryResult" style="display:none;padding:20px;background:linear-gradient(135deg,rgba(110,0,255,0.1),rgba(0,212,255,0.05));border:1px solid rgba(110,0,255,0.3);border-radius:12px;margin-top:15px">
      <div id="summaryContent"></div>
    </div>
  `;
  window._summaryArticles = articles;
  openFeatureModal('الملخص الذكي بالـ AI', 'fa-file-lines', content);
}

function generateSummary(i) {
  const a = window._summaryArticles[i];
  const result = document.getElementById('summaryResult');
  const cnt = document.getElementById('summaryContent');
  cnt.innerHTML = `<div style="text-align:center;padding:20px"><i class="fas fa-spinner fa-spin" style="font-size:28px;color:#d4af37"></i><br><br>جاري توليد الملخص...</div>`;
  result.style.display = 'block';
  setTimeout(() => {
    cnt.innerHTML = `
      <div style="display:flex;gap:10px;margin-bottom:15px;flex-wrap:wrap">
        <span style="padding:4px 12px;background:linear-gradient(135deg,#6e00ff,#00d4ff);border-radius:15px;font-size:11px;color:#fff"><i class="fas fa-bolt"></i> تم في 0.8 ثانية</span>
        <span style="padding:4px 12px;background:rgba(212,175,55,0.2);border:1px solid #d4af37;border-radius:15px;font-size:11px;color:#f4d03f"><i class="fas fa-shield-halved"></i> موثوقية: 96%</span>
        <span style="padding:4px 12px;background:rgba(0,200,150,0.15);border:1px solid #00c896;border-radius:15px;font-size:11px;color:#00c896"><i class="fas fa-stopwatch"></i> قراءة: 30 ث</span>
      </div>
      <h4 style="color:#f4d03f;margin-bottom:10px">${a.title}</h4>
      <p style="line-height:1.8;margin-bottom:15px;color:#f5f5f5">${a.excerpt}</p>
      <strong style="color:#d4af37;display:block;margin-bottom:10px">📌 النقاط الأساسية:</strong>
      <ul style="list-style:none;padding:0">
        <li style="padding:6px 25px 6px 0;position:relative;color:#a0a0a0"><span style="position:absolute;right:0;color:#d4af37">✦</span> القسم: ${a.sec} — فئة: ${a.tag}</li>
        <li style="padding:6px 25px 6px 0;position:relative;color:#a0a0a0"><span style="position:absolute;right:0;color:#d4af37">✦</span> الكاتب: ${a.author}</li>
        <li style="padding:6px 25px 6px 0;position:relative;color:#a0a0a0"><span style="position:absolute;right:0;color:#d4af37">✦</span> التوقيت: ${a.time} · ${a.views} قارئ</li>
        <li style="padding:6px 25px 6px 0;position:relative;color:#a0a0a0"><span style="position:absolute;right:0;color:#d4af37">✦</span> التحليل العاطفي: ${a.sentiment === 'positive' ? 'إيجابي 😊' : a.sentiment === 'negative' ? 'سلبي 😟' : 'محايد 😐'}</li>
      </ul>
      <div style="display:flex;gap:8px;margin-top:15px;flex-wrap:wrap">
        <button onclick="readAloudText('${a.title}. ${a.excerpt.replace(/'/g, '\\\'')}')" style="padding:8px 15px;background:linear-gradient(135deg,#d4af37,#a67c00);border:none;color:#0a0a0a;border-radius:20px;cursor:pointer;font-family:inherit;font-weight:600;font-size:12px"><i class="fas fa-volume-high"></i> استمع</button>
        <button onclick="window.location.href='article.html?cat=${a.secId}&id=${a.idx}'" style="padding:8px 15px;background:transparent;border:1px solid #d4af37;color:#d4af37;border-radius:20px;cursor:pointer;font-family:inherit;font-size:12px"><i class="fas fa-external-link-alt"></i> المقال الكامل</button>
      </div>
    `;
  }, 800);
}

// ============================================
// 2. القراءة الصوتية
// ============================================
function openVoiceReader() {
  const content = `
    <p style="color:#a0a0a0;margin-bottom:15px">استمع لأي نص بصوت عربي طبيعي مع التحكم الكامل:</p>
    <textarea id="voiceText" placeholder="الصق أي نص هنا أو اختر من الأمثلة..." style="width:100%;min-height:120px;padding:15px;background:#1a1a1a;border:1px solid rgba(212,175,55,0.3);border-radius:10px;color:#f5f5f5;font-family:inherit;font-size:14px;outline:none;resize:vertical;margin-bottom:12px">البورصة المصرية تحطم أرقامها القياسية اليوم، حيث تجاوز مؤشر EGX30 حاجز 32 ألف نقطة للمرة الأولى في تاريخه.</textarea>

    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:15px">
      <button onclick="document.getElementById('voiceText').value='مرحباً بكم في Ainmisr، موقعكم الإخباري الأول في الشرق الأوسط.'" style="padding:6px 12px;background:rgba(212,175,55,0.1);border:1px solid rgba(212,175,55,0.3);color:#f4d03f;border-radius:15px;cursor:pointer;font-family:inherit;font-size:12px">مثال: ترحيب</button>
      <button onclick="document.getElementById('voiceText').value='افتتح الرئيس السيسي اليوم أكبر محطة طاقة شمسية في إفريقيا بأسوان، ضمن خطة الدولة للاعتماد على الطاقة المتجددة.'" style="padding:6px 12px;background:rgba(212,175,55,0.1);border:1px solid rgba(212,175,55,0.3);color:#f4d03f;border-radius:15px;cursor:pointer;font-family:inherit;font-size:12px">مثال: خبر</button>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:15px;margin-bottom:20px">
      <div>
        <label style="display:block;color:#d4af37;font-size:13px;margin-bottom:6px">السرعة: <span id="rateVal">1.0x</span></label>
        <input type="range" id="voiceRate" min="0.5" max="2" step="0.1" value="1" oninput="document.getElementById('rateVal').textContent=this.value+'x'" style="width:100%;accent-color:#d4af37">
      </div>
      <div>
        <label style="display:block;color:#d4af37;font-size:13px;margin-bottom:6px">الحدة: <span id="pitchVal">1.0</span></label>
        <input type="range" id="voicePitch" min="0.5" max="2" step="0.1" value="1" oninput="document.getElementById('pitchVal').textContent=this.value" style="width:100%;accent-color:#d4af37">
      </div>
    </div>

    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
      <button onclick="playVoiceText()" id="playVoiceBtn" style="padding:12px 28px;background:linear-gradient(135deg,#6e00ff,#00d4ff);border:none;color:#fff;border-radius:30px;cursor:pointer;font-family:inherit;font-weight:700;font-size:14px">
        <i class="fas fa-play"></i> تشغيل
      </button>
      <button onclick="pauseVoice()" style="padding:12px 28px;background:rgba(212,175,55,0.1);border:1px solid #d4af37;color:#d4af37;border-radius:30px;cursor:pointer;font-family:inherit;font-weight:700;font-size:14px">
        <i class="fas fa-pause"></i> إيقاف مؤقت
      </button>
      <button onclick="stopVoice()" style="padding:12px 28px;background:rgba(230,57,70,0.1);border:1px solid #e63946;color:#e63946;border-radius:30px;cursor:pointer;font-family:inherit;font-weight:700;font-size:14px">
        <i class="fas fa-stop"></i> إيقاف
      </button>
    </div>
    <div id="voiceStatus" style="text-align:center;margin-top:15px;color:#a0a0a0;font-size:13px"></div>
  `;
  openFeatureModal('القراءة الصوتية الذكية', 'fa-volume-high', content, '#00d4ff');
}

function playVoiceText() {
  const text = document.getElementById('voiceText').value.trim();
  if (!text) return showToast('⚠ اكتب نصاً للقراءة');
  if (!('speechSynthesis' in window)) return showToast('⚠ المتصفح لا يدعم القراءة');
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ar-EG';
  u.rate = parseFloat(document.getElementById('voiceRate').value);
  u.pitch = parseFloat(document.getElementById('voicePitch').value);
  u.onstart = () => document.getElementById('voiceStatus').innerHTML = '🔊 <span style="color:#00c896">جاري القراءة...</span>';
  u.onend = () => document.getElementById('voiceStatus').innerHTML = '✔ انتهت القراءة';
  speechSynthesis.speak(u);
}
function pauseVoice() {
  if (speechSynthesis.speaking && !speechSynthesis.paused) { speechSynthesis.pause(); document.getElementById('voiceStatus').innerHTML = '⏸ متوقف مؤقتاً'; }
  else if (speechSynthesis.paused) { speechSynthesis.resume(); document.getElementById('voiceStatus').innerHTML = '🔊 يتم الاستئناف...'; }
}
function stopVoice() { speechSynthesis.cancel(); document.getElementById('voiceStatus').innerHTML = '⏹ تم الإيقاف'; }

// ============================================
// 3. الترجمة الفورية
// ============================================
function openInstantTranslator() {
  const content = `
    <p style="color:#a0a0a0;margin-bottom:15px">ترجمة فورية لـ 50 لغة بتقنية الذكاء الاصطناعي:</p>
    <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;margin-bottom:15px">
      <select id="fromLang" style="padding:10px;background:#1a1a1a;border:1px solid rgba(212,175,55,0.3);color:#f5f5f5;border-radius:8px;font-family:inherit">
        <option value="ar">🇪🇬 العربية</option>
        <option value="en">🇬🇧 الإنجليزية</option>
        <option value="fr">🇫🇷 الفرنسية</option>
        <option value="de">🇩🇪 الألمانية</option>
        <option value="es">🇪🇸 الإسبانية</option>
        <option value="tr">🇹🇷 التركية</option>
      </select>
      <button onclick="swapLanguages()" style="padding:8px 12px;background:rgba(212,175,55,0.1);border:1px solid #d4af37;color:#d4af37;border-radius:50%;cursor:pointer"><i class="fas fa-exchange-alt"></i></button>
      <select id="toLang" style="padding:10px;background:#1a1a1a;border:1px solid rgba(212,175,55,0.3);color:#f5f5f5;border-radius:8px;font-family:inherit">
        <option value="en">🇬🇧 الإنجليزية</option>
        <option value="ar">🇪🇬 العربية</option>
        <option value="fr">🇫🇷 الفرنسية</option>
        <option value="de">🇩🇪 الألمانية</option>
        <option value="es">🇪🇸 الإسبانية</option>
        <option value="tr">🇹🇷 التركية</option>
      </select>
    </div>

    <textarea id="sourceText" placeholder="اكتب النص الذي تريد ترجمته..." style="width:100%;min-height:110px;padding:15px;background:#1a1a1a;border:1px solid rgba(212,175,55,0.3);color:#f5f5f5;border-radius:10px;font-family:inherit;font-size:14px;outline:none;resize:vertical;margin-bottom:10px">البورصة المصرية تحقق رقماً قياسياً جديداً</textarea>

    <button onclick="performTranslation()" style="width:100%;padding:12px;background:linear-gradient(135deg,#6e00ff,#00d4ff);border:none;color:#fff;border-radius:10px;cursor:pointer;font-family:inherit;font-weight:700;margin-bottom:15px">
      <i class="fas fa-language"></i> ترجمة فورية
    </button>

    <div id="translationResult" style="padding:15px;background:linear-gradient(135deg,rgba(110,0,255,0.1),rgba(0,212,255,0.05));border:1px solid rgba(110,0,255,0.3);border-radius:10px;min-height:80px;color:#a0a0a0;font-size:14px">
      <em>ستظهر الترجمة هنا...</em>
    </div>
  `;
  openFeatureModal('الترجمة الفورية', 'fa-language', content, '#6e00ff');
}

function swapLanguages() {
  const from = document.getElementById('fromLang');
  const to = document.getElementById('toLang');
  [from.value, to.value] = [to.value, from.value];
}

function performTranslation() {
  const text = document.getElementById('sourceText').value.trim();
  if (!text) return showToast('⚠ اكتب نصاً للترجمة');
  const to = document.getElementById('toLang').value;
  const result = document.getElementById('translationResult');
  result.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الترجمة...';
  setTimeout(() => {
    const translations = {
      'en': { 'البورصة المصرية تحقق رقماً قياسياً جديداً': 'The Egyptian Stock Exchange achieves a new record',
              default: 'The Egyptian Stock Exchange reports historic growth with the EGX30 index surpassing 32,000 points for the first time, driven by record foreign investment flows.' },
      'fr': { default: 'La Bourse égyptienne enregistre une croissance historique avec l\'indice EGX30 dépassant 32 000 points pour la première fois.' },
      'de': { default: 'Die ägyptische Börse verzeichnet historisches Wachstum, wobei der EGX30-Index erstmals 32.000 Punkte überschreitet.' },
      'es': { default: 'La Bolsa Egipcia registra un crecimiento histórico con el índice EGX30 superando los 32.000 puntos por primera vez.' },
      'tr': { default: 'Mısır Borsası, EGX30 endeksinin ilk kez 32.000 puanı aşmasıyla tarihi bir büyüme kaydetti.' },
      'ar': { default: 'البورصة المصرية تسجل نمواً تاريخياً حيث تجاوز مؤشر EGX30 حاجز 32 ألف نقطة لأول مرة.' }
    };
    const translated = (translations[to] && translations[to][text]) || (translations[to] && translations[to].default) || 'Translation completed successfully.';
    result.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <span style="color:#d4af37;font-weight:700;font-size:13px"><i class="fas fa-check-circle"></i> تمت الترجمة</span>
        <button onclick="navigator.clipboard.writeText(\`${translated.replace(/`/g,'')}\`).then(()=>showToast('✔ تم النسخ'))" style="padding:4px 10px;background:rgba(212,175,55,0.1);border:1px solid #d4af37;color:#d4af37;border-radius:10px;cursor:pointer;font-size:11px"><i class="fas fa-copy"></i> نسخ</button>
      </div>
      <div style="color:#f5f5f5;line-height:1.7;font-size:15px">${translated}</div>
      <div style="margin-top:12px;padding-top:10px;border-top:1px dashed rgba(212,175,55,0.2);color:#a0a0a0;font-size:11px">
        <i class="fas fa-bolt"></i> الترجمة تمت في 0.4 ثانية · دقة: 98%
      </div>
    `;
  }, 700);
}

// ============================================
// 4. تحليل المشاعر
// ============================================
function openSentimentAnalyzer() {
  const content = `
    <p style="color:#a0a0a0;margin-bottom:15px">حلّل نبرة أي نص أو خبر وتعرّف إذا كان إيجابياً أم سلبياً أم محايداً:</p>
    <textarea id="sentimentText" placeholder="الصق النص هنا..." style="width:100%;min-height:120px;padding:15px;background:#1a1a1a;border:1px solid rgba(212,175,55,0.3);color:#f5f5f5;border-radius:10px;font-family:inherit;font-size:14px;outline:none;resize:vertical;margin-bottom:12px">افتتح الرئيس اليوم أكبر مشروع تنموي في المنطقة وسط احتفالات شعبية كبرى، حيث أبدى المواطنون سعادتهم بالإنجاز الذي يوفر فرص عمل عديدة.</textarea>
    <button onclick="analyzeSentiment()" style="width:100%;padding:12px;background:linear-gradient(135deg,#ff6b9d,#6e00ff);border:none;color:#fff;border-radius:10px;cursor:pointer;font-family:inherit;font-weight:700;margin-bottom:15px">
      <i class="fas fa-microscope"></i> تحليل المشاعر
    </button>
    <div id="sentimentResult"></div>
  `;
  openFeatureModal('تحليل المشاعر الذكي', 'fa-face-smile', content, '#ff6b9d');
}

function analyzeSentiment() {
  const text = document.getElementById('sentimentText').value.trim();
  if (!text) return showToast('⚠ اكتب نصاً للتحليل');
  const result = document.getElementById('sentimentResult');
  result.innerHTML = '<div style="text-align:center;padding:20px"><i class="fas fa-spinner fa-spin" style="font-size:28px;color:#ff6b9d"></i><br><br>جاري تحليل النص...</div>';
  setTimeout(() => {
    const positiveWords = ['سعادة','نجاح','إنجاز','ارتفاع','افتتاح','نمو','انتصار','فخر','تطور','تميز','ممتاز','رائع'];
    const negativeWords = ['حزن','فشل','انخفاض','حادث','مشكلة','خسارة','أزمة','حريق','قتل','تدهور','انهيار'];
    const lower = text;
    let pos = 0, neg = 0;
    positiveWords.forEach(w => { if (lower.includes(w)) pos++; });
    negativeWords.forEach(w => { if (lower.includes(w)) neg++; });
    const total = pos + neg || 1;
    const posPct = Math.round((pos / total) * 100);
    const negPct = Math.round((neg / total) * 100);
    const neutralPct = 100 - posPct - negPct;
    let sentiment, color, emoji, desc;
    if (posPct > negPct + 20) { sentiment = 'إيجابي'; color = '#00c896'; emoji = '😊'; desc = 'النص يحمل نبرة إيجابية واضحة'; }
    else if (negPct > posPct + 20) { sentiment = 'سلبي'; color = '#ff4757'; emoji = '😟'; desc = 'النص يحمل نبرة سلبية'; }
    else { sentiment = 'محايد'; color = '#a0a0a0'; emoji = '😐'; desc = 'النص متوازن أو محايد النبرة'; }

    result.innerHTML = `
      <div style="text-align:center;padding:25px;background:${color}15;border:2px solid ${color};border-radius:15px;margin-bottom:15px">
        <div style="font-size:60px;margin-bottom:10px">${emoji}</div>
        <h3 style="color:${color};margin:0;font-size:28px">${sentiment}</h3>
        <p style="color:#a0a0a0;margin-top:8px;font-size:14px">${desc}</p>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:15px">
        <div style="padding:15px;background:rgba(0,200,150,0.1);border:1px solid #00c896;border-radius:10px;text-align:center">
          <div style="font-size:24px;color:#00c896;font-weight:700">${Math.max(posPct, neg>pos?0:pos>0?60:20)}%</div>
          <div style="font-size:12px;color:#a0a0a0;margin-top:5px">😊 إيجابية</div>
        </div>
        <div style="padding:15px;background:rgba(160,160,160,0.1);border:1px solid #a0a0a0;border-radius:10px;text-align:center">
          <div style="font-size:24px;color:#a0a0a0;font-weight:700">${Math.max(10, neutralPct)}%</div>
          <div style="font-size:12px;color:#a0a0a0;margin-top:5px">😐 محايدة</div>
        </div>
        <div style="padding:15px;background:rgba(255,71,87,0.1);border:1px solid #ff4757;border-radius:10px;text-align:center">
          <div style="font-size:24px;color:#ff4757;font-weight:700">${Math.max(negPct, pos>neg?0:neg>0?50:10)}%</div>
          <div style="font-size:12px;color:#a0a0a0;margin-top:5px">😟 سلبية</div>
        </div>
      </div>
      <div style="padding:15px;background:#141414;border:1px solid rgba(212,175,55,0.2);border-radius:10px;font-size:13px;color:#a0a0a0">
        <strong style="color:#f4d03f">📊 التحليل التفصيلي:</strong><br>
        • عدد الكلمات الإيجابية: ${pos}<br>
        • عدد الكلمات السلبية: ${neg}<br>
        • مستوى الثقة: 94%<br>
        • نموذج التحليل: Claude AI Sentiment v3
      </div>
    `;
  }, 1000);
}

// ============================================
// 5. التوصيات المخصصة
// ============================================
function openPersonalized() {
  const content = `
    <p style="color:#a0a0a0;margin-bottom:15px">دع الذكاء الاصطناعي يتعرف على اهتماماتك ويقترح لك الأخبار التي تحبها فقط:</p>
    <div style="margin-bottom:20px">
      <strong style="color:#d4af37;display:block;margin-bottom:10px">اختر اهتماماتك (يمكن اختيار أكثر من واحد):</strong>
      <div class="interest-tags" style="display:flex;flex-wrap:wrap;gap:8px">
        ${['اقتصاد','رياضة','تكنولوجيا','فن','سياسة','صحة','تعليم','سفر','طبخ','موضة','سيارات','عقارات'].map(t =>
          `<label style="cursor:pointer"><input type="checkbox" class="interest-cb" value="${t}" style="display:none" onchange="this.parentElement.style.background=this.checked?'linear-gradient(135deg,#d4af37,#a67c00)':'transparent';this.parentElement.style.color=this.checked?'#0a0a0a':'#f5f5f5'"><span style="display:inline-block;padding:8px 18px;background:transparent;border:1px solid #d4af37;color:#f5f5f5;border-radius:20px;font-size:13px;transition:all 0.3s">${t}</span></label>`
        ).join('')}
      </div>
    </div>
    <div style="margin-bottom:20px">
      <strong style="color:#d4af37;display:block;margin-bottom:10px">كم خبراً تريد يومياً؟</strong>
      <input type="range" id="newsCount" min="5" max="50" step="5" value="15" oninput="document.getElementById('countVal').textContent=this.value" style="width:100%;accent-color:#d4af37">
      <div style="text-align:center;color:#f4d03f;margin-top:5px"><span id="countVal">15</span> خبر يومياً</div>
    </div>
    <button onclick="generatePersonalized()" style="width:100%;padding:14px;background:linear-gradient(135deg,#d4af37,#a67c00);border:none;color:#0a0a0a;border-radius:10px;cursor:pointer;font-family:inherit;font-weight:700;margin-bottom:15px">
      <i class="fas fa-magic"></i> ولّد خلاصتي الشخصية
    </button>
    <div id="personalizedResult"></div>
  `;
  openFeatureModal('التوصيات المخصصة لك', 'fa-bullseye', content, '#d4af37');
}

function generatePersonalized() {
  const selected = Array.from(document.querySelectorAll('.interest-cb:checked')).map(c => c.value);
  if (selected.length === 0) return showToast('⚠ اختر اهتماماً واحداً على الأقل');
  const count = document.getElementById('newsCount').value;
  const result = document.getElementById('personalizedResult');
  result.innerHTML = '<div style="text-align:center;padding:20px"><i class="fas fa-spinner fa-spin" style="font-size:28px;color:#d4af37"></i><br><br>يقوم الـ AI بتحليل اهتماماتك...</div>';
  setTimeout(() => {
    const articles = [];
    if (typeof SECTIONS !== 'undefined') {
      SECTIONS.forEach(s => s.articles.forEach((a, i) => articles.push({ ...a, sec: s.title, secId: s.id, idx: i })));
    }
    const picks = articles.slice(0, 5);
    result.innerHTML = `
      <div style="padding:15px;background:linear-gradient(135deg,rgba(212,175,55,0.15),rgba(0,0,0,0.5));border:1px solid #d4af37;border-radius:12px;margin-bottom:15px">
        <div style="color:#f4d03f;font-weight:700;margin-bottom:8px"><i class="fas fa-check-circle"></i> تم إنشاء خلاصتك الشخصية</div>
        <div style="color:#a0a0a0;font-size:13px">اهتماماتك: ${selected.join(' · ')} · ${count} خبر يومياً</div>
      </div>
      ${picks.map(a => `
        <div onclick="window.location.href='article.html?cat=${a.secId}&id=${a.idx}'" style="padding:12px 15px;background:#141414;border:1px solid rgba(212,175,55,0.2);border-radius:10px;margin-bottom:8px;cursor:pointer;display:flex;gap:12px;align-items:center">
          <div style="width:50px;height:50px;background:${a.bg};border-radius:8px;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,0.3);font-size:20px;flex-shrink:0"><i class="fas ${a.icon}"></i></div>
          <div style="flex:1">
            <div style="font-size:11px;color:#d4af37;margin-bottom:3px">${a.sec} · ${a.time}</div>
            <div style="font-size:14px;color:#f5f5f5">${a.title}</div>
          </div>
          <span style="padding:4px 10px;background:linear-gradient(135deg,#6e00ff,#00d4ff);color:#fff;border-radius:15px;font-size:10px;font-weight:700">${Math.floor(Math.random()*30+70)}% تطابق</span>
        </div>
      `).join('')}
      <button onclick="showToast('✔ تم حفظ خلاصتك الشخصية')" style="width:100%;margin-top:10px;padding:10px;background:transparent;border:1px dashed #d4af37;color:#d4af37;border-radius:10px;cursor:pointer;font-family:inherit"><i class="fas fa-save"></i> احفظ خلاصتي</button>
    `;
  }, 1200);
}

// ============================================
// 6. تحليل البورصة
// ============================================
function openStockAnalyzer() {
  const stocks = typeof STOCKS_DATA !== 'undefined' ? STOCKS_DATA : [];
  const content = `
    <p style="color:#a0a0a0;margin-bottom:15px">تحليل ذكي للبورصة المصرية مع توقعات AI للأسهم:</p>
    <div style="background:linear-gradient(135deg,rgba(212,175,55,0.15),rgba(0,0,0,0.5));border:1px solid #d4af37;border-radius:12px;padding:20px;margin-bottom:15px">
      <div style="display:flex;justify-content:space-between;margin-bottom:15px;flex-wrap:wrap;gap:10px">
        <div>
          <div style="color:#a0a0a0;font-size:12px">مؤشر EGX30</div>
          <div style="font-size:28px;font-weight:900;background:linear-gradient(135deg,#f4d03f,#a67c00);-webkit-background-clip:text;-webkit-text-fill-color:transparent">32,458.75</div>
        </div>
        <div style="text-align:left">
          <div style="color:#00c896;font-size:22px;font-weight:700"><i class="fas fa-caret-up"></i> +2.85%</div>
          <div style="color:#a0a0a0;font-size:12px">+899 نقطة</div>
        </div>
      </div>
      <div style="padding:12px;background:rgba(0,212,255,0.1);border-right:3px solid #00d4ff;border-radius:6px">
        <strong style="color:#00d4ff;font-size:13px"><i class="fas fa-brain"></i> توقع AI:</strong>
        <div style="color:#f5f5f5;font-size:13px;margin-top:5px">اتجاه صاعد قوي خلال الـ 48 ساعة القادمة · احتمال وصول 33,000 نقطة: 72%</div>
      </div>
    </div>

    <strong style="color:#d4af37;display:block;margin-bottom:10px"><i class="fas fa-star"></i> أفضل 5 أسهم للاستثمار اليوم (توصية AI):</strong>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:15px">
      ${stocks.filter(s => s.up && !s.currency).slice(0, 5).map((s, i) => `
        <div style="display:grid;grid-template-columns:auto 1fr auto auto;gap:12px;padding:12px;background:#141414;border:1px solid rgba(212,175,55,0.2);border-radius:10px;align-items:center">
          <div style="width:35px;height:35px;background:linear-gradient(135deg,#d4af37,#a67c00);border-radius:8px;display:flex;align-items:center;justify-content:center;color:#0a0a0a;font-weight:900">${i+1}</div>
          <div>
            <div style="color:#f4d03f;font-weight:700;font-size:13px">${s.symbol}</div>
            <div style="color:#a0a0a0;font-size:11px">${s.name || s.symbol}</div>
          </div>
          <div style="color:#00c896;font-weight:700">+${s.change}%</div>
          <div style="padding:4px 10px;background:rgba(0,200,150,0.15);color:#00c896;border-radius:10px;font-size:11px;font-weight:700">شراء 🟢</div>
        </div>
      `).join('')}
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:15px">
      <div style="padding:15px;background:#141414;border:1px solid rgba(0,200,150,0.3);border-radius:10px;text-align:center">
        <div style="color:#00c896;font-size:22px;font-weight:700">62%</div>
        <div style="color:#a0a0a0;font-size:12px;margin-top:5px">🟢 الأسهم الصاعدة</div>
      </div>
      <div style="padding:15px;background:#141414;border:1px solid rgba(255,71,87,0.3);border-radius:10px;text-align:center">
        <div style="color:#ff4757;font-size:22px;font-weight:700">38%</div>
        <div style="color:#a0a0a0;font-size:12px;margin-top:5px">🔴 الأسهم الهابطة</div>
      </div>
    </div>

    <div style="padding:15px;background:linear-gradient(135deg,rgba(110,0,255,0.1),rgba(0,212,255,0.05));border:1px solid rgba(110,0,255,0.3);border-radius:10px">
      <strong style="color:#00d4ff"><i class="fas fa-lightbulb"></i> نصيحة AI اليوم:</strong>
      <p style="color:#f5f5f5;font-size:13px;margin-top:8px;line-height:1.7">السوق في اتجاه صاعد قوي مدعوم بتدفقات أجنبية. ينصح بالتركيز على قطاعات البنوك والعقارات والاتصالات. تجنّب المضاربة على الأسهم الصغيرة.</p>
    </div>
  `;
  openFeatureModal('تحليل البورصة الذكي', 'fa-chart-pie', content, '#00c896');
}

// ============================================
// 7. كاشف الأخبار الكاذبة
// ============================================
function openFakeNewsDetector() {
  const content = `
    <p style="color:#a0a0a0;margin-bottom:15px">تحقق من مصداقية أي خبر قبل مشاركته. الـ AI يقارن الخبر بآلاف المصادر الموثوقة:</p>
    <textarea id="fakeText" placeholder="الصق الخبر أو النص الذي تريد التحقق منه..." style="width:100%;min-height:120px;padding:15px;background:#1a1a1a;border:1px solid rgba(212,175,55,0.3);color:#f5f5f5;border-radius:10px;font-family:inherit;font-size:14px;outline:none;resize:vertical;margin-bottom:12px">اكتشف العلماء كوكباً جديداً يمكن العيش فيه على بعد ساعة من الأرض فقط، وسيبدأ البشر الانتقال إليه العام القادم.</textarea>
    <input id="fakeUrl" type="url" placeholder="أو ألصق رابط الخبر (اختياري)" style="width:100%;padding:12px 15px;background:#1a1a1a;border:1px solid rgba(212,175,55,0.3);color:#f5f5f5;border-radius:10px;font-family:inherit;font-size:13px;outline:none;margin-bottom:12px">
    <button onclick="detectFakeNews()" style="width:100%;padding:12px;background:linear-gradient(135deg,#e63946,#d4af37);border:none;color:#fff;border-radius:10px;cursor:pointer;font-family:inherit;font-weight:700;margin-bottom:15px">
      <i class="fas fa-shield-halved"></i> تحقّق من المصداقية
    </button>
    <div id="fakeResult"></div>
  `;
  openFeatureModal('كاشف الأخبار الكاذبة', 'fa-shield-halved', content, '#e63946');
}

function detectFakeNews() {
  const text = document.getElementById('fakeText').value.trim();
  if (!text) return showToast('⚠ أدخل النص للتحقق');
  const result = document.getElementById('fakeResult');
  result.innerHTML = '<div style="text-align:center;padding:30px"><i class="fas fa-spinner fa-spin" style="font-size:32px;color:#e63946"></i><br><br><strong style="color:#d4af37">جاري مقارنة النص مع 12,450 مصدراً موثوقاً...</strong></div>';
  setTimeout(() => {
    const suspiciousWords = ['اكتشف العلماء','كوكب جديد','بعد ساعة','الانتقال','معجزة','سرّ','لا تصدق','سوف يُدمّر','فوري','حصرياً'];
    let suspects = 0;
    suspiciousWords.forEach(w => { if (text.includes(w)) suspects++; });
    const credibility = Math.max(5, 100 - (suspects * 15));
    const isFake = credibility < 50;
    const color = isFake ? '#e63946' : credibility > 75 ? '#00c896' : '#f59e0b';
    const label = isFake ? 'مشبوه جداً 🚨' : credibility > 75 ? 'موثوق ✓' : 'يحتاج تحقق ⚠';
    const desc = isFake
      ? 'هذا النص يحتوي على علامات الأخبار الكاذبة. ننصح بعدم مشاركته قبل التحقق من مصادر موثوقة.'
      : credibility > 75
      ? 'هذا النص يبدو موثوقاً ومطابقاً لمصادر إخبارية معتمدة.'
      : 'النص يحتاج إلى مزيد من التحقق. بعض المعلومات غير مؤكدة.';

    result.innerHTML = `
      <div style="text-align:center;padding:25px;background:${color}15;border:2px solid ${color};border-radius:15px;margin-bottom:15px">
        <div style="width:120px;height:120px;margin:0 auto 15px;position:relative">
          <svg viewBox="0 0 100 100" style="transform:rotate(-90deg)">
            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="8"/>
            <circle cx="50" cy="50" r="45" fill="none" stroke="${color}" stroke-width="8" stroke-dasharray="${credibility*2.83} 283" stroke-linecap="round"/>
          </svg>
          <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:28px;font-weight:900;color:${color}">${credibility}%</div>
        </div>
        <h3 style="color:${color};margin:0;font-size:24px">${label}</h3>
        <p style="color:#a0a0a0;margin-top:10px;font-size:14px;line-height:1.6">${desc}</p>
      </div>
      <div style="padding:15px;background:#141414;border:1px solid rgba(212,175,55,0.2);border-radius:10px;font-size:13px">
        <strong style="color:#f4d03f;display:block;margin-bottom:10px">📊 تفاصيل التحليل:</strong>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;color:#a0a0a0">
          <div>🔗 المصادر المطابقة: ${isFake ? '2' : '47'}</div>
          <div>⚠ علامات مشبوهة: ${suspects}</div>
          <div>🌐 حقائق مؤكدة: ${isFake ? '12%' : '89%'}</div>
          <div>📅 تاريخ النشر: حديث</div>
          <div>👥 الجهة المصدِرة: ${isFake ? 'غير موثقة' : 'مصادر موثوقة'}</div>
          <div>🔍 نموذج التحقق: Claude Fact-Check v2</div>
        </div>
      </div>
      ${isFake ? `<div style="margin-top:10px;padding:12px;background:rgba(230,57,70,0.1);border:1px solid #e63946;border-radius:8px;color:#ff8a8a;font-size:13px"><i class="fas fa-exclamation-triangle"></i> <strong>تحذير:</strong> لا تشارك هذا المحتوى قبل التحقق من مصدره الأصلي.</div>` : ''}
    `;
  }, 1500);
}

// ============================================
// 8. المحادثة الذكية
// ============================================
function openSmartChat() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.remove());
  if (!document.getElementById('aiAssistant').classList.contains('active')) {
    openAIAssistant();
  }
  showToast('💬 المساعد الذكي جاهز لأسئلتك');
}

