// ==========================================
// 1. Збереження системної інформації в localStorage
// ==========================================
const browserInfo = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language
};

// Зберігаємо в localStorage (перетворюємо в рядок)
localStorage.setItem('systemInfo', JSON.stringify(browserInfo));

// Відображаємо в футері
const footer = document.querySelector('footer p');
const savedInfo = JSON.parse(localStorage.getItem('systemInfo'));
if (footer && savedInfo) {
    footer.innerHTML += `<br><small style="color: #999; font-size: 10px;">ОС: ${savedInfo.platform} | Браузер: ${savedInfo.userAgent.substring(0, 50)}...</small>`;
}

// ==========================================
// 2. Отримання коментарів з JSONPlaceholder
// ==========================================
// ВАЖЛИВО: Замінити "1" на свій номер варіанта (порядковий номер у журналі)
const variantNumber = 1; 
const commentsContainer = document.createElement('section');
commentsContainer.className = 'cv-section';
commentsContainer.innerHTML = '<h2>Відгуки роботодавців</h2><div id="comments-list">Завантаження...</div>';

// Додаємо блок коментарів перед футером
const main = document.querySelector('main');
if (main) {
    main.appendChild(commentsContainer);
}

fetch(`https://jsonplaceholder.typicode.com/posts/${variantNumber}/comments`)
    .then(response => response.json())
    .then(comments => {
        const list = document.getElementById('comments-list');
        list.innerHTML = ''; // Очищаємо напис "Завантаження"
        
        comments.forEach(comment => {
            const div = document.createElement('div');
            div.style.marginBottom = '15px';
            div.style.padding = '10px';
            div.style.background = '#f9f9f9';
            div.style.borderLeft = '4px solid #0056b3';
            div.innerHTML = `<strong>${comment.name}</strong> (${comment.email})<br><p>${comment.body}</p>`;
            list.appendChild(div);
        });
    })
    .catch(err => console.error("Помилка завантаження коментарів:", err));

// ==========================================
// 3. Модальне вікно через 1 хвилину
// ==========================================
const modal = document.getElementById('contact-modal');
const closeModalBtn = document.getElementById('close-modal');

// Відкриваємо через 60000 мс (1 хвилина)
setTimeout(() => {
    if (modal) modal.style.display = 'flex';
}, 60000);

// Закриваємо по кнопці
if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}

// ==========================================
// 4. Денна/Нічна тема
// ==========================================
const themeBtn = document.getElementById('theme-toggle');
let isDarkMode = false;

// Функція для застосування теми
function applyTheme(isDark) {
    if (isDark) {
        document.body.style.backgroundColor = '#1a202c';
        document.body.style.color = '#e2e8f0';
        document.querySelectorAll('.cv-section').forEach(el => el.style.backgroundColor = '#2d3748');
        document.querySelectorAll('h2, h3').forEach(el => el.style.color = '#63b3ed');
        document.querySelectorAll('header').forEach(el => el.style.backgroundColor = '#2d3748');
    } else {
        // Повертаємо стандартні стилі (які є в styles.css)
        document.body.style.backgroundColor = '';
        document.body.style.color = '';
        document.querySelectorAll('.cv-section').forEach(el => el.style.backgroundColor = '');
        document.querySelectorAll('h2, h3').forEach(el => el.style.color = '');
        document.querySelectorAll('header').forEach(el => el.style.backgroundColor = '');
    }
}

// Перевіряємо час при завантаженні
const currentHour = new Date().getHours();
if (currentHour < 7 || currentHour >= 21) {
    isDarkMode = true;
    applyTheme(true);
}

// Ручне перемикання
if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        isDarkMode = !isDarkMode;
        applyTheme(isDarkMode);
    });
}
// Функція для застосування теми
function applyTheme(isDark) {
    const header = document.querySelector('header');
    const cvSections = document.querySelectorAll('.cv-section');
    const commentCards = document.querySelectorAll('#comments-list > div'); // Знаходимо картки коментарів

    if (isDark) {
        document.body.style.backgroundColor = '#1a202c';
        document.body.style.color = '#e2e8f0';
        
        // Хедер
        if (header) {
            header.style.backgroundColor = '#2d3748';
        }
        // Заголовок h1 в хедері (щоб було видно ім'я)
        const h1 = header.querySelector('h1');
        if (h1) h1.style.color = '#ffffff';

        // Секції
        cvSections.forEach(el => {
            el.style.backgroundColor = '#2d3748';
            el.style.borderColor = '#4a5568';
        });
        document.querySelectorAll('h2, h3').forEach(el => el.style.color = '#63b3ed');

        // Відгуки (коментарі)
        commentCards.forEach(el => {
            el.style.backgroundColor = '#4a5568';
            el.style.color = '#e2e8f0';
            el.style.borderLeftColor = '#63b3ed';
        });

    } else {
        // Повертаємо стандартні стилі (світла тема)
        document.body.style.backgroundColor = '';
        document.body.style.color = '';
        
        if (header) {
            header.style.backgroundColor = '#eef2f5'; // Колір з нашого HTML
        }
        const h1 = header.querySelector('h1');
        if (h1) h1.style.color = ''; // Повертаємо стандартний колір

        cvSections.forEach(el => {
            el.style.backgroundColor = '';
            el.style.borderColor = '';
        });
        document.querySelectorAll('h2, h3').forEach(el => el.style.color = '');

        commentCards.forEach(el => {
            el.style.backgroundColor = '#f9f9f9'; // Колір зі скрипта генерації коментарів
            el.style.color = '';
            el.style.borderLeftColor = '#0056b3';
        });
    }
}