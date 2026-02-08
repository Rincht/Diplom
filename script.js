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


// Функция для аккордеона компьютеров
function initComputersAccordion() {
    const computerItems = document.querySelectorAll('.computer-item');
    const animationDelay = 300; // Задержка для плавной анимации
    
    // Устанавливаем первый элемент активным по умолчанию
    if (computerItems.length > 0) {
        setTimeout(() => {
            computerItems[0].classList.add('active');
            animateComputerDetails(computerItems[0]);
        }, 500);
    }
    
    computerItems.forEach(item => {
        const header = item.querySelector('.computer-header');
        const toggle = item.querySelector('.computer-toggle i');
        
        header.addEventListener('click', () => {
            // Если элемент уже активен, просто закрываем его
            if (item.classList.contains('active')) {
                closeComputerItem(item, toggle);
                return;
            }
            
            // Закрываем все остальные элементы
            computerItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    closeComputerItem(otherItem, otherItem.querySelector('.computer-toggle i'));
                }
            });
            
            // Открываем текущий элемент с задержкой
            setTimeout(() => {
                openComputerItem(item, toggle);
            }, 100);
        });
    });
    
    // Функция открытия элемента
    function openComputerItem(item, toggle) {
        item.classList.add('active');
        toggle.style.transform = 'rotate(180deg)';
        
        // Анимация элементов внутри
        animateComputerDetails(item);
        
        // Плавная прокрутка к элементу если он не полностью виден
        const rect = item.getBoundingClientRect();
        if (rect.top < 100 || rect.bottom > window.innerHeight - 100) {
            item.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
    
    // Функция закрытия элемента
    function closeComputerItem(item, toggle) {
        item.classList.remove('active');
        toggle.style.transform = 'rotate(0deg)';
        
        // Сбрасываем анимации внутренних элементов
        resetComputerAnimations(item);
    }
    
    // Анимация деталей компьютера
    function animateComputerDetails(item) {
        if (!item.classList.contains('active')) return;
        
        const detailsGrid = item.querySelector('.details-grid');
        const performanceIndicators = item.querySelector('.performance-indicators');
        const computerActions = item.querySelector('.computer-actions');
        
        if (detailsGrid) {
            detailsGrid.style.animation = 'none';
            setTimeout(() => {
                detailsGrid.style.animation = 'fadeInUp 0.6s ease-out forwards';
                detailsGrid.style.opacity = '1';
            }, 10);
        }
        
        if (performanceIndicators) {
            setTimeout(() => {
                performanceIndicators.style.animation = 'none';
                setTimeout(() => {
                    performanceIndicators.style.animation = 'fadeInUp 0.6s ease-out forwards';
                    performanceIndicators.style.opacity = '1';
                }, 10);
                
                // Анимация прогресс-баров
                const performanceBars = item.querySelectorAll('.performance-fill');
                performanceBars.forEach((bar, index) => {
                    bar.style.animation = 'none';
                    setTimeout(() => {
                        bar.style.animation = `fillBar 1.2s ease-out forwards`;
                        bar.style.animationDelay = `${index * 0.1}s`;
                    }, 100);
                });
            }, 200);
        }
        
        if (computerActions) {
            setTimeout(() => {
                computerActions.style.animation = 'none';
                setTimeout(() => {
                    computerActions.style.animation = 'fadeInUp 0.6s ease-out forwards';
                    computerActions.style.opacity = '1';
                }, 10);
            }, 400);
        }
    }
    
    // Сброс анимаций
    function resetComputerAnimations(item) {
        const animatables = item.querySelectorAll('.details-grid, .performance-indicators, .computer-actions, .performance-fill');
        animatables.forEach(el => {
            el.style.animation = 'none';
            el.style.opacity = '0';
        });
    }
    
    // Анимация при загрузке страницы
    setTimeout(() => {
        document.querySelectorAll('.computer-item').forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
            
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 100 + (index * 100));
        });
    }, 300);
}

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация бургер-меню (ваш существующий код)
    // ... ваш существующий код бургера ...
    
    // Инициализация аккордеона компьютеров
    initComputersAccordion();
    
    // Добавляем анимацию при скролле
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                
                // Анимация для заголовков внутри секции
                const title = entry.target.querySelector('.section-title');
                const subtitle = entry.target.querySelector('.section-subtitle');
                
                if (title) {
                    title.style.opacity = '0';
                    title.style.transform = 'translateY(20px)';
                    title.style.transition = 'opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s';
                    
                    setTimeout(() => {
                        title.style.opacity = '1';
                        title.style.transform = 'translateY(0)';
                    }, 300);
                }
                
                if (subtitle) {
                    subtitle.style.opacity = '0';
                    subtitle.style.transform = 'translateY(20px)';
                    subtitle.style.transition = 'opacity 0.6s ease 0.4s, transform 0.6s ease 0.4s';
                    
                    setTimeout(() => {
                        subtitle.style.opacity = '1';
                        subtitle.style.transform = 'translateY(0)';
                    }, 500);
                }
            }
        });
    }, observerOptions);
    
    // Наблюдаем за секцией компьютеров
    const computersSection = document.querySelector('.computers-section');
    if (computersSection) {
        sectionObserver.observe(computersSection);
    }
});

// Добавляем CSS для анимаций при скролле
const accordionStyles = document.createElement('style');
accordionStyles.textContent = `
    .computers-section.in-view {
        animation: sectionFadeIn 0.8s ease-out forwards;
    }
    
    @keyframes sectionFadeIn {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .computer-item {
        opacity: 0;
        transform: translateY(20px);
    }
    
    .computer-item:nth-child(1) { transition-delay: 0.1s; }
    .computer-item:nth-child(2) { transition-delay: 0.2s; }
    .computer-item:nth-child(3) { transition-delay: 0.3s; }
`;
document.head.appendChild(accordionStyles);