// Profile page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Tab switching
    const navItems = document.querySelectorAll('.profile-nav__item');
    const tabContents = document.querySelectorAll('.tab-content');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('profile-nav__item--active'));
            this.classList.add('profile-nav__item--active');
            
            // Show active tab content
            tabContents.forEach(tab => tab.classList.remove('tab-content--active'));
            document.getElementById(`${tabId}-tab`).classList.add('tab-content--active');
        });
    });
    
    // Profile form editing
    const editBtn = document.querySelector('.edit-btn');
    const saveBtn = document.querySelector('.save-btn');
    const cancelBtn = document.querySelector('.cancel-btn');
    const formInputs = document.querySelectorAll('.form-input');
    
    if (editBtn) {
        editBtn.addEventListener('click', function() {
            formInputs.forEach(input => input.removeAttribute('readonly'));
            saveBtn.disabled = false;
            cancelBtn.disabled = false;
            this.style.display = 'none';
        });
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            formInputs.forEach(input => input.setAttribute('readonly', true));
            saveBtn.disabled = true;
            cancelBtn.disabled = true;
            editBtn.style.display = 'block';
            // Here you could reset form values if needed
        });
    }
    
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            // Simulate saving data
            formInputs.forEach(input => input.setAttribute('readonly', true));
            saveBtn.disabled = true;
            cancelBtn.disabled = true;
            editBtn.style.display = 'block';
            
            // Show success message
            alert('Данные успешно сохранены!');
            
            // In a real app, you would send data to backend here
            // const formData = new FormData(document.getElementById('profile-form'));
        });
    }
    
    // Logout functionality
    const logoutBtn = document.querySelector('#logout-tab .btn--primary');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Вы уверены, что хотите выйти?')) {
                // Simulate logout
                window.location.href = 'index.html';
            }
        });
    }
    
    // Cancel logout
    const cancelLogout = document.querySelector('#logout-tab .btn--secondary');
    if (cancelLogout) {
        cancelLogout.addEventListener('click', function() {
            // Go back to profile tab
            navItems[0].click();
        });
    }
});













// Profile page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Tab switching
    const navItems = document.querySelectorAll('.profile-nav__item');
    const tabContents = document.querySelectorAll('.tab-content');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('profile-nav__item--active'));
            this.classList.add('profile-nav__item--active');
            
            // Show active tab content
            tabContents.forEach(tab => tab.classList.remove('tab-content--active'));
            document.getElementById(`${tabId}-tab`).classList.add('tab-content--active');
        });
    });
    
    // Profile form editing
    const editBtn = document.querySelector('.edit-btn');
    const saveBtn = document.querySelector('.save-btn');
    const cancelBtn = document.querySelector('.cancel-btn');
    const formInputs = document.querySelectorAll('.form-input');
    
    if (editBtn) {
        editBtn.addEventListener('click', function() {
            formInputs.forEach(input => input.removeAttribute('readonly'));
            saveBtn.disabled = false;
            cancelBtn.disabled = false;
            this.style.display = 'none';
        });
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            formInputs.forEach(input => input.setAttribute('readonly', true));
            saveBtn.disabled = true;
            cancelBtn.disabled = true;
            editBtn.style.display = 'block';
        });
    }
    
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            formInputs.forEach(input => input.setAttribute('readonly', true));
            saveBtn.disabled = true;
            cancelBtn.disabled = true;
            editBtn.style.display = 'block';
            alert('Данные успешно сохранены!');
        });
    }
    
    // Settings toggles
    const switches = document.querySelectorAll('.switch input');
    switches.forEach(toggle => {
        toggle.addEventListener('change', function() {
            if (this.checked) {
                alert('Настройка включена');
            } else {
                alert('Настройка выключена');
            }
        });
    });
    
    // Logout functionality
    const logoutBtn = document.querySelector('#logout-tab .btn--primary');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Вы уверены, что хотите выйти?')) {
                alert('Выход выполнен! Перенаправление на главную страницу...');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            }
        });
    }
    
    // Cancel logout
    const cancelLogout = document.querySelector('#logout-tab .btn--secondary');
    if (cancelLogout) {
        cancelLogout.addEventListener('click', function() {
            navItems[0].click();
        });
    }
    
    // Booking actions
    document.querySelectorAll('.booking-actions .btn--primary').forEach(btn => {
        btn.addEventListener('click', function() {
            const roomName = this.closest('.booking-card').querySelector('.booking-title').textContent;
            alert(`Повторное бронирование номера: ${roomName}\nПеренаправление на страницу номеров...`);
            setTimeout(() => {
                window.location.href = 'rooms.html';
            }, 1000);
        });
    });
    
    document.querySelectorAll('.booking-actions .btn--secondary').forEach(btn => {
        if (!btn.disabled) {
            btn.addEventListener('click', function() {
                const roomName = this.closest('.booking-card').querySelector('.booking-title').textContent;
                alert(`Отзыв на номер: ${roomName}\nФорма отзыва будет открыта после подключения бэкенда`);
            });
        }
    });
});