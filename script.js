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
            
            /*Weather Background */
            updateBackground(data.weather[0].description);

            /*Weather Icon */
            iconElement.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
            iconElement.alt = data.weather[0].description;

            /*wind Directions*/
            const direction = getWindDirection(data.wind.deg);
            windElement.textContent = `Wind: ${direction} (${data.wind.deg}°) • ${data.wind.speed} m/s`;
            
        })

        .catch(error => {
            console.error('Error fetching weather data:',error);
        });
}

function updateBackground(weather) {
    document.body.classList.remove(
        "sunny-bg",
        "cloudy-bg",
        "rainy-bg",
        "storm-bg",
        "snow-bg",
        "mist-bg"
    );

    weather = weather.toLowerCase();

    if (weather.includes("clear")) {
        document.body.classList.add("sunny-bg");
    } else if (weather.includes("cloud")) {
        document.body.classList.add("cloudy-bg");
    } else if (weather.includes("rainy") || weather.includes("drizzle")) {
        document.body.classList.add("rainy-bg");
    } else if (weather.includes("storm")) {
        document.body.classList.add("storm-bg");
    } else if (weather.includes("snow")) {
        document.body.classList.add("snow-bg");
    } else if (weather.includes("mist") || weather.includes("fog") || weather.includes("haze")) {
        document.body.classList.add("mist-bg");
    }
}


function getWindDirection(deg){
    const directions = [
        "N", "NE", "E", "SE",
        "S", "SW", "W", "NW"
    ];

    const index = Math.round(deg / 45) % 8;
    return directions[index];
};
    


// https://api.openweathermap.org/data/2.5/weather?q=london&appid=8ddcda841cd11d32f25fb6391f308620&units=metric 