// ============================================
// category.js - وظائف صفحة القسم
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const catId = params.get('cat') || 'news';
  loadCategory(catId);

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      showToast(`🔍 تم تطبيق الفلتر: ${btn.textContent.trim()}`);
    });
  });

  document.querySelectorAll('.view-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-toggle').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const grid = document.getElementById('categoryArticlesGrid');
      if (grid) grid.className = btn.dataset.view === 'list' ? 'articles-list' : 'articles-grid';
    });
  });
});

function loadCategory(catId) {
  if (typeof SECTIONS === 'undefined') return;
  const section = SECTIONS.find(s => s.id === catId);
  if (!section) return;

  document.title = `Ainmisr | ${section.title}`;
  const $ = id => document.getElementById(id);

  if ($('categoryTitle')) $('categoryTitle').textContent = section.title;
  if ($('categoryDesc')) $('categoryDesc').textContent = section.subtitle;
  if ($('categoryBreadcrumb')) $('categoryBreadcrumb').textContent = section.title;

  const iconEl = $('catIconBig');
  if (iconEl) {
    iconEl.innerHTML = `<i class="fas ${section.icon}"></i>`;
    iconEl.style.background = `linear-gradient(135deg, ${section.color}, #0a0a0a)`;
  }

  // تحديث الخلفية
  const hero = $('categoryHero');
  if (hero) {
    hero.style.background = `linear-gradient(135deg, ${section.color}22, #0a0a0a)`;
  }

  // الخبر المميز
  const featured = section.articles[0];
  if (featured) {
    const featuredEl = $('featuredArticle');
    if (featuredEl) {
      featuredEl.querySelector('.featured-img').style.background = featured.bg;
      featuredEl.querySelector('.featured-img').innerHTML = `<i class="fas ${featured.icon}"></i>`;
      $('featuredTitle').textContent = featured.title;
      $('featuredExcerpt').textContent = featured.excerpt;
    }
  }

  // بقية المقالات
  const grid = $('categoryArticlesGrid');
  if (grid) {
    // إنشاء مقالات إضافية بالمحاكاة
    const allArticles = [...section.articles];
    // تكرار للعرض
    while (allArticles.length < 12) allArticles.push(...section.articles);

    grid.innerHTML = allArticles.slice(1, 13).map((a, i) => `
      <article class="article-card" onclick="window.location.href='article.html?cat=${catId}&id=${i}'">
        <div class="article-image">
          <div class="img-bg" style="background:${a.bg}"><i class="fas ${a.icon} img-icon"></i></div>
          <button class="ai-summary-btn" onclick="event.stopPropagation();showToast('🤖 ملخص AI قادم...')">
            <i class="fas fa-robot"></i> ملخص AI
          </button>
          <span class="mini-tag">${a.tag}</span>
        </div>
        <div class="article-content">
          <h3>${a.title}</h3>
          <p>${a.excerpt}</p>
          <div class="article-meta">
            <span><i class="far fa-user"></i> ${a.author}</span>
            <span><i class="far fa-clock"></i> ${a.time}</span>
            <span><i class="far fa-eye"></i> ${a.views}</span>
          </div>
        </div>
      </article>
    `).join('');
  }

  // الأكثر قراءة
  const trending = $('categoryTrending');
  if (trending) {
    trending.innerHTML = section.articles.slice(0, 5).map((a, i) => `
      <li><a href="article.html?cat=${catId}&id=${i}">${a.title}</a></li>
    `).join('');
  }
}
