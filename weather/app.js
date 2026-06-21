// 1. Grab UI elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherInfo = document.getElementById('weather-info');
const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const errorMsg = document.getElementById('error-msg');

// 2. Your working API Key
const API_KEY = 'cca7b2fbada4efbb9ba3688b24ac6235'; 

// 3. Set up click event listener
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city !== '') {
        getWeather(city);
    }
});

// 4. Fetch data using Async/Await and the Fetch API
async function getWeather(city) {
    // CRITICAL FIX: Ensure this line uses backticks (``) and says exactly "&appid="
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('City not found');
        }

        const data = await response.json();
        displayWeather(data);

    } catch (error) {
        showError(error.message);
    }
}

// 5. Inject the data into the HTML structure
function displayWeather(data) {
    errorMsg.classList.add('hidden');
    
    cityName.innerText = `${data.name}, ${data.sys.country}`;
    temperature.innerText = `${Math.round(data.main.temp)}°C`;
    description.innerText = data.weather[0].description;
    
    weatherInfo.classList.remove('hidden');
}

// 6. Handle errors gracefully
function showError(message) {
    weatherInfo.classList.add('hidden');
    errorMsg.innerText = message;
    errorMsg.classList.remove('hidden');
}