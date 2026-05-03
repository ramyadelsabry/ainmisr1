<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Ainmisr - لوحة التحكم</title>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<style>
* { margin:0; padding:0; box-sizing:border-box; font-family:'Tajawal',sans-serif; }
:root {
  --gold: #d4af37;
  --gold-light: #f4d03f;
  --gold-dark: #a67c00;
  --bg: #0a0a0a;
  --bg-2: #141414;
  --bg-3: #1a1a1a;
  --text: #f5f5f5;
  --text-2: #a0a0a0;
  --border: rgba(212,175,55,0.2);
  --green: #00c896;
  --red: #ff4757;
  --blue: #00d4ff;
  --purple: #6e00ff;
}
body { background:var(--bg); color:var(--text); overflow-x:hidden; }
::-webkit-scrollbar { width:8px; height:8px; }
::-webkit-scrollbar-track { background:var(--bg-2); }
::-webkit-scrollbar-thumb { background:var(--gold); border-radius:4px; }

/* === تسجيل الدخول === */
.login-screen {
  position:fixed; inset:0; display:flex; align-items:center; justify-content:center;
  background:linear-gradient(135deg,#0a0a0a,#1a0a2e,#0a0a1f); z-index:1000;
}
.login-box {
  background:rgba(20,20,20,0.95); border:2px solid var(--gold);
  border-radius:20px; padding:40px; width:90%; max-width:400px;
  box-shadow:0 25px 80px rgba(0,0,0,0.8);
}
.login-box h1 {
  background:linear-gradient(135deg,var(--gold-light),var(--gold-dark));
  -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  text-align:center; font-size:36px; margin-bottom:5px;
}
.login-box p { text-align:center; color:var(--text-2); margin-bottom:25px; }
.login-box input {
  width:100%; padding:14px; background:var(--bg-3); border:1px solid var(--border);
  border-radius:10px; color:var(--text); font-family:inherit; margin-bottom:12px; outline:none;
}
.login-box input:focus { border-color:var(--gold); }
.login-box button {
  width:100%; padding:14px; background:linear-gradient(135deg,var(--gold-light),var(--gold-dark));
  border:none; color:#0a0a0a; font-family:inherit; font-weight:700; font-size:15px;
  border-radius:10px; cursor:pointer; transition:all 0.3s;
}
.login-box button:hover { transform:translateY(-2px); box-shadow:0 10px 30px rgba(212,175,55,0.4); }
.login-error { background:rgba(255,71,87,0.15); border:1px solid var(--red); color:var(--red);
  padding:10px; border-radius:8px; margin-bottom:12px; font-size:13px; text-align:center; display:none; }

.login-hint { background:rgba(212,175,55,0.08); border:1px dashed var(--gold); padding:10px;
  border-radius:8px; margin-top:15px; font-size:12px; color:var(--text-2); text-align:center; }
.login-hint strong { color:var(--gold-light); }

/* === التطبيق === */
.app { display:none; min-height:100vh; }
.app.show { display:flex; }

.sidebar {
  width:260px; background:var(--bg-2); border-left:1px solid var(--border);
  position:fixed; right:0; top:0; bottom:0; overflow-y:auto; z-index:100;
}
.sidebar-logo {
  padding:25px; border-bottom:1px solid var(--border); text-align:center;
}
.sidebar-logo h1 {
  background:linear-gradient(135deg,var(--gold-light),var(--gold-dark));
  -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  font-size:28px;
}
.sidebar-logo small { color:var(--text-2); font-size:11px; letter-spacing:2px; }

.nav-section { padding:20px 0; }
.nav-section-title { padding:0 25px 10px; color:var(--text-2); font-size:11px; letter-spacing:2px; }
.nav-item {
  display:flex; align-items:center; gap:12px; padding:12px 25px;
  color:var(--text-2); cursor:pointer; transition:all 0.3s; border-right:3px solid transparent;
}
.nav-item:hover { background:rgba(212,175,55,0.05); color:var(--text); }
.nav-item.active { background:rgba(212,175,55,0.15); color:var(--gold-light); border-right-color:var(--gold); }
.nav-item i { font-size:16px; width:20px; text-align:center; }
.nav-item .badge {
  margin-right:auto; background:var(--red); color:#fff; padding:2px 8px;
  border-radius:10px; font-size:11px; font-weight:700;
}

.main {
  margin-right:260px; flex:1; min-height:100vh;
}
.topbar {
  background:var(--bg-2); border-bottom:1px solid var(--border);
  padding:15px 30px; display:flex; align-items:center; justify-content:space-between;
  position:sticky; top:0; z-index:50;
}
.topbar h2 { color:var(--gold-light); font-size:22px; }
.topbar-actions { display:flex; gap:10px; align-items:center; }
.user-chip {
  display:flex; align-items:center; gap:8px; padding:8px 15px;
  background:var(--bg-3); border:1px solid var(--border); border-radius:25px;
}
.user-chip .avatar {
  width:32px; height:32px; border-radius:50%;
  background:linear-gradient(135deg,var(--gold-light),var(--gold-dark));
  display:flex; align-items:center; justify-content:center; color:#0a0a0a; font-weight:700;
}
.btn {
  padding:10px 20px; border:1px solid var(--border); background:var(--bg-3);
  color:var(--text); border-radius:8px; cursor:pointer; font-family:inherit;
  font-size:14px; transition:all 0.3s; display:inline-flex; align-items:center; gap:6px;
}
.btn:hover { border-color:var(--gold); color:var(--gold-light); }
.btn-primary { background:linear-gradient(135deg,var(--gold-light),var(--gold-dark)); color:#0a0a0a; border:none; font-weight:700; }
.btn-primary:hover { transform:translateY(-2px); }
.btn-danger { background:rgba(255,71,87,0.15); color:var(--red); border-color:var(--red); }
.btn-success { background:rgba(0,200,150,0.15); color:var(--green); border-color:var(--green); }
.btn-sm { padding:6px 12px; font-size:13px; }

.content { padding:30px; }
.page { display:none; }
.page.active { display:block; }

/* === الإحصائيات === */
.stats-grid {
  display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
  gap:20px; margin-bottom:30px;
}
.stat-card {
  background:var(--bg-2); border:1px solid var(--border); border-radius:15px; padding:25px;
  position:relative; overflow:hidden; transition:all 0.3s;
}
.stat-card:hover { transform:translateY(-5px); border-color:var(--gold); box-shadow:0 15px 40px rgba(0,0,0,0.5); }
.stat-card .icon {
  width:50px; height:50px; border-radius:12px;
  background:linear-gradient(135deg,var(--gold-light),var(--gold-dark));
  display:flex; align-items:center; justify-content:center; color:#0a0a0a; font-size:22px;
  margin-bottom:15px;
}
.stat-card .value {
  font-size:32px; font-weight:900; color:var(--text); margin-bottom:5px;
}
.stat-card .label { color:var(--text-2); font-size:14px; }
.stat-card.gold .icon { background:linear-gradient(135deg,var(--gold-light),var(--gold-dark)); }
.stat-card.green .icon { background:linear-gradient(135deg,#00c896,#059669); }
.stat-card.blue .icon { background:linear-gradient(135deg,#00d4ff,#0077b6); }
.stat-card.purple .icon { background:linear-gradient(135deg,#6e00ff,#3b82f6); }
.stat-card.red .icon { background:linear-gradient(135deg,#ff4757,#8b0000); }

/* === الجداول === */
.table-card {
  background:var(--bg-2); border:1px solid var(--border); border-radius:15px;
  padding:25px; margin-bottom:25px;
}
.table-card h3 {
  color:var(--gold-light); margin-bottom:20px; padding-bottom:15px;
  border-bottom:2px solid var(--border); display:flex; align-items:center;
  justify-content:space-between;
}
table { width:100%; border-collapse:collapse; }
table th {
  text-align:right; padding:12px; background:var(--bg-3); color:var(--gold-light);
  font-size:13px; border-bottom:1px solid var(--border);
}
table td {
  padding:12px; border-bottom:1px solid rgba(212,175,55,0.08); font-size:14px;
}
table tr:hover { background:rgba(212,175,55,0.03); }

.badge {
  display:inline-block; padding:3px 10px; border-radius:12px; font-size:11px; font-weight:700;
}
.badge.success { background:rgba(0,200,150,0.15); color:var(--green); }
.badge.danger { background:rgba(255,71,87,0.15); color:var(--red); }
.badge.warning { background:rgba(245,158,11,0.15); color:#f59e0b; }
.badge.info { background:rgba(0,212,255,0.15); color:var(--blue); }
.badge.gold { background:rgba(212,175,55,0.15); color:var(--gold-light); }

/* === المودال === */
.modal-overlay {
  position:fixed; inset:0; background:rgba(0,0,0,0.85); z-index:200;
  display:none; align-items:center; justify-content:center; padding:20px;
  backdrop-filter:blur(8px);
}
.modal-overlay.show { display:flex; }
.modal {
  background:var(--bg-2); border:2px solid var(--gold); border-radius:20px;
  padding:30px; width:100%; max-width:600px; max-height:90vh; overflow-y:auto;
}
.modal h3 {
  color:var(--gold-light); margin-bottom:20px; padding-bottom:15px;
  border-bottom:1px solid var(--border);
}
.form-group { margin-bottom:15px; }
.form-group label { display:block; color:var(--gold-light); margin-bottom:6px; font-size:13px; }
.form-group input, .form-group textarea, .form-group select {
  width:100%; padding:10px 14px; background:var(--bg-3); border:1px solid var(--border);
  color:var(--text); border-radius:8px; font-family:inherit; outline:none; font-size:14px;
}
.form-group textarea { min-height:80px; resize:vertical; }
.form-group input:focus, .form-group textarea:focus, .form-group select:focus { border-color:var(--gold); }
.form-row { display:grid; grid-template-columns:1fr 1fr; gap:15px; }
.modal-actions { display:flex; gap:10px; justify-content:flex-end; margin-top:20px; padding-top:15px; border-top:1px solid var(--border); }

/* === Search bar === */
.search-bar {
  display:flex; gap:10px; margin-bottom:20px; align-items:center;
}
.search-bar input {
  flex:1; padding:10px 15px; background:var(--bg-3); border:1px solid var(--border);
  color:var(--text); border-radius:8px; font-family:inherit; outline:none;
}

/* === Toast === */
.toast {
  position:fixed; bottom:30px; left:30px; padding:14px 25px;
  background:linear-gradient(135deg,var(--gold-light),var(--gold-dark));
  color:#0a0a0a; border-radius:10px; font-weight:700;
  box-shadow:0 10px 30px rgba(212,175,55,0.4); z-index:1000;
  animation:slideIn 0.3s ease-out;
}
.toast.error { background:linear-gradient(135deg,#ff6b6b,#c92a2a); color:#fff; }
@keyframes slideIn { from { transform:translateX(-100%); opacity:0; } to { transform:translateX(0); opacity:1; } }

@media (max-width:768px) {
  .sidebar { width:200px; }
  .main { margin-right:200px; }
  .stats-grid { grid-template-columns:1fr 1fr; }
  table { font-size:12px; }
}
</style>
</head>
<body>

<!-- === تسجيل الدخول === -->
<div class="login-screen" id="loginScreen">
  <form class="login-box" id="loginForm" onsubmit="event.preventDefault(); window.doLogin && window.doLogin();">
    <h1>Ainmisr</h1>
    <p>لوحة التحكم - تسجيل الدخول</p>
    <div class="login-error" id="loginError"></div>
    <input type="email" id="loginEmail" placeholder="البريد الإلكتروني" value="admin@ainmisr.com" required>
    <input type="password" id="loginPassword" placeholder="كلمة المرور" value="admin123" required>
    <button type="submit" id="loginBtn">تسجيل الدخول <i class="fas fa-arrow-left"></i></button>
    <div class="login-hint">
      🔑 الافتراضي: <strong>admin@ainmisr.com</strong> / <strong>admin123</strong>
    </div>
  </form>
</div>

<!-- === التطبيق === -->
<div class="app" id="app">
  <!-- الشريط الجانبي -->
  <aside class="sidebar">
    <div class="sidebar-logo">
      <h1>Ainmisr</h1>
      <small>ADMIN PANEL</small>
    </div>
    <div class="nav-section">
      <div class="nav-section-title">الرئيسية</div>
      <div class="nav-item active" data-page="dashboard">
        <i class="fas fa-chart-pie"></i> لوحة المعلومات
      </div>
    </div>
    <div class="nav-section">
      <div class="nav-section-title">المحتوى</div>
      <div class="nav-item" data-page="articles">
        <i class="fas fa-newspaper"></i> المقالات
        <span class="badge" id="articlesBadge">0</span>
      </div>
      <div class="nav-item" data-page="categories">
        <i class="fas fa-folder"></i> الأقسام
      </div>
      <div class="nav-item" data-page="comments">
        <i class="fas fa-comments"></i> التعليقات
        <span class="badge" id="commentsBadge">0</span>
      </div>
    </div>
    <div class="nav-section">
      <div class="nav-section-title">الإدارة</div>
      <div class="nav-item" data-page="users">
        <i class="fas fa-users"></i> المستخدمون
      </div>
      <div class="nav-item" data-page="stocks">
        <i class="fas fa-chart-line"></i> البورصة
      </div>
      <div class="nav-item" data-page="newsletter">
        <i class="fas fa-envelope"></i> النشرة البريدية
      </div>
      <div class="nav-item" data-page="contacts">
        <i class="fas fa-message"></i> الرسائل
        <span class="badge" id="contactsBadge">0</span>
      </div>
      <div class="nav-item" data-page="settings">
        <i class="fas fa-cog"></i> الإعدادات
      </div>
    </div>
    <div class="nav-section">
      <div class="nav-item" onclick="window.open('index.html','_blank')">
        <i class="fas fa-external-link-alt"></i> عرض الموقع
      </div>
      <div class="nav-item" onclick="doLogout()">
        <i class="fas fa-sign-out-alt"></i> تسجيل الخروج
      </div>
    </div>
  </aside>

  <!-- المحتوى -->
  <div class="main">
    <div class="topbar">
      <h2 id="pageTitle">لوحة المعلومات</h2>
      <div class="topbar-actions">
        <div class="user-chip">
          <div class="avatar" id="userAvatar">A</div>
          <span id="userName">المدير</span>
        </div>
      </div>
    </div>
    <div class="content">
      <!-- لوحة المعلومات -->
      <div class="page active" id="dashboard"></div>
      <div class="page" id="articles"></div>
      <div class="page" id="categories"></div>
      <div class="page" id="comments"></div>
      <div class="page" id="users"></div>
      <div class="page" id="stocks"></div>
      <div class="page" id="newsletter"></div>
      <div class="page" id="contacts"></div>
      <div class="page" id="settings"></div>
    </div>
  </div>
</div>

<!-- === المودال === -->
<div class="modal-overlay" id="modalOverlay" onclick="if(event.target===this)closeModal()">
  <div class="modal" id="modalBox"></div>
</div>

<script src="admin.js" defer></script>
<script>
// Fallback safety - يضمن وجود الدوال قبل تشغيل onclick
window.addEventListener('load', function() {
  if (typeof window.doLogin !== 'function') {
    document.getElementById('loginError').textContent = '⚠ فشل تحميل ملف admin.js - تأكد أنه في نفس المجلد';
    document.getElementById('loginError').style.display = 'block';
  }
});
</script>
</body>
</html>
