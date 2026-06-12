// فایربیس ساختار فرانت‌اند پروژه باشگاه فوتبال Mahan FC
// Project ID: fcmahan-bnd1402

console.log("Mahan FC Frontend Loaded. Project ID: fcmahan-bnd1402");

// جلوگیری از رفتار پیش‌فرض فرم‌ها برای شبیه‌سازی ورود و ثبت‌نام در فرانت‌اند
document.getElementById('registerForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('ثبت نام فرضی انجام شد! بعد از ست‌آپ فایربیس، این اطلاعات ذخیره خواهند شد.');
    window.location.href = 'player-dashboard.html';
});

document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    
    // شبیه‌سازی هوشمند: اگر ایمیل شامل کلمه coach (مربی) بود، به پنل مربی برود در غیر این صورت پنل بازیکن
    if(email.includes('coach')) {
        window.location.href = 'coach-dashboard.html';
    } else {
        window.location.href = 'player-dashboard.html';
    }
});

document.getElementById('addPlayerForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('بازیکن جدید با موفقیت اضافه شد (شبیه‌سازی سمت فرانت‌اند)');
});