
    // Simple room functionality
    document.addEventListener('DOMContentLoaded', function() {
        // Book buttons
        document.querySelectorAll('.room-card__actions .btn--primary').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const roomName = this.closest('.room-card').querySelector('.room-card__title').textContent;
                alert(`Бронирование номера: ${roomName}\nФорма бронирования будет доступна после подключения бэкенда`);
            });
        });
        
        // Details buttons
        document.querySelectorAll('.room-card__actions .btn--secondary').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const roomName = this.closest('.room-card').querySelector('.room-card__title').textContent;
                alert(`Подробная информация о номере: ${roomName}\nДетальная страница будет доступна после подключения бэкенда`);
            });
        });
        
        // Filter button
        document.querySelector('.filter-submit').addEventListener('click', function(e) {
            e.preventDefault();
            alert('Поиск номеров выполнен! При подключении бэкенда будет реальная проверка доступности.');
        });
        
        // Room sliders
        document.querySelectorAll('.room-card').forEach(roomCard => {
            const slides = roomCard.querySelectorAll('.room-slide');
            const dots = roomCard.querySelectorAll('.slider-dot');
            const prevBtn = roomCard.querySelector('.slider-prev');
            const nextBtn = roomCard.querySelector('.slider-next');
            
            let currentSlide = 0;
            
            function showSlide(n) {
                slides.forEach(slide => slide.classList.remove('room-slide--active'));
                dots.forEach(dot => dot.classList.remove('slider-dot--active'));
                
                currentSlide = (n + slides.length) % slides.length;
                
                slides[currentSlide].classList.add('room-slide--active');
                dots[currentSlide].classList.add('slider-dot--active');
            }
            
            if (prevBtn && nextBtn) {
                prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
                nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
            }
            
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => showSlide(index));
            });
        });
    });
