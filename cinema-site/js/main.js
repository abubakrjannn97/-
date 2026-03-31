// Данные о фильмах
const movies = [
    {
        id: 1,
        title: "Начало",
        description: "Кобб — талантливый вор, лучший в опасном искусстве извлечения секретов из подсознания во время сна. Его редкий навык делает желанным игроком в мире корпоративного шпионажа.",
        duration: "2ч 28мин",
        genre: "Фантастика",
        rating: "8.8",
        emoji: "🌃"
    },
    {
        id: 2,
        title: "Интерстеллар",
        description: "Когда засуха, пыльные бури и вымирание растений приводят человечество к продовольственному кризису, коллектив исследователей и учёных отправляется сквозь кротовую нору.",
        duration: "2ч 49мин",
        genre: "Фантастика",
        rating: "8.6",
        emoji: "🚀"
    },
    {
        id: 3,
        title: "Тёмный рыцарь",
        description: "Бэтмен поднимает ставки в войне с преступностью. С помощью лейтенанта Джима Гордона и прокурора Харви Дента он намерен очистить улицы от преступности.",
        duration: "2ч 32мин",
        genre: "Боевик",
        rating: "9.0",
        emoji: "🦇"
    },
    {
        id: 4,
        title: "Криминальное чтиво",
        description: "Двое бандитов Винсент Вега и Джулс Винфилд ведут философские беседы в перерыве между разборками и решением проблем с должниками своего босса.",
        duration: "2ч 34мин",
        genre: "Криминал",
        rating: "8.9",
        emoji: "🔫"
    },
    {
        id: 5,
        title: "Властелин колец",
        description: "Хоббит Фродо Бэггинс пускается в опасное путешествие через Средиземье, чтобы уничтожить Кольцо Всевластия и спасти мир от тьмы.",
        duration: "2ч 58мин",
        genre: "Фэнтези",
        rating: "8.8",
        emoji: "💍"
    },
    {
        id: 6,
        title: "Матрица",
        description: "Программист Нео узнаёт, что наш мир — иллюзия, созданная машинами. Он присоединяется к восстанию против машин под руководством Морфеуса.",
        duration: "2ч 16мин",
        genre: "Фантастика",
        rating: "8.7",
        emoji: "💊"
    }
];

// Текущий выбранный фильм
let currentMovie = null;
let selectedSeats = [];
const ticketPrice = 350;

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    renderMovies();
    setupModalListeners();
});

// Рендеринг фильмов
function renderMovies() {
    const container = document.getElementById('movies-container');
    container.innerHTML = '';

    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.innerHTML = `
            <div class="movie-poster">${movie.emoji}</div>
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-meta">
                    <span>⏱ ${movie.duration}</span>
                    <span>⭐ ${movie.rating}</span>
                </div>
                <p class="movie-description">${movie.description}</p>
                <button class="buy-ticket-btn" onclick="openTicketModal(${movie.id})">
                    🎬 Купить билет
                </button>
            </div>
        `;
        container.appendChild(movieCard);
    });
}

// Открытие модального окна
function openTicketModal(movieId) {
    currentMovie = movies.find(m => m.id === movieId);
    if (!currentMovie) return;

    const modal = document.getElementById('ticket-modal');
    const modalTitle = document.getElementById('modal-movie-title');
    modalTitle.textContent = `Покупка билета: ${currentMovie.title}`;
    
    // Генерация мест
    generateSeats();
    
    // Показ модального окна
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Закрытие модального окна
function closeTicketModal() {
    const modal = document.getElementById('ticket-modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    selectedSeats = [];
    updateTicketInfo();
}

// Настройка слушателей модального окна
function setupModalListeners() {
    const closeBtn = document.querySelector('.close');
    const confirmBtn = document.getElementById('confirm-purchase');
    const modal = document.getElementById('ticket-modal');

    closeBtn.addEventListener('click', closeTicketModal);
    
    confirmBtn.addEventListener('click', purchaseTickets);
    
    // Закрытие по клику вне модального окна
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeTicketModal();
        }
    });
}

// Генерация мест
function generateSeats() {
    const container = document.getElementById('seats-container');
    container.innerHTML = '';
    selectedSeats = [];

    const rows = 6;
    const seatsPerRow = 8;

    for (let row = 0; row < rows; row++) {
        for (let seat = 0; seat < seatsPerRow; seat++) {
            const seatBtn = document.createElement('button');
            seatBtn.className = 'seat';
            seatBtn.textContent = `${String.fromCharCode(65 + row)}${seat + 1}`;
            
            // Случайным образом помечаем некоторые места как занятые
            if (Math.random() < 0.3) {
                seatBtn.classList.add('occupied');
                seatBtn.disabled = true;
            } else {
                seatBtn.addEventListener('click', () => toggleSeat(seatBtn));
            }
            
            container.appendChild(seatBtn);
        }
    }
}

// Выбор/снятие выбора места
function toggleSeat(seatBtn) {
    const seatNumber = seatBtn.textContent;
    
    if (seatBtn.classList.contains('selected')) {
        seatBtn.classList.remove('selected');
        selectedSeats = selectedSeats.filter(s => s !== seatNumber);
    } else {
        seatBtn.classList.add('selected');
        selectedSeats.push(seatNumber);
    }
    
    updateTicketInfo();
}

// Обновление информации о билетах
function updateTicketInfo() {
    const countSpan = document.getElementById('selected-count');
    const priceSpan = document.getElementById('total-price');
    
    countSpan.textContent = selectedSeats.length;
    priceSpan.textContent = selectedSeats.length * ticketPrice;
}

// Покупка билетов
function purchaseTickets() {
    if (selectedSeats.length === 0) {
        alert('Пожалуйста, выберите хотя бы одно место!');
        return;
    }

    const message = `Билеты успешно куплены!\n\nФильм: ${currentMovie.title}\nМеста: ${selectedSeats.join(', ')}\nСтоимость: ${selectedSeats.length * ticketPrice} ₽\n\nПриятного просмотра! 🎬`;
    alert(message);
    
    closeTicketModal();
}

// Плавная прокрутка для навигации
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
