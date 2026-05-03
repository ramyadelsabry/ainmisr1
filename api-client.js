// ============================================
// محمّل أخبار الصحفي الذكي - Ainmisr
// AI Journalist Articles Loader
// ============================================
// هذا الملف يحمّل الأخبار المولّدة تلقائياً من ai_articles.json
// ويضيفها لصفحات الموقع

(function() {
  'use strict';

  const AI_ARTICLES_FILE = 'ai_articles.json';
  const MAX_ARTICLES_PER_SECTION = 8; // أقصى عدد أخبار من AI في كل قسم

  // تحميل الأخبار من JSON
  async function loadAIArticles() {
    try {
      const response = await fetch(AI_ARTICLES_FILE + '?t=' + Date.now());
      if (!response.ok) return [];
      const data = await response.json();
      return Array.isArray(data) ? data : [];
    } catch (err) {
      console.log('[AI Journalist] No AI articles file yet or cannot load:', err.message);
      return [];
    }
  }

  // تحويل خبر من AI لتنسيق Ainmisr
  function convertArticle(aiArticle) {
    return {
      title: aiArticle.title,
      excerpt: aiArticle.excerpt,
      content: aiArticle.content,
      author: aiArticle.author || 'الصحفي الذكي',
      time: aiArticle.time || 'الآن',
      views: aiArticle.views || '0',
      icon: aiArticle.icon || 'fa-robot',
      sentiment: aiArticle.sentiment || 'neutral',
      tag: aiArticle.tag || 'AI',
      bg: aiArticle.bg || 'linear-gradient(135deg, #6e00ff, #00d4ff)',
      image: aiArticle.image,
      aiGenerated: true,
      sourceName: aiArticle.source_name,
      sourceUrl: aiArticle.source_url,
      aiId: aiArticle.id,
    };
  }

  // دمج الأخبار في SECTIONS
  function mergeIntoSections(aiArticles) {
    if (typeof SECTIONS === 'undefined') {
      console.warn('[AI Journalist] SECTIONS not defined yet');
      return;
    }

    // تجميع الأخبار حسب القسم
    const bySection = {};
    aiArticles.forEach(art => {
      const sid = art.section_id || 'news';
      if (!bySection[sid]) bySection[sid] = [];
      bySection[sid].push(convertArticle(art));
    });

    // إضافة الأخبار لكل قسم (الأحدث أولاً)
    SECTIONS.forEach(section => {
      const aiArts = bySection[section.id] || [];
      if (aiArts.length > 0) {
        // ضع أخبار AI في البداية (أحدث الأخبار)
        section.articles = [
          ...aiArts.slice(0, MAX_ARTICLES_PER_SECTION),
          ...section.articles,
        ];
      }
    });

    console.log(`[AI Journalist] ✨ Loaded ${aiArticles.length} AI articles`);
  }

  // التشغيل الرئيسي
  async function init() {
    const aiArticles = await loadAIArticles();
    if (aiArticles.length === 0) return;

    mergeIntoSections(aiArticles);

    // إذا كان home.js لم يرسم الأقسام بعد، سيلتقطها تلقائياً
    // إذا كان قد رسمها، نعيد الرسم
    if (typeof renderSections === 'function') {
      try {
        renderSections();
      } catch (err) {
        console.warn('[AI Journalist] Could not re-render:', err);
      }
    }
  }

  // نفذ التحميل قبل أو بعد DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // كشف دالة يدوية لإعادة التحميل
  window.reloadAIArticles = init;
})();
