<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Ainmisr | الصفحة غير موجودة</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&family=Tajawal:wght@300;400;500;700;900&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<link rel="stylesheet" href="styles.css">
<style>
.error-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  position: relative;
  overflow: hidden;
}
.error-page::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 30%, rgba(212,175,55,0.15), transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(212,175,55,0.1), transparent 50%);
}
.error-content {
  text-align: center;
  position: relative;
  z-index: 2;
  max-width: 600px;
}
.error-number {
  font-size: 180px;
  font-weight: 900;
  font-family: 'Amiri', serif;
  background: var(--gold-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1;
  text-shadow: 0 0 50px rgba(212,175,55,0.3);
  margin-bottom: 20px;
  animation: floating 3s ease-in-out infinite;
}
@keyframes floating {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}
.error-eye {
  display: inline-block;
  width: 80px;
  height: 80px;
  background: var(--gold-gradient);
  border-radius: 50%;
  position: relative;
  margin: 0 10px;
  vertical-align: middle;
  animation: blink 3s infinite;
}
.error-eye::after {
  content: '';
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 30px; height: 30px;
  background: #0a0a0a;
  border-radius: 50%;
}
@keyframes blink {
  0%, 90%, 100% { transform: scaleY(1); }
  95% { transform: scaleY(0.1); }
}
.error-title {
  font-size: 36px;
  margin-bottom: 15px;
  color: var(--gold-light);
}
.error-desc {
  font-size: 17px;
  color: var(--text-muted);
  margin-bottom: 35px;
  line-height: 1.8;
}
.error-actions {
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
}
.error-btn {
  padding: 15px 35px;
  border-radius: 30px;
  font-weight: 700;
  font-size: 15px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.3s;
}
.error-btn.primary {
  background: var(--gold-gradient);
  color: #0a0a0a;
  border: none;
}
.error-btn.primary:hover { transform: translateY(-3px); box-shadow: var(--shadow-gold); }
.error-btn.secondary {
  background: transparent;
  border: 1px solid var(--gold-primary);
  color: var(--gold-primary);
}
.error-btn.secondary:hover { background: var(--gold-gradient); color: #0a0a0a; }

.error-suggestions {
  margin-top: 50px;
  padding-top: 35px;
  border-top: 1px solid rgba(212,175,55,0.2);
}
.error-suggestions h3 {
  color: var(--gold-light);
  margin-bottom: 20px;
  font-size: 18px;
}
.suggestion-links {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  justify-content: center;
}
.suggestion-links a {
  padding: 10px 20px;
  background: var(--black-card);
  border: 1px solid var(--border-gold);
  border-radius: 10px;
  color: var(--text-light);
  font-size: 14px;
  transition: all 0.3s;
}
.suggestion-links a:hover {
  background: var(--gold-gradient);
  color: #0a0a0a;
  transform: translateY(-2px);
}
</style>
</head>
<body>

<div class="error-page">
  <div class="error-content">
    <div class="error-number">4<span class="error-eye"></span>4</div>
    <h1 class="error-title">عذراً، لم نعثر على ما تبحث عنه</h1>
    <p class="error-desc">الصفحة التي تحاول الوصول إليها ربما تم حذفها أو تغيير رابطها. لا تقلق، يمكنك العودة للصفحة الرئيسية أو تصفح أقسامنا الأخرى.</p>
    <div class="error-actions">
      <a href="index.html" class="error-btn primary"><i class="fas fa-home"></i> العودة للرئيسية</a>
      <a href="search.html" class="error-btn secondary"><i class="fas fa-search"></i> البحث الذكي</a>
    </div>
    <div class="error-suggestions">
      <h3>ربما تبحث عن:</h3>
      <div class="suggestion-links">
        <a href="category.html?cat=news"><i class="fas fa-newspaper"></i> أخبار</a>
        <a href="category.html?cat=economy"><i class="fas fa-coins"></i> اقتصاد</a>
        <a href="category.html?cat=accidents"><i class="fas fa-car-crash"></i> حوادث</a>
        <a href="category.html?cat=investigations"><i class="fas fa-user-secret"></i> تحقيقات</a>
        <a href="category.html?cat=art"><i class="fas fa-palette"></i> فن</a>
      </div>
    </div>
  </div>
</div>

</body>
</html>
