// ═══════════════════════════════════════
// FC MAHAN - AUTH JavaScript
// ═══════════════════════════════════════

const API = 'http://127.0.0.1:5000/api';

// ───── نمایش پیام ─────
function showMessage(msg, type = 'error') {
  let box = document.getElementById('msg-box');
  if (!box) {
    box = document.createElement('div');
    box.id = 'msg-box';
    box.style.cssText = `
      position: fixed; top: 90px; left: 50%; transform: translateX(-50%);
      padding: 14px 28px; border-radius: 8px; font-family: Vazirmatn, sans-serif;
      font-size: 0.95rem; font-weight: 600; z-index: 9999;
      box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    `;
    document.body.appendChild(box);
  }
  box.style.background = type === 'success' ? '#16a34a' : '#D62828';
  box.style.color = '#fff';
  box.textContent = msg;
  box.style.display = 'block';
  setTimeout(() => box.style.display = 'none', 4000);
}

// ───── ثبت‌نام ─────
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = registerForm.querySelector('.btn-submit');
    btn.textContent = 'در حال ارسال...';
    btn.disabled = true;

    const data = {
      name: document.getElementById('fullName').value,
      email: document.getElementById('email').value,
      password: document.getElementById('password').value,
      birth_year: document.getElementById('age').value,
      position: document.getElementById('ageGroup').value,
      phone: ''
    };

    try {
      const res = await fetch(`${API}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const result = await res.json();

      if (result.success) {
        showMessage('✅ ثبت‌نام موفق! منتظر تأیید مربی باشید.', 'success');
        registerForm.reset();
      } else {
        showMessage(result.message);
      }
    } catch (err) {
      showMessage('خطا در اتصال به سرور. مطمئن شو بک‌اند روشنه!');
    }

    btn.textContent = 'ثبت‌نام در باشگاه';
    btn.disabled = false;
  });
}

// ───── لاگین ─────
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = loginForm.querySelector('.btn-submit');
    btn.textContent = 'در حال ورود...';
    btn.disabled = true;

    const data = {
      email: document.getElementById('email').value,
      password: document.getElementById('password').value
    };

    try {
      const res = await fetch(`${API}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const result = await res.json();

      if (result.success) {
        // ذخیره اطلاعات کاربر
        localStorage.setItem('mahan_user', JSON.stringify(result.user));
        showMessage('✅ خوش آمدید!', 'success');

        // هدایت به پنل مناسب
        setTimeout(() => {
          if (result.user.role === 'coach') {
            window.location.href = 'coach-dashboard.html';
          } else {
            window.location.href = 'player-dashboard.html';
          }
        }, 1000);
      } else {
        showMessage(result.message);
      }
    } catch (err) {
      showMessage('خطا در اتصال به سرور. مطمئن شو بک‌اند روشنه!');
    }

    btn.textContent = 'ورود به پنل';
    btn.disabled = false;
  });
}

// ───── خروج از حساب ─────
function logout() {
  localStorage.removeItem('mahan_user');
  window.location.href = 'login.html';
}

// ───── چک کردن لاگین ─────
function checkAuth(requiredRole = null) {
  const user = JSON.parse(localStorage.getItem('mahan_user'));
  if (!user) {
    window.location.href = 'login.html';
    return null;
  }
  if (requiredRole && user.role !== requiredRole) {
    window.location.href = 'login.html';
    return null;
  }
  return user;
}
