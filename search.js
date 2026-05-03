// ============================================
// search.js - وظائف صفحة البحث
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  if (q) {
    document.getElementById('searchPageInput').value = q;
    performSearch();
  } else {
    renderAllResults('البورصة');
  }

  document.getElementById('searchPageInput').addEventListener('keypress', e => {
    if (e.key === 'Enter') performSearch();
  });
});

function performSearch() {
  const q = document.getElementById('searchPageInput').value.trim();
  if (!q) return;
  renderAllResults(q);
  window.history.pushState({}, '', `?q=${encodeURIComponent(q)}`);
}

function quickSearch(el) {
  document.getElementById('searchPageInput').value = el.textContent;
  performSearch();
}

function renderAllResults(query) {
  if (typeof SECTIONS === 'undefined') return;
  const allArticles = [];
  SECTIONS.forEach(s => {
    s.articles.forEach((a, i) => {
      allArticles.push({ ...a, section: s.title, sectionId: s.id, idx: i });
    });
  });

  // شبه فلترة ذكية
  const relevant = allArticles.filter(a =>
    a.title.includes(query) || a.excerpt.includes(query) || a.tag.includes(query)
  );
  const results = relevant.length > 0 ? relevant : allArticles.slice(0, 10);

  const count = document.getElementById('resultsCount');
  if (count) count.textContent = `${results.length} نتيجة`;

  const list = document.getElementById('resultsList');
  if (!list) return;
  list.innerHTML = results.map((a) => `
    <article class="result-item" onclick="window.location.href='article.html?cat=${a.sectionId}&id=${a.idx}'">
      <div class="result-img" style="background:${a.bg}"><i class="fas ${a.icon}"></i></div>
      <div class="result-content">
        <div class="result-meta-top">
          <span class="result-section"><i class="fas fa-folder"></i> ${a.section}</span>
          <span><i class="far fa-clock"></i> ${a.time}</span>
          <span><i class="far fa-eye"></i> ${a.views}</span>
        </div>
        <h3>${highlightQuery(a.title, query)}</h3>
        <p>${highlightQuery(a.excerpt, query)}</p>
        <div class="result-meta-bottom">
          <span><i class="far fa-user"></i> ${a.author}</span>
          <button class="ai-summary-mini" onclick="event.stopPropagation();showToast('🤖 جاري توليد الملخص...')">
            <i class="fas fa-robot"></i> ملخص AI سريع
          </button>
        </div>
      </div>
    </article>
  `).join('');

  // تحديث الإجابة الذكية
  const aiAnswer = document.getElementById('aiAnswerContent');
  if (aiAnswer) {
    aiAnswer.innerHTML = generateSmartAnswer(query, results);
  }
}

function highlightQuery(text, q) {
  if (!q) return text;
  return text.replace(new RegExp(q, 'gi'), m => `<mark>${m}</mark>`);
}

function generateSmartAnswer(query, results) {
  if (query.includes('بورصة') || query.includes('سهم')) {
    return 'البورصة المصرية تشهد ارتفاعاً تاريخياً حيث تجاوز مؤشر EGX30 حاجز 32 ألف نقطة لأول مرة في تاريخه. الارتفاع مدعوم بتدفقات استثمارية أجنبية قياسية، وأسهم قيادية مثل السويدي إليكتريك وهيرميس القابضة تتصدر قائمة الرابحين.';
  }
  if (query.includes('اقتصاد')) {
    return 'الاقتصاد المصري يحقق نمواً ملحوظاً بنسبة 5.8% وفقاً لصندوق النقد الدولي، مع توقعات بانخفاض التضخم إلى 6.5% بنهاية العام المالي. مصر ضمن أسرع 5 اقتصادات نمواً في المنطقة.';
  }
  if (query.includes('ذكاء') || query.includes('AI')) {
    return 'مصر تتصدر الدول العربية في مجال الذكاء الاصطناعي، مع استثمارات بمليارات الدولارات في مشروعات تقنية، وقفزة 15 مركزاً في مؤشر الابتكار العالمي لعام 2026.';
  }
  return `تم العثور على ${results.length} مقالاً يتعلق بـ "${query}". اضغط على أي مقال أدناه لقراءة التفاصيل، أو اطلب ملخصاً ذكياً من الـ AI لأي منها.`;
}
