const AUTH_KEY = 'epi_auth_user';

// รายชื่อผู้ใช้และรหัสผ่าน (เพิ่มหรือแก้ไขได้ตรงนี้)
const USERS = {
    'ถวัลย์': '123',
    'admin': '1234',
    'user01': '5678',
    'jutamas': 'tom'
};

// ตรวจสอบข้อมูลล็อกอิน
function isValidCredentials(username, password) {
    return Object.prototype.hasOwnProperty.call(USERS, username) && USERS[username] === password;
}

// ออกจากระบบ
function logout(redirectPath = './index.html') {
    sessionStorage.removeItem(AUTH_KEY);
    window.location.href = redirectPath;
}

// แสดงหน้าเมนูหลังล็อกอินสำเร็จ
function showMenu(username) {
    const loginSec = document.getElementById('loginSection');
    const menuSec = document.getElementById('menuSection');
    const welcomeEl = document.getElementById('welcomeUser');

    if (welcomeEl && username) {
        welcomeEl.textContent = `ยินดีต้อนรับ: ${username}`;
    }

    if (loginSec && menuSec) {
        loginSec.classList.add('scale-90', 'opacity-0');
        setTimeout(() => {
            loginSec.classList.add('hidden');
            menuSec.classList.remove('hidden');
            setTimeout(() => {
                menuSec.classList.remove('scale-95', 'opacity-0');
                menuSec.classList.add('scale-100', 'opacity-100');
            }, 50);
        }, 500);
    }
}

// ฟังก์ชันเริ่มต้นสำหรับหน้า index.html
function initLoginPage() {
    const loginForm = document.getElementById('loginForm');
    const logoutBtn = document.getElementById('logoutBtn');

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => logout('./index.html'));
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const userInput = document.getElementById('username');
            const passInput = document.getElementById('password');
            const user = userInput ? userInput.value.trim() : '';
            const pass = passInput ? passInput.value : '';

            if (isValidCredentials(user, pass)) {
                sessionStorage.setItem(AUTH_KEY, user);

                if (typeof Swal !== 'undefined') {
                    Swal.fire({
                        icon: 'success',
                        title: 'ยืนยันตัวตนสำเร็จ',
                        text: 'ยินดีต้อนรับเข้าสู่ระบบรวมโปรแกรม AI สสจ.สมุทรสาคร',
                        timer: 1800,
                        timerProgressBar: true,
                        showConfirmButton: false,
                        background: '#fff',
                        iconColor: '#4F46E5'
                    }).then(() => {
                        showMenu(user);
                    });
                } else {
                    showMenu(user);
                }
            } else if (typeof Swal !== 'undefined') {
                Swal.fire({
                    icon: 'error',
                    title: 'การเข้าถึงถูกปฏิเสธ',
                    text: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง โปรดลองอีกครั้ง'
                });
            } else {
                alert('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง โปรดลองอีกครั้ง');
            }
        });
    }

    const savedUser = sessionStorage.getItem(AUTH_KEY);
    if (savedUser) {
        showMenu(savedUser);
    }
}
