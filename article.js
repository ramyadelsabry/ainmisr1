// ============================================
// article.js - وظائف صفحة المقال
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // قراءة معرّف المقال من URL
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const cat = params.get('cat');

  // تحميل المقالات ذات الصلة
  loadRelatedArticles(cat);

  // لو في معرّف، نحمّل بياناته (محاكاة)
  if (id) loadArticleData(id, cat);
});

function loadArticleData(id, cat) {
  if (typeof SECTIONS === 'undefined') return;
  const section = SECTIONS.find(s => s.id === cat) || SECTIONS[2];
  const idx = parseInt(id) || 0;
  const article = section.articles[idx] || section.articles[0];
  if (!article) return;

  const $ = (s) => document.querySelector(s);
  if ($('#articleTitle')) $('#articleTitle').textContent = article.title;
  if ($('#articleSubtitle')) $('#articleSubtitle').textContent = article.excerpt;
  if ($('#articleAuthor')) $('#articleAuthor').textContent = article.author;
  if ($('#articleCategory')) $('#articleCategory').textContent = section.title;
  if ($('#breadcrumbCategory')) {
    const bc = $('#breadcrumbCategory');
    bc.textContent = section.title;
    bc.href = `category.html?cat=${cat}`;
  }
  if ($('#breadcrumbTitle')) $('#breadcrumbTitle').textContent = article.title.substring(0, 50) + '...';
  document.title = `Ainmisr | ${article.title}`;
}

function loadRelatedArticles(cat) {
  const grid = document.getElementById('relatedGrid');
  if (!grid || typeof SECTIONS === 'undefined') return;
  const section = SECTIONS.find(s => s.id === cat) || SECTIONS[0];
  const articles = section.articles.slice(0, 3);

  grid.innerHTML = articles.map((a, i) => `
    <article class="article-card" onclick="window.location.href='article.html?cat=${section.id}&id=${i}'">
      <div class="article-image">
        <div class="img-bg" style="background:${a.bg}"><i class="fas ${a.icon} img-icon"></i></div>
        <span class="mini-tag">${a.tag}</span>
      </div>
      <div class="article-content">
        <h3>${a.title}</h3>
        <p>${a.excerpt}</p>
        <div class="article-meta">
          <span><i class="far fa-user"></i> ${a.author}</span>
          <span><i class="far fa-clock"></i> ${a.time}</span>
        </div>
      </div>
    </article>
  `).join('');
}

// ====== أدوات المقال ======
let currentFontSize = 16;
function changeFontSize(delta) {
  currentFontSize = Math.max(12, Math.min(24, currentFontSize + delta * 2));
  const body = document.querySelector('.article-body');
  if (body) body.style.fontSize = currentFontSize + 'px';
}

function toggleBookmark(btn) {
  const icon = btn.querySelector('i');
  if (icon.classList.contains('far')) {
    icon.className = 'fas fa-bookmark';
    btn.style.color = '#d4af37';
    showToast('✔ تم حفظ المقال في قائمتك');
  } else {
    icon.className = 'far fa-bookmark';
    btn.style.color = '';
    showToast('تم إزالة المقال من قائمتك');
  }
}

function printArticle() {
  window.print();
}

function shareArticle() {
  if (navigator.share) {
    navigator.share({
      title: document.title,
      text: document.getElementById('articleSubtitle')?.textContent,
      url: window.location.href
    });
  } else {
    document.querySelector('.share-section')?.scrollIntoView({ behavior: 'smooth' });
    showToast('اختر وسيلة المشاركة من أزرار أسفل المقال');
  }
}

function copyLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    showToast('✔ تم نسخ رابط المقال');
  });
}

function copySummary() {
  const text = document.querySelector('.ai-summary-text')?.innerText;
  if (text) {
    navigator.clipboard.writeText(text).then(() => showToast('✔ تم نسخ الملخص'));
  }
}

let englishMode = false;
function toggleLanguage() {
  const el = document.querySelector('.ai-summary-text');
  if (!el) return;
  englishMode = !englishMode;
  if (englishMode) {
    el.dataset.arabic = el.innerText;
    el.innerText = 'The Egyptian Stock Exchange closed today with a historic rise, with the EGX30 index crossing the 32,000 point barrier for the first time, recording a 2.85% growth, supported by record foreign investment flows.';
    showToast('🌍 تمت الترجمة إلى الإنجليزية');
  } else {
    el.innerText = el.dataset.arabic;
    showToast('🌍 تمت العودة للعربية');
  }
}

function readFullArticle() {
  const body = document.getElementById('articleBody');
  if (!body) return;
  const btn = document.getElementById('listenBtn');
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel();
    btn.innerHTML = '<i class="fas fa-volume-high"></i> <span>استمع للمقال</span>';
  } else {
    readAloudText(body.innerText);
    btn.innerHTML = '<i class="fas fa-stop"></i> <span>إيقاف</span>';
  }
}
