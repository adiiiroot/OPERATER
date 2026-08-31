document.addEventListener('DOMContentLoaded', () => {
    const cityInput = document.getElementById("city-input");
    const getWeatherBtn = document.getElementById("get-weather-btn");
    const weatherInfo = document.getElementById("weather-info");
    const city = document.getElementById("city-name");
    const temp = document.getElementById("temprature");
    const description = document.getElementById("description");
    const error = document.getElementById("error-message");
    const API_KEY = "6b62f2d8592009716363b2a0b6d08b31";

    getWeatherBtn.addEventListener('click', async () => {
        const cityName = cityInput.value.trim();

        if (!cityName) return;
        try {
            const weatherData = await fetchWeatherData(cityName);
            displayWeatherData(weatherData);
        } catch (err) {
            showError();
        }
    });

    async function fetchWeatherData(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("city not found");
        }

        return response.json();
    }

    function displayWeatherData(data) {
        city.textContent = data.name;
        temp.textContent = `Temperature: ${data.main.temp}°C`;
        description.textContent = `Description: ${data.weather[0].description}`;

        weatherInfo.classList.remove("hidden");
        error.classList.add("hidden");
    }

    function showError() {
        weatherInfo.classList.add("hidden");
        error.classList.remove("hidden");
    }
});