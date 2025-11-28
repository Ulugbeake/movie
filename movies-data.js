
const genrePool = [
    'Action',
    'Adventure',
    'Drama',
    'Comedy',
    'Sci-Fi',
    'Fantasy',
    'Thriller',
    'Cyberpunk',
    'Space Opera',
    'Techno Thriller',
    'Animation',
    'Superhero'
];

const tonePool = ['Neo', 'Quantum', 'Lazer', 'Orbit', 'Pulse', 'Future', 'Aurora', 'Digital', 'Eclipse', 'Nova'];
const nounPool = ['Horizont', 'Manifest', 'Legion', 'Spektra', 'Genesis', 'Flux', 'Mirage', 'Skylines', 'Protocol', 'Impulse'];
const hookPool = [
    'AI boshqaruvidagi megapolislarda kurash',
    'metaversdagi hayotiy sarguzashtlar',
    'kosmik koloniyalar kelajagi',
    'kvant portallari orqali sayohat',
    'virtual reallikdagi tahdidlar',
    'biomexanik qahramonlar voqeasi',
    'post-apokaliptik dunyo qayta qurilishi',
    'yangi energiya manbai uchun poyga',
    'yulduzlararo diplomatik inqiroz',
    'kiber jinoyatchilarni ta’qib qilish'
];

const highlightPosters = [
    'https://images.unsplash.com/photo-1502139214982-d0ad755818d8?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1453539310170-140de6f42c8c?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1505685296765-3a2736de412f?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1478720568477-2224c5f0d1bfe?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1459259191495-4674e5f69c32?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1466583985723-b741226593cc?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85'
];

const categoryPool = ['Kinofilm', 'Serial', 'Mini-serial', 'Anime', 'Docu'];

const highlightMovies = [
    {
        title: 'Quantum Horizon',
        year: 2024,
        genres: ['Sci-Fi', 'Thriller'],
        rating: 8.7,
        duration: 127,
        description: 'Kvant reaktorlari atrofidagi fitnani fosh etuvchi yosh muhandis va uning kiber jamoasi haqida hikoya.',
        director: 'N. Xudoyberdiyeva',
        category: 'Kinofilm',
        releaseDate: '2024-03-12'
    },
    {
        title: 'Neon Chronicles',
        year: 2023,
        genres: ['Cyberpunk', 'Action'],
        rating: 8.3,
        duration: 118,
        description: 'Megapolisning yorqin neon chiroqlari ostida yashirin missiya va AI nazorati bilan kurash.',
        director: 'J. Rasulov',
        category: 'Kinofilm',
        releaseDate: '2023-11-02'
    },
    {
        title: 'Stardust Rebellion',
        year: 2025,
        genres: ['Space Opera', 'Adventure'],
        rating: 8.9,
        duration: 132,
        description: 'Galaktik federatsiyaga qarshi qo‘zg‘olon qilgan pilotlar haqida epik kosmik voqea.',
        director: 'M. Karimova',
        category: 'Kinofilm',
        releaseDate: '2025-02-18'
    },
    {
        title: 'Aurora Pulse',
        year: 2022,
        genres: ['Sci-Fi', 'Drama'],
        rating: 8.1,
        duration: 110,
        description: 'Qutb yog‘dusi energiyasini boshqaruvchi fizikning shaxsiy inqirozi va kashfiyoti.',
        director: 'F. Valiev',
        category: 'Kinofilm',
        releaseDate: '2022-05-22'
    },
    {
        title: 'Terraformers',
        year: 2024,
        genres: ['Sci-Fi', 'Adventure'],
        rating: 8.5,
        duration: 124,
        description: 'Marsni yashashga moslashtirish missiyasi paytidagi odamiylik va texnologiya qarama-qarshiligi.',
        director: 'S. Odilova',
        category: 'Serial',
        releaseDate: '2024-08-30'
    },
    {
        title: 'Echoes of Tomorrow',
        year: 2021,
        genres: ['Thriller', 'Sci-Fi'],
        rating: 8.0,
        duration: 116,
        description: 'Kelajakdan kelgan signal orqali terror hujumini oldini olishga urinayotgan guruh haqida.',
        director: 'B. Sattorov',
        category: 'Mini-serial',
        releaseDate: '2021-09-14'
    },
    {
        title: 'Metropolis Bloom',
        year: 2023,
        genres: ['Drama', 'Sci-Fi'],
        rating: 7.9,
        duration: 105,
        description: 'Betonga to‘la shaharda bio-laboratoriya orqali tabiatni qayta tiklash rejasi.',
        director: 'L. Nuriddinova',
        category: 'Docu',
        releaseDate: '2023-01-27'
    },
    {
        title: 'Particle Drift',
        year: 2022,
        genres: ['Techno Thriller'],
        rating: 8.2,
        duration: 112,
        description: 'Kvant zarrachalarini boshqaruvchi startapning yoppasiga kuzatuvi va sirlari.',
        director: 'R. Qodirov',
        category: 'Kinofilm',
        releaseDate: '2022-07-07'
    },
    {
        title: 'Solaris Run',
        year: 2025,
        genres: ['Action', 'Sci-Fi'],
        rating: 8.4,
        duration: 121,
        description: 'Quyosh energiyasini o‘g‘irlovchi jinoiy kartelni to‘xtatadigan maxsus bo‘lim.',
        director: 'T. Ganiyeva',
        category: 'Kinofilm',
        releaseDate: '2025-06-10'
    },
    {
        title: 'Gravity Memoir',
        year: 2020,
        genres: ['Fantasy', 'Sci-Fi'],
        rating: 7.8,
        duration: 108,
        description: 'Gravitatsiyani boshqarish qobiliyatiga ega bolakayning o‘sish tarixi.',
        director: 'D. Murodov',
        category: 'Anime',
        releaseDate: '2020-04-04'
    }
];

function generateMovies(total = 500) {
    const moviesArray = [];
    for (let i = 0; i < total; i += 1) {
        const id = i + 1;

        if (i < highlightMovies.length) {
            const poster = highlightPosters[i] || `https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=85`;
            moviesArray.push({
                id,
                ...highlightMovies[i],
                poster
            });
            continue;
        }

        const adjective = tonePool[i % tonePool.length];
        const noun = nounPool[i % nounPool.length];
        const hook = hookPool[i % hookPool.length];
        const primaryGenre = genrePool[i % genrePool.length];
        const secondaryGenre = genrePool[(i + 5) % genrePool.length];
        const category = categoryPool[i % categoryPool.length];
        const year = 2000 + ((i * 3) % 26); // 2000-2025 oralig‘i
        const rating = Number((6 + ((i % 12) * 0.25)).toFixed(1));
        const duration = 100 + (i % 45);
        const releaseMonth = ((i % 12) + 1).toString().padStart(2, '0');
        const releaseDay = ((i % 28) + 1).toString().padStart(2, '0');
        const releaseDate = `${year}-${releaseMonth}-${releaseDay}`;

        moviesArray.push({
            id,
            title: `${adjective} ${noun} ${id}`,
            year,
            genres: [primaryGenre, secondaryGenre],
            rating: rating > 9.3 ? 9.3 : rating,
            poster: `https://picsum.photos/seed/cineverse-${id}/600/900`,
            duration,
            category,
            releaseDate,
            description: `${adjective} ${noun} ${id} hikoyasida ${hook} aks etgan bo‘lib, zamonaviy effektlar va fantastik atmosfera bilan ajralib turadi.`,
            director: `Rejissor ${String.fromCharCode(65 + (i % 26))}.${String.fromCharCode(65 + ((i + 7) % 26))}`
        });
    }
    return moviesArray;
}

const movies = generateMovies();

if (typeof window !== 'undefined') {
    window.movies = movies;
}

