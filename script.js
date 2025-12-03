document.addEventListener('DOMContentLoaded', function() {
    // бургер
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navItems = document.querySelectorAll('.nav-item a');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('show');
            
            const spans = this.querySelectorAll('span');
            if (this.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // выкл меню при клике
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navMenu.classList.contains('show')) {
                navMenu.classList.remove('show');
                hamburger.classList.remove('active');
                
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
    
    // анимация
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Анимируем элементы
    document.querySelectorAll('.feature, .btn-book-now, .btn-tournaments').forEach(el => {
        observer.observe(el);
    });
    
    // Плавная анимация при наведении на плашки
    const features = document.querySelectorAll('.feature');
    
    features.forEach(feature => {
        feature.addEventListener('mouseenter', function() {
            // Плавное изменение цвета иконки
            const icon = this.querySelector('.feature-icon');
            icon.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        feature.addEventListener('mouseleave', function() {
            // Плавный возврат к исходному состоянию
            const icon = this.querySelector('.feature-icon');
            icon.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
    
    
    
    // Добавляем стили для анимаций
    const style = document.createElement('style');
    style.textContent = `
        /* Анимация появления элементов */
        .feature, .btn-book-now, .btn-tournaments {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .feature.animate, .btn-book-now.animate, .btn-tournaments.animate {
            opacity: 1;
            transform: translateY(0);
        }
        
        /* Задержки для анимации */
        .feature:nth-child(1) { transition-delay: 0.1s; }
        .feature:nth-child(2) { transition-delay: 0.2s; }
        .feature:nth-child(3) { transition-delay: 0.3s; }
        .feature:nth-child(4) { transition-delay: 0.4s; }
        .btn-book-now { transition-delay: 0.5s; }
        .btn-tournaments { transition-delay: 0.6s; }
        
        /* Мобильное меню */
        @media (max-width: 768px) {
            .nav-menu.show {
                display: flex;
                flex-direction: column;
                position: fixed;
                top: 60px;
                left: 0;
                width: 100%;
                background: rgba(26, 26, 46, 0.98);
                padding: 20px;
                gap: 10px;
                backdrop-filter: blur(20px);
                border-top: 1px solid var(--mirage-border);
                animation: slideDown 0.3s ease;
                z-index: 999;
            }
            
            @keyframes slideDown {
                from {
                    opacity: 0;
                    transform: translateY(-10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .nav-menu.show .nav-item a {
                justify-content: center;
                padding: 15px;
                font-size: 1rem;
                border-radius: 8px;
                background: rgba(42, 42, 62, 0.5);
                border: 1px solid var(--mirage-border);
            }
        }
    `;
    document.head.appendChild(style);
});