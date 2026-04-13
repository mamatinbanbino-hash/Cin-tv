const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiJ...'; // Mets ton token complet ici
const IMG_PATH = 'https://image.tmdb.org/t/p/w500';

async function fetchMovies(query = '') {
    const url = query 
        ? `https://api.themoviedb.org/3/search/movie?query=${query}&language=fr-FR`
        : `https://api.themoviedb.org/3/movie/popular?language=fr-FR`;

    const response = await fetch(url, {
        headers: { Authorization: `Bearer ${ACCESS_TOKEN}` }
    });
    const data = await response.json();
    displayMovies(data.results);
}

function displayMovies(movies) {
    const grid = document.getElementById('movie-grid');
    grid.innerHTML = movies.map(m => `
        <div class="movie-card" onclick="playMovie(${m.id})">
            <img src="${IMG_PATH + m.poster_path}" alt="${m.title}">
            <p>${m.title}</p>
        </div>
    `).join('');
}

function playMovie(id) {
    const container = document.getElementById('video-container');
    // On utilise un service d'embed (exemple) pour le streaming gratuit
    // On ajoute 'sandbox' pour bloquer les pubs du lecteur tiers
    container.innerHTML = `
        <iframe src="https://vidsrc.to/embed/movie/${id}" 
                sandbox="allow-forms allow-pointer-lock allow-same-origin allow-scripts" 
                allowfullscreen></iframe>`;
    document.getElementById('player-modal').classList.remove('hidden');
}

// Recherche en temps réel
document.getElementById('search').addEventListener('input', (e) => {
    if(e.target.value.length > 2) fetchMovies(e.target.value);
});

fetchMovies(); // Chargement initial
