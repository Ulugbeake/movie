

const WATCHLIST_KEY = 'cineverse-watchlist';
const USERS_KEY = 'cineverse-users';

document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page;
    initNavigation();
    initGlobalSearch();
    updateWatchlistCount();
    injectYear();

    switch (page) {
        case 'home':
            initHomePage();
            break;
        case 'movies':
            initMoviesPage();
            break;
        case 'movie':
            initMovieDetailsPage();
            break;
        case 'contact':
            initContactForm();
            break;
        case 'register':
            initRegisterForm();
            break;
        default:
            break;
    }
});

function initNavigation() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.primary-nav');
    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            nav.classList.toggle('open');
        });
    }
}

function initGlobalSearch() {
    if (!window.movies) return;
    const overlay = document.getElementById('globalSearch');
    const closeBtn = document.getElementById('globalSearchClose');
    const input = document.getElementById('globalSearchInput');
    const resultsEl = document.getElementById('globalSearchResults');
    const tagsEl = document.getElementById('globalSearchTags');
    if (!overlay || !input || !resultsEl) return;

    const triggers = document.querySelectorAll('[data-search-open]');
    const popularTags = ['Action', 'Sci-Fi', 'Serial', 'Comedy', 'Horror', 'Fantasy'];
    if (tagsEl) {
        tagsEl.innerHTML = popularTags
            .map(tag => `<button type="button" class="chip" data-search-tag="${tag}">${tag}</button>`)
            .join('');
    }

    function openSearch() {
        overlay.classList.add('open');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
        input.value = '';
        renderResults(getTopRated());
        setTimeout(() => input.focus(), 200);
    }

    function closeSearch() {
        overlay.classList.remove('open');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
    }

    function getTopRated() {
        return [...movies].sort((a, b) => b.rating - a.rating).slice(0, 8);
    }

    function filterMovies(query) {
        const q = query.trim().toLowerCase();
        if (!q) return getTopRated();
        return movies.filter(movie => {
            const haystack = [
                movie.title,
                movie.director,
                movie.category,
                movie.genres.join(' '),
            ]
                .join(' ')
                .toLowerCase();
            return haystack.includes(q);
        });
    }

    function renderResults(list) {
        if (!list.length) {
            resultsEl.innerHTML = '<li class="empty">Hech narsa topilmadi. Boshqa so‘z bilan urinib ko‘ring.</li>';
            return;
        }
        resultsEl.innerHTML = list
            .slice(0, 10)
            .map(
                movie => `
                <li>
                    <a href="movie.html?id=${movie.id}">
                        <img src="${movie.poster}" alt="${movie.title} posteri" loading="lazy">
                        <div>
                            <p class="result-title">${movie.title}</p>
                            <p class="result-meta">${movie.category} • ${movie.genres.join(', ')} • ⭐ ${movie.rating.toFixed(
                    1,
                )}</p>
                        </div>
                        <span>${formatRelease(movie.releaseDate)}</span>
                    </a>
                </li>
            `,
            )
            .join('');
    }

    triggers.forEach(btn => btn.addEventListener('click', openSearch));
    closeBtn?.addEventListener('click', closeSearch);
    overlay.addEventListener('click', e => {
        if (e.target === overlay) closeSearch();
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && overlay.classList.contains('open')) {
            closeSearch();
        }
    });

    input.addEventListener('input', e => {
        const list = filterMovies(e.target.value);
        renderResults(list);
    });

    tagsEl?.addEventListener('click', e => {
        const tag = e.target.closest('[data-search-tag]')?.dataset.searchTag;
        if (!tag) return;
        input.value = tag;
        renderResults(filterMovies(tag));
        input.focus();
        input.setSelectionRange(tag.length, tag.length);
    });
}

function injectYear() {
    document.querySelectorAll('[data-year]').forEach(el => {
        el.textContent = new Date().getFullYear();
    });
}

function getWatchlist() {
    try {
        return JSON.parse(localStorage.getItem(WATCHLIST_KEY)) || [];
    } catch {
        return [];
    }
}

function setWatchlist(list) {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(list));
    updateWatchlistCount();
}

function toggleWatchlist(movieId) {
    const list = new Set(getWatchlist());
    if (list.has(movieId)) {
        list.delete(movieId);
        showToast('Watchlistdan olib tashlandi');
    } else {
        list.add(movieId);
        showToast('Watchlistga qo‘shildi');
    }
    setWatchlist([...list]);
}

function updateWatchlistCount() {
    const count = getWatchlist().length;
    document.querySelectorAll('[data-watchlist-count]').forEach(el => {
        el.textContent = count;
    });
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

/* Bosh sahifa: yangi va mashhur kinolarni ko‘rsatish */
function initHomePage() {
    if (!window.movies) return;
    const newMovies = [...movies].slice(-8);
    const popularMovies = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 8);
    renderMovieRow('newMovies', newMovies);
    renderMovieRow('popularMovies', popularMovies);
    const totalSpan = document.querySelector('[data-total-movies]');
    if (totalSpan) totalSpan.textContent = movies.length;
}

function renderMovieRow(containerId, list) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = list.map(movie => createMovieCardHTML(movie, true)).join('');
}

/* Kinolar sahifasi: filtr, qidiruv, sort va lazy yuklash */
function initMoviesPage() {
    if (!window.movies) return;
    const state = {
        filtered: [...movies],
        currentPage: 1,
        pageSize: 20,
        search: '',
        genre: 'all',
        category: 'all',
        sort: 'year-desc',
        watchlistOnly: false
    };

    const grid = document.getElementById('moviesGrid');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const searchInput = document.getElementById('searchInput');
    const genreFilter = document.getElementById('genreFilter');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortSelect = document.getElementById('sortSelect');
    const watchlistOnly = document.getElementById('watchlistOnly');
    const resultsInfo = document.getElementById('resultsInfo');

    populateGenreOptions(genreFilter);
    populateCategoryOptions(categoryFilter);

    function applyFilters() {
        const watchlistSet = new Set(getWatchlist());
        state.filtered = movies.filter(movie => {
            const matchesSearch = movie.title.toLowerCase().includes(state.search.toLowerCase());
            const matchesGenre = state.genre === 'all' || movie.genres.includes(state.genre);
            const matchesCategory = state.category === 'all' || movie.category === state.category;
            const matchesWatchlist = !state.watchlistOnly || watchlistSet.has(movie.id);
            return matchesSearch && matchesGenre && matchesCategory && matchesWatchlist;
        });

        if (state.sort === 'year-desc') state.filtered.sort((a, b) => b.year - a.year);
        if (state.sort === 'year-asc') state.filtered.sort((a, b) => a.year - b.year);
        if (state.sort === 'rating-desc') state.filtered.sort((a, b) => b.rating - a.rating);
        if (state.sort === 'rating-asc') state.filtered.sort((a, b) => a.rating - b.rating);

        state.currentPage = 1;
        renderPage(true);
    }

    function renderPage(reset = false) {
        if (reset) grid.innerHTML = '';
        const end = state.currentPage * state.pageSize;
        const slice = state.filtered.slice(0, end);
        const watchlistSet = new Set(getWatchlist());

        const cards = slice.map(movie => createMovieCardHTML(movie, false, watchlistSet.has(movie.id))).join('');
        grid.innerHTML = reset ? cards : grid.innerHTML + cards;

        attachCardEvents();
        updateResultsInfo(slice.length, state.filtered.length);

        if (!loadMoreBtn) return;
        if (slice.length >= state.filtered.length || state.filtered.length === 0) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'inline-flex';
        }
    }

    function updateResultsInfo(visible, total) {
        if (!resultsInfo) return;
        resultsInfo.textContent = `${visible} / ${total} ta kino ko‘rsatildi`;
    }

    function attachCardEvents() {
        grid.querySelectorAll('[data-watchlist-btn]').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = Number(btn.dataset.id);
                toggleWatchlist(id);
                btn.classList.toggle('active');
                btn.textContent = btn.classList.contains('active') ? 'Saqlangan' : 'Watchlist';
            });
        });
    }

    searchInput?.addEventListener('input', e => {
        state.search = e.target.value;
        applyFilters();
    });

    genreFilter?.addEventListener('change', e => {
        state.genre = e.target.value;
        applyFilters();
    });

    categoryFilter?.addEventListener('change', e => {
        state.category = e.target.value;
        applyFilters();
    });

    sortSelect?.addEventListener('change', e => {
        state.sort = e.target.value;
        applyFilters();
    });

    watchlistOnly?.addEventListener('change', e => {
        state.watchlistOnly = e.target.checked;
        applyFilters();
    });

    loadMoreBtn?.addEventListener('click', () => {
        state.currentPage += 1;
        renderPage();
    });

    applyFilters();
}

function populateGenreOptions(selectEl) {
    if (!selectEl || !window.movies) return;
    const genreSet = new Set();
    movies.forEach(movie => movie.genres.forEach(g => genreSet.add(g)));
    [...genreSet].sort().forEach(genre => {
        const option = document.createElement('option');
        option.value = genre;
        option.textContent = genre;
        selectEl.appendChild(option);
    });
}

function populateCategoryOptions(selectEl) {
    if (!selectEl || !window.movies) return;
    const categorySet = new Set(movies.map(movie => movie.category));
    [...categorySet].sort().forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        selectEl.appendChild(option);
    });
}

function formatRelease(dateStr) {
    if (!dateStr) return 'TBA';
    const date = new Date(dateStr);
    if (Number.isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString('uz-UZ', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
}

function createMovieCardHTML(movie, compact = false, inWatchlist = false) {
    const synopsis = movie.description.slice(0, compact ? 80 : 110) + '...';
    return `
        <article class="movie-card">
            <img src="${movie.poster}" alt="${movie.title} posteri" loading="lazy">
            <div class="movie-meta">
                <span>${movie.year}</span>
                <span>⭐ ${movie.rating.toFixed(1)}</span>
                <span>${movie.duration} daq</span>
            </div>
            <h3>${movie.title}</h3>
            <p>${synopsis}</p>
            <div class="movie-meta">
                <span class="tag">${movie.genres[0]}</span>
                <span class="tag">${movie.category}</span>
                <span>${formatRelease(movie.releaseDate)}</span>
            </div>
            <div class="movie-actions">
                <a class="btn ghost" href="movie.html?id=${movie.id}">Details</a>
                ${compact ? '' : `<button class="btn primary ${inWatchlist ? 'active' : ''}" data-watchlist-btn data-id="${movie.id}">
                    ${inWatchlist ? 'Saqlangan' : 'Watchlist'}
                </button>`}
            </div>
        </article>
    `;
}

/* Kino tafsilotlari sahifasi */
function initMovieDetailsPage() {
    if (!window.movies) return;
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get('id'));
    const movie = movies.find(m => m.id === id);
    const container = document.getElementById('movieDetails');

    if (!movie) {
        container.innerHTML = '<p>Kino topilmadi. <a href="movies.html">Ro‘yxatga qaytish</a></p>';
        return;
    }

    const inWatchlist = new Set(getWatchlist()).has(movie.id);
    container.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title} posteri" loading="lazy">
        <div>
            <p class="eyebrow">Kino tafsilotlari</p>
            <h1>${movie.title}</h1>
            <div class="info-line">
                <span>⭐ ${movie.rating.toFixed(1)}</span>
                <span>${movie.year}</span>
                <span>${movie.duration} daqiqa</span>
            </div>
            <p>${movie.description}</p>
            <p><strong>Janrlar:</strong> ${movie.genres.join(', ')}</p>
            <p><strong>Kategoriya:</strong> ${movie.category}</p>
            <p><strong>Rejissor:</strong> ${movie.director}</p>
            <p><strong>Premyera:</strong> ${formatRelease(movie.releaseDate)}</p>
            <div class="info-line">
                <button class="btn primary" id="watchNowBtn">Watch Now</button>
                <button class="btn ghost" id="watchlistToggle">${inWatchlist ? 'Watchlistdan olib tashlash' : 'Watchlistga qo‘shish'}</button>
                <a class="btn ghost" href="movies.html">Ortga</a>
            </div>
        </div>
    `;

    document.getElementById('watchlistToggle')?.addEventListener('click', () => {
        toggleWatchlist(movie.id);
        initMovieDetailsPage();
    });

    document.getElementById('watchNowBtn')?.addEventListener('click', () => {
        showToast('Stream rejimi tez orada qo‘shiladi 😉');
    });
}

/* Aloqa formasi validatsiyasi */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('contactStatus');
    if (!form || !status) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        const formData = new FormData(form);
        const values = Object.fromEntries(formData.entries());
        const hasEmpty = Object.values(values).some(value => !value.trim());
        const emailValid = /\S+@\S+\.\S+/.test(values.email);

        if (hasEmpty) {
            showStatus(status, 'Iltimos, barcha maydonlarni to‘ldiring.', 'error');
            return;
        }
        if (!emailValid) {
            showStatus(status, 'Email formati noto‘g‘ri.', 'error');
            return;
        }

        form.reset();
        showStatus(status, 'Xabar qabul qilindi! Tez orada javob beramiz.', 'success');
    });
}

/* Ro‘yxatdan o‘tish formasi */
function initRegisterForm() {
    const form = document.getElementById('registerForm');
    const status = document.getElementById('registerStatus');
    if (!form || !status) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        const formData = new FormData(form);
        const values = Object.fromEntries(formData.entries());
        const emailValid = /\S+@\S+\.\S+/.test(values.email);
        const passwordValid = values.password.length >= 8;
        const passwordsMatch = values.password === values.confirm;

        if (!values.name.trim()) {
            showStatus(status, 'Ism kiritilishi shart.', 'error');
            return;
        }
        if (!emailValid) {
            showStatus(status, 'Email formati noto‘g‘ri.', 'error');
            return;
        }
        if (!passwordValid) {
            showStatus(status, 'Parol kamida 8 ta belgidan iborat bo‘lishi kerak.', 'error');
            return;
        }
        if (!passwordsMatch) {
            showStatus(status, 'Parollar mos emas.', 'error');
            return;
        }

        saveUser(values);
        form.reset();
        showStatus(status, 'Tabriklaymiz! Profil yaratildi.', 'success');
    });
}

function saveUser(user) {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    users.push({
        name: user.name.trim(),
        email: user.email.trim(),
        createdAt: new Date().toISOString()
    });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function showStatus(el, message, type) {
    el.textContent = message;
    el.className = `form-status ${type}`;
    el.hidden = false;
}

