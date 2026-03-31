// ===== CINEMA WEBSITE JAVASCRIPT =====

// ===== CONSTANTS =====
const BASE_TICKET_PRICE = 500;

// ===== MOVIES DATA =====
const movies = [
  {
    id: 1,
    title: "Дюна: Часть Вторая",
    genre: "Фантастика",
    duration: "166 мин",
    rating: "8.6",
    year: 2024,
    badge: "now",
    badgeText: "В прокате",
    description: "Пол Атрейдес объединяется с Чани и фрименами, начиная войну против тех, кто уничтожил его семью.",
    times: ["10:00", "13:30", "17:00", "20:30"],
    poster: "img/poster1.jpg"
  },
  {
    id: 2,
    title: "Оппенгеймер",
    genre: "Биография",
    duration: "180 мин",
    rating: "8.9",
    year: 2023,
    badge: "now",
    badgeText: "В прокате",
    description: "История американского физика-теоретика Дж. Роберта Оппенгеймера, создавшего первую атомную бомбу.",
    times: ["11:00", "15:00", "19:30"],
    poster: "img/poster2.jpg"
  },
  {
    id: 3,
    title: "Мастер и Маргарита",
    genre: "Драма",
    duration: "157 мин",
    rating: "7.8",
    year: 2024,
    badge: "new",
    badgeText: "Новинка",
    description: "Экранизация культового романа Михаила Булгакова о визите дьявола в Москву 30-х годов.",
    times: ["12:00", "16:00", "19:00", "22:00"],
    poster: "img/poster3.jpg"
  },
  {
    id: 4,
    title: "Чужой: Ромул",
    genre: "Ужасы",
    duration: "119 мин",
    rating: "7.4",
    year: 2024,
    badge: "now",
    badgeText: "В прокате",
    description: "Группа молодых колонистов сталкивается с ксеноморфами на заброшенной космической станции.",
    times: ["14:00", "17:30", "21:00"],
    poster: "img/poster4.jpg"
  },
  {
    id: 5,
    title: "Внутри моего разума",
    genre: "Анимация",
    duration: "100 мин",
    rating: "8.1",
    year: 2024,
    badge: "new",
    badgeText: "Новинка",
    description: "Новое приключение Райли и её эмоций, теперь в подростковом возрасте с новыми чувствами.",
    times: ["09:30", "12:30", "15:30", "18:00"],
    poster: "img/poster5.jpg"
  },
  {
    id: 6,
    title: "Гладиатор 2",
    genre: "Боевик",
    duration: "148 мин",
    rating: "7.2",
    year: 2024,
    badge: "soon",
    badgeText: "Скоро",
    description: "Продолжение легендарного эпика Ридли Скотта о борьбе за власть и свободу в Риме.",
    times: ["13:00", "17:00", "21:30"],
    poster: "img/poster6.jpg"
  },
  {
    id: 7,
    title: "Кунг-фу Панда 4",
    genre: "Анимация",
    duration: "94 мин",
    rating: "6.8",
    year: 2024,
    badge: "now",
    badgeText: "В прокате",
    description: "По снова встаёт на защиту долины Мира от нового загадочного врага — Хамелеона.",
    times: ["10:30", "13:00", "16:30"],
    poster: "img/poster7.jpg"
  },
  {
    id: 8,
    title: "Субстанция",
    genre: "Триллер",
    duration: "141 мин",
    rating: "7.5",
    year: 2024,
    badge: "now",
    badgeText: "В прокате",
    description: "Звезда аэробики использует загадочное вещество, чтобы создать молодую версию себя.",
    times: ["14:30", "18:00", "22:30"],
    poster: "img/poster8.jpg"
  }
];

// ===== GENERATE POSTER PLACEHOLDERS =====
const posterColors = [
  ['#1a0a2e', '#0a1a4e'],
  ['#1a1a0a', '#2e1a00'],
  ['#0a1a0a', '#1a3a0a'],
  ['#2e0a0a', '#1a0000'],
  ['#0a2e2e', '#001a3a'],
  ['#2e1a0a', '#1a0a00'],
  ['#0a0a2e', '#001a1a'],
  ['#2e0a2e', '#1a001a'],
];
const posterEmojis = ['🎬', '🎥', '🎭', '👽', '🧠', '⚔️', '🐼', '💉'];
const posterTitles = movies.map(m => m.title);

function createPosterPlaceholder(idx) {
  const [c1, c2] = posterColors[idx % posterColors.length];
  const emoji = posterEmojis[idx % posterEmojis.length];
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:${c1}"/><stop offset="100%" style="stop-color:${c2}"/></linearGradient></defs><rect width="300" height="450" fill="url(#g)"/><text x="150" y="200" text-anchor="middle" font-size="80" fill="rgba(255,255,255,0.6)">${emoji}</text><text x="150" y="260" text-anchor="middle" font-size="14" fill="rgba(255,255,255,0.4)" font-family="Arial">КИНОТЕАТР</text></svg>`)}`;
}

// ===== RENDER MOVIE CARDS =====
function renderMovieCards(container, movieList, limit) {
  if (!container) return;
  const list = limit ? movieList.slice(0, limit) : movieList;
  container.innerHTML = list.map((movie, idx) => {
    const realIdx = movieList.indexOf(movie);
    const src = createPosterPlaceholder(realIdx);
    return `
    <div class="col-6 col-md-4 col-lg-3 mb-4">
      <div class="movie-card" onclick="openBookingModal(${movie.id})">
        <div class="movie-poster">
          <img src="${src}" alt="${movie.title}" loading="lazy">
          <div class="movie-badge ${movie.badge}">${movie.badgeText}</div>
          <div class="movie-rating">⭐ ${movie.rating}</div>
          <div class="movie-poster-overlay">
            <button class="play-btn">▶</button>
            <button class="overlay-btn" onclick="event.stopPropagation(); openBookingModal(${movie.id})">Купить билет</button>
          </div>
        </div>
        <div class="movie-info">
          <h5>${movie.title}</h5>
          <div class="movie-genre">${movie.genre}</div>
          <div class="movie-meta-info">
            <span>${movie.year}</span>
            <span>${movie.duration}</span>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ===== BOOKING MODAL =====
function openBookingModal(movieId) {
  const movie = movies.find(m => m.id === movieId);
  if (!movie) return;

  document.getElementById('modal-movie-title').textContent = movie.title;
  document.getElementById('modal-movie-genre').textContent = movie.genre + ' • ' + movie.duration;

  // Time selection
  const timeContainer = document.getElementById('modal-times');
  if (timeContainer) {
    timeContainer.innerHTML = movie.times.map(t =>
      `<button class="time-slot" onclick="selectTime(this)">${t}</button>`
    ).join('');
  }

  // Generate seats
  renderSeats();

  const modal = new bootstrap.Modal(document.getElementById('bookingModal'));
  modal.show();
}

function selectTime(btn) {
  document.querySelectorAll('.time-slot').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  btn.style.background = 'var(--primary)';
  btn.style.color = 'white';
}

function renderSeats() {
  const grid = document.getElementById('seat-grid');
  if (!grid) return;

  const rows = 6;
  const cols = 10;
  let html = '';

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const seatNum = r * cols + c + 1;
      const rand = Math.random();
      let cls = 'available';
      if (rand < 0.2) cls = 'taken';
      else if (r === 0 && rand < 0.6) cls = 'vip';
      html += `<button class="seat ${cls}" title="Ряд ${r+1}, Место ${c+1}" onclick="toggleSeat(this)">${seatNum}</button>`;
    }
  }
  grid.innerHTML = html;
}

let selectedSeats = [];
function toggleSeat(btn) {
  if (btn.classList.contains('taken')) return;
  btn.classList.toggle('selected');
  updateBookingSummary();
}

function updateBookingSummary() {
  const seats = document.querySelectorAll('.seat.selected');
  const count = seats.length;
  const price = document.getElementById('ticket-price');
  const countEl = document.getElementById('selected-count');
  if (price) price.textContent = (count * BASE_TICKET_PRICE) + ' сум';
  if (countEl) countEl.textContent = count + (count === 1 ? ' билет' : count < 5 ? ' билета' : ' билетов');
}

function confirmBooking() {
  const seats = document.querySelectorAll('.seat.selected');
  if (seats.length === 0) {
    showToast('Выберите хотя бы одно место!', 'error');
    return;
  }
  const modal = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
  if (modal) modal.hide();
  showToast(`Бронирование подтверждено! Куплено ${seats.length} ${seats.length === 1 ? 'билет' : 'билета'}`, 'success');
}

// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'info') {
  const container = document.querySelector('.toast-container') || createToastContainer();
  const toast = document.createElement('div');
  toast.className = `cinema-toast ${type}`;
  toast.innerHTML = `<div style="display:flex;align-items:center;gap:10px">
    <span>${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
    <span>${message}</span>
  </div>`;
  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

function createToastContainer() {
  const div = document.createElement('div');
  div.className = 'toast-container';
  document.body.appendChild(div);
  return div;
}

// ===== SEARCH / FILTER =====
function filterMovies(query, genre) {
  return movies.filter(m => {
    const matchQuery = !query || m.title.toLowerCase().includes(query.toLowerCase()) ||
      m.genre.toLowerCase().includes(query.toLowerCase());
    const matchGenre = !genre || genre === 'all' || m.genre === genre;
    return matchQuery && matchGenre;
  });
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.stat-number[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const increment = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current.toLocaleString('ru') + suffix;
    }, 25);
  });
}

// ===== INTERSECTION OBSERVER FOR COUNTERS =====
function initCounterObserver() {
  const statsSection = document.querySelector('.stats-section');
  if (!statsSection) return;

  let animated = false;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statsSection);
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.movie-card, .feature-card, .testimonial-card, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

// ===== PAGE: INDEX =====
function initIndexPage() {
  const nowContainer = document.getElementById('now-movies');
  const soonContainer = document.getElementById('soon-movies');

  if (nowContainer) {
    renderMovieCards(nowContainer, movies.filter(m => m.badge === 'now' || m.badge === 'new'), 4);
  }
  if (soonContainer) {
    renderMovieCards(soonContainer, movies.filter(m => m.badge === 'soon'), 4);
  }
}

// ===== PAGE: MOVIES =====
function initMoviesPage() {
  const container = document.getElementById('all-movies');
  const searchInput = document.getElementById('movie-search');
  const genreBtns = document.querySelectorAll('.genre-btn');
  let currentGenre = 'all';
  let currentQuery = '';

  function refresh() {
    renderMovieCards(container, filterMovies(currentQuery, currentGenre));
    setTimeout(initScrollReveal, 50);
  }

  if (container) {
    renderMovieCards(container, movies);
    setTimeout(initScrollReveal, 50);
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentQuery = e.target.value;
      refresh();
    });
  }

  genreBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      genreBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentGenre = btn.dataset.genre;
      refresh();
    });
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;

  if (page === 'index') initIndexPage();
  if (page === 'movies') initMoviesPage();

  initCounterObserver();
  initScrollReveal();

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
