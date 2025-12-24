const cityInput = document.getElementById("city");
const getWeather = document.getElementById("getWeather");
const weatherInfo = document.getElementById("weatherInfo");
const apiKey = "7bf3f6ff6718a003a54c28e8b719945d";


getWeather.addEventListener("click", () => {
    const city = cityInput.value;
    if (city) {
        fetchWeather(city);
    }
});

async function fetchWeather(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`);

        if (response.status === 404) {
            throw new Error("City not found");
        } else if (response.status === 401) {
            throw new Error("Invalid API Key");
        } else if (!response.ok) {
            throw new Error("Something went wrong");
        }

        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        weatherInfo.innerHTML = `<p style="color:red;">${error.message}</p>`;
        console.error(error);
    }
}

function displayWeather(data) {
    const { name, main, weather } = data;
    weatherInfo.innerHTML = `
        <h2>${name}</h2>
        <p>Temperature: ${main.temp}°C</p>
        <p>Condition: ${weather[0].description}</p>
        <p>Humidity: ${main.humidity}%</p>
    `;
}

