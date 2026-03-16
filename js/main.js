/* 
   STUDY GO - JavaScript функционал
   ================================
   
   ДЛЯ РЕДАКТИРОВАНИЯ:
   - Телефон для связи: измените переменную PHONE_NUMBER
   - Email: измените переменную EMAIL
*/

// Конфигурация - меняйте здесь контактные данные
const CONFIG = {
    PHONE_NUMBER: '+99363637976',
    EMAIL: 'info@studygo.tm',
    INSTAGRAM: 'studygo.tm'
};

document.addEventListener('DOMContentLoaded', function () {
    // ==================== НАВИГАЦИЯ ====================
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    // Скролл навигации
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Кнопка "Наверх"
        const scrollTop = document.getElementById('scrollTop');
        if (window.scrollY > 500) {
            scrollTop.classList.add('visible');
        } else {
            scrollTop.classList.remove('visible');
        }
    });

    // Мобильное меню
    mobileToggle.addEventListener('click', function () {
        navMenu.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Закрытие меню при клике на ссылку
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.querySelector('i').classList.remove('fa-times');
            mobileToggle.querySelector('i').classList.add('fa-bars');
        });
    });

    // ==================== ПЕРЕКЛЮЧЕНИЕ ЯЗЫКОВ ====================
    const langButtons = document.querySelectorAll('.lang-btn');
    const currentLang = localStorage.getItem('studygo-lang') || 'ru';

    // Установка начального языка
    setLanguage(currentLang);

    langButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            const lang = this.getAttribute('data-lang');
            setLanguage(lang);
            localStorage.setItem('studygo-lang', lang);
        });
    });

    function setLanguage(lang) {
        // Обновление активной кнопки
        langButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            }
        });

        // Обновление текста
        document.querySelectorAll('[data-ru]').forEach(element => {
            const text = element.getAttribute(`data-${lang}`);
            if (text) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = text;
                } else {
                    element.textContent = text;
                }
            }
        });

        // Обновление select options
        document.querySelectorAll('select option[data-ru]').forEach(option => {
            const text = option.getAttribute(`data-${lang}`);
            if (text) {
                option.textContent = text;
            }
        });
    }

    // ==================== КНОПКА "НАВЕРХ" ====================
    document.getElementById('scrollTop').addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==================== ФОРМА ОБРАТНОЙ СВЯЗИ ====================
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Сбор данных
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value
        };

        // Здесь можно добавить отправку на сервер
        // Пока что просто показываем уведомление
        showNotification('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');

        // Очистка формы
        contactForm.reset();
    });

    // ==================== ПЛАВНАЯ ПРОКРУТКА ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80; // Высота навбара
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==================== АНИМАЦИИ ПРИ СКРОЛЛЕ ====================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Наблюдение за карточками
    document.querySelectorAll('.service-card, .doc-item, .uni-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ==================== УВЕДОМЛЕНИЯ ====================
    function showNotification(message) {
        // Создание элемента уведомления
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #22c55e 0%, #4ade80 100%);
            color: white;
            padding: 20px 30px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(34, 197, 94, 0.3);
            z-index: 10000;
            font-weight: 600;
            animation: slideIn 0.3s ease;
            max-width: 350px;
        `;
        notification.textContent = message;

        // Добавление анимации
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(notification);

        // Автоматическое удаление через 5 секунд
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
    }

    // ==================== ПАРТИКЛЫ (ДЕКОРАТИВНЫЙ ЭФФЕКТ) ====================
    createParticles();

    function createParticles() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 5 + 2}px;
                height: ${Math.random() * 5 + 2}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float ${Math.random() * 10 + 10}s infinite ease-in-out;
                animation-delay: ${Math.random() * 5}s;
            `;
            hero.appendChild(particle);
        }
    }

    // ==================== ВАЛИДАЦИЯ ТЕЛЕФОНА ====================
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function (e) {
            // Разрешаем только цифры, +, -, пробелы и скобки
            this.value = this.value.replace(/[^\d\s\-\+\(\)]/g, '');
        });
    }

    console.log('🎓 StudyGo сайт загружен успешно!');
    console.log('📞 Контактный телефон:', CONFIG.PHONE_NUMBER);
});