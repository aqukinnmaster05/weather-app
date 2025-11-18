const apiKey = '8ddcda841cd11d32f25fb6391f308620';
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('cityInput');
const searchButton = document.getElementById('searchButton');
const locationElement = document.getElementById('location');
const temperatureElement = document.getElementById('temperature');
const descriptionElement = document.getElementById('description');
const windElement = document.getElementById('wind');
const iconElement = document.getElementById('weatherIcon');

searchButton.addEventListener('click',() => {
    const location = cityInput.value;
    if (location) {
        fetchWeather(location);
    }
});

function fetchWeather(location) {
    const url = `${apiUrl}?q=${location}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            locationElement.textContent = data.name;
            temperatureElement.textContent = `${Math.round(data.main.temp)}°C`;
            descriptionElement.textContent = data.weather[0].description;
            windElement.textContent = `Wind Speed: ${data.wind.speed} m/s`;

            iconElement.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
            iconElement.alt = data.weather[0].description;
        })
        .catch(error => {
            console.error('Error fetching weather data:',error);
        });
}

// https://api.openweathermap.org/data/2.5/weather?q=london&appid=8ddcda841cd11d32f25fb6391f308620&units=metric 