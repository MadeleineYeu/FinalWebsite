const GHIBLI_API_URL = 'https://ghibliapi.vercel.app/films';
let films =[];
let currentIndex = -1;

const tvScreen =document.getElementById('tv-screen');
const filmTitle = document.getElementById('film-title');
const filmDescription = document.getElementById('film-description');
const filmDirector= document.getElementById('film-director');
const filmYear = document.getElementById('film-year');
const loadingText = document.getElementById('loading-text');

async function fetchFilms() {
    try {
        const response = await fetch(GHIBLI_API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        films =await response.json(); 
        films = films.filter(film => film.image); 

        loadingText.textContent= 'Ready to Watch?';
        if (films.length> 0) {
            currentIndex = 0;
            displayFilm(films[currentIndex]);
        }
    } catch (error) {
        console.error('Could not fetch films.', error);
        loadingText.textContent = 'Error loading films.';
        filmTitle.textContent='API Error';
        filmDescription.textContent ='Could not load data from the Ghibli API.';
    }
}

function displayFilm(film) {
    tvScreen.style.opacity= '0';
    loadingText.style.display = 'block';
    tvScreen.style.display = 'none';

    setTimeout(() => {
        filmTitle.textContent =film.title;
        filmDescription.textContent= film.description;
        filmDirector.textContent =`Director:${film.director}`;
        filmYear.textContent =`Release Year:${film.release_date}`;
        
        tvScreen.src = film.movie_banner;
        tvScreen.onload = () => {
            loadingText.style.display = 'none';
            tvScreen.style.display= 'block';
            tvScreen.style.opacity = '1';
        };

        tvScreen.onerror = () => {
            console.error(`Image failed to load for: ${film.title}`);
            loadingText.textContent ='Image Missing';
            loadingText.style.display = 'block';
            tvScreen.style.display = 'none';
        };

    }, 500);
}

function nextFilm() {
    if (films.length===0) return;
    currentIndex =(currentIndex+ 1)% films.length;
    displayFilm(films[currentIndex]);
}

function previousFilm() {
    if (films.length=== 0) return;
    currentIndex= (currentIndex -1 +films.length) %films.length;
    displayFilm(films[currentIndex]);
}
fetchFilms();