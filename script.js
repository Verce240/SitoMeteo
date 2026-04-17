/* ===========================
   WEATHER APP - JAVASCRIPT
   =========================== */

// Configurazione API
const API_KEY = '0efa94d0e7fbea820b6f4246ac44508c'; // Chiave API gratuita OpenWeather
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Elementi DOM
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const weatherContainer = document.getElementById('weatherContainer');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');

// Elementi meteo
const cityName = document.getElementById('cityName');
const currentDate = document.getElementById('currentDate');
const temperature = document.getElementById('temperature');
const weatherDescription = document.getElementById('weatherDescription');
const weatherIcon = document.getElementById('weatherIcon');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const visibility = document.getElementById('visibility');
const hourlyForecast = document.getElementById('hourlyForecast');

// Coordinate
let longitude;
let latitude;

// Robe mappa
let map = null;
let weatherLayer = null;
let marker = null;

// Mappa delle icone meteo
const weatherIconMap = {
    '01d': '☀️', // sole
    '01n': '🌙', // luna
    '02d': '⛅', // poche nuvole giorno
    '02n': '🌙', // poche nuvole notte
    '03d': '☁️', // nuvoloso giorno
    '03n': '☁️', // nuvoloso notte
    '04d': '☁️', // molto nuvoloso
    '04n': '☁️', // molto nuvoloso
    '09d': '🌧️', // pioggia leggera
    '09n': '🌧️', // pioggia leggera
    '10d': '🌧️', // pioggia
    '10n': '🌧️', // pioggia
    '11d': '⛈️', // temporale
    '11n': '⛈️', // temporale
    '13d': '❄️', // neve
    '13n': '❄️', // neve
    '50d': '🌫️', // nebbia
    '50n': '🌫️'  // nebbia
};

// URL delle icone OpenWeather
const weatherIconURL = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
};

// ===========================
// EVENT LISTENERS
// ===========================

searchBtn.addEventListener('click', () => {
    const city = searchInput.value.trim();
    if (city) {
        searchWeather(city);
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = searchInput.value.trim();
        if (city) {
            searchWeather(city);
        }
    }
});

// ===========================
// FUNZIONI PRINCIPALI
// ===========================

/**
 * Ricerca il meteo per una città
 */
async function searchWeather(city) {
    try {
        clearError();
        showLoading(true);

        // Ottieni le coordinate della città
        const geoResponse = await fetch(
            `${API_BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric&lang=it`
        );

        if (!geoResponse.ok) {
            throw new Error('Città non trovata');
        }

        const geoData = await geoResponse.json();
        const { lat, lon } = geoData.coord;

        // Ottieni il meteo attuale e le previsioni
        const weatherResponse = await fetch(
            `${API_BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=it`
        );

        console.log(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=0efa94d0e7fbea820b6f4246ac44508c&units=metric&lang=it`)

        const forecastResponse = await fetch(
            `${API_BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=it`
        );

        if (!weatherResponse.ok || !forecastResponse.ok) {
            throw new Error('Errore nel caricamento dei dati');
        }

        const weatherData = await weatherResponse.json();
        const forecastData = await forecastResponse.json();

        displayWeather(weatherData);
        displayForecast(forecastData);

        // aggiorna anche la mappa quando si cerca una città
        loadRadarMap(lat, lon);

        showLoading(false);
        weatherContainer.classList.remove('hidden');

    } catch (error) {
        showLoading(false);
        showError(error.message);
        weatherContainer.classList.add('hidden');
    }
}

/**
 * Visualizza i dati meteo attuali
 */
function displayWeather(data) {
    const { main, weather, wind, clouds, sys, visibility: vis, name } = data;

    // Città e data
    cityName.textContent = `${name}, ${data.sys.country}`;
    currentDate.textContent = new Date().toLocaleDateString('it-IT', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    // Temperatura
    temperature.textContent = Math.round(main.temp);

    // Descrizione meteo
    const description = weather[0].description;
    weatherDescription.textContent = description.charAt(0).toUpperCase() + description.slice(1);

    // Icona meteo
    const iconCode = weather[0].icon;
    weatherIcon.src = weatherIconURL(iconCode);
    weatherIcon.alt = description;

    // Dettagli meteo
    humidity.textContent = `${main.humidity}%`;
    windSpeed.textContent = `${Math.round(wind.speed * 3.6)} km/h`;
    pressure.textContent = `${main.pressure} hPa`;
    visibility.textContent = `${(vis / 1000).toFixed(1)} km`;
}

/**
 * Visualizza le previsioni orarie
 */
function displayForecast(data) {
    hourlyForecast.innerHTML = '';

    // Prendi le prossime 5 previsioni (ogni 3 ore)
    const forecasts = data.list.slice(0, 5);

    forecasts.forEach((forecast) => {
        const time = new Date(forecast.dt * 1000);
        const hour = time.getHours().toString().padStart(2, '0') + ':00';
        const temp = Math.round(forecast.main.temp);
        const icon = forecast.weather[0].icon;
        const description = forecast.weather[0].description;

        const forecastItem = document.createElement('div');
        forecastItem.className = 'forecast-item';
        forecastItem.innerHTML = `
            <div class="forecast-time">${hour}</div>
            <img src="${weatherIconURL(icon)}" alt="${description}" class="forecast-icon">
            <div class="forecast-temp">${temp}°</div>
            <div class="forecast-description">${description}</div>
        `;

        hourlyForecast.appendChild(forecastItem);
    });
}

// ===========================
// FUNZIONI UTILITY
// ===========================

/**
 * Mostra/nasconde il loading spinner
 */
function showLoading(show) {
    if (show) {
        loadingSpinner.classList.remove('hidden');
    } else {
        loadingSpinner.classList.add('hidden');
    }
}

/**
 * Mostra un messaggio di errore
 */
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
}

/**
 * Pulisce il messaggio di errore
 */
function clearError() {
    errorMessage.textContent = '';
    errorMessage.style.display = 'none';
}

// ===========================
// INIZIALIZZAZIONE
// ===========================

// Carica il meteo di una città di default all'avvio
window.addEventListener('load', async () => {

    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(async function(position) {

            latitude = position.coords.latitude;
            longitude = position.coords.longitude;

            const city = await inverseGeolocation(latitude, longitude);

            await searchWeather(city);
            loadRadarMap(latitude, longitude);

        }, function(error) {
            console.error("Errore:", error.message);
        });
    } else {
        console.log("Geolocalizzazione non supportata");
    }
});

// Inverse Geolocation
async function inverseGeolocation(latitude, longitude) {
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=it`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        return data.locality;

    } catch (error) {
        console.error("Errore:", error);
        return null;
    }
}

// Radar Map

function loadRadarMap(lat, lon) {
    // crea la mappa solo la prima volta
    if (!map) {

        map = L.map('weatherMap', {
            zoomControl: true
        }).setView([lat, lon], 6);

        // base map
        L.tileLayer(
            'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
            {
                maxZoom: 19,
                attribution: '© OpenStreetMap'
            }
        ).addTo(map);

        // FIX IMPORTANTISSIMO:
        // forza Leaflet a ridisegnare la mappa
        setTimeout(() => {
            map.invalidateSize();
        }, 200);
    } 
    else {
        map.setView([lat, lon], 6, { animate: true });
    }

    // marker posizione
    if (marker) {
        marker.setLatLng([lat, lon]);
    } else {
        marker = L.marker([lat, lon]).addTo(map);
    }

    // rimuove layer meteo precedente
    if (weatherLayer) {
        map.removeLayer(weatherLayer);
    }

    // overlay meteo OpenWeather
    weatherLayer = L.tileLayer(
        `https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${API_KEY}`,
        {
            opacity: 0.9,
            maxZoom: 19,
            attribution: 'Weather © OpenWeather'
        }
    );

    weatherLayer.addTo(map);
}