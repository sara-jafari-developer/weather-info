const APP_KEY = '175326b6149d0e506c3fd71ada249109';
var text_error = document.getElementsByClassName('text_error')[0];
var searchBtn = document.getElementById('getWeatherBtn');
var cityInput = document.getElementById('cityInput');
var active_input = true;

cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter' && active_input) {
        getCityName();
    }
});

searchBtn.addEventListener('click', getCityName);

async function getCityName() {
    text_error.innerHTML = '';

    if (cityInput.value === '') {
        text_error.innerHTML = 'city name is require'
        return false
    }

    let weatherResult = document.getElementById('weatherResult');
    let cityName = cityInput.value;

    deactiveSearchBtn();

    let cityInfo = await fetchCityData(cityName);

    if (cityInfo !== false) {
        await fetchWeatherData(cityInfo.lat, cityInfo.lon);
    }

    activeSearchBtn();
}

async function fetchCityData(cityName) {
    try {
        let response = await fetch('https://api.openweathermap.org/geo/1.0/direct?q=' + cityName + '&limit=1&appid=' + APP_KEY);

        if (!response.ok) {
            throw new Error(response.status === 404 ? 'City not found' : 'Failed to fetch data');
        }

        let data = await response.json();
        if (!data[0] || !data[0]?.name) {
            text_error.innerHTML = 'city not found'
            return false
        }

        let cityNameTxt = document.getElementById('cityName').innerHTML = data[0].name;
        return data[0];

    } catch (error) {
        console.error('Error fetching weather:', error);
        text_error.innerHTML = error.message;
        activeSearchBtn();
    }
}

async function fetchWeatherData(lat, lon) {
    try {
        let response = await fetch('https://api.openweathermap.org/data/2.5/weather?lat=' + lat + '&lon=' + lon + '&appid=' + APP_KEY);

        if (!response.ok) {
            throw new Error(response.status === 404 ? 'City not found' : 'Failed to fetch data');
        }

        let weatherData = await response.json();
        console.log(weatherData);
        let temp = document.getElementById('temp').innerHTML = convertToCelsius(weatherData.main.temp) + "°C";
        let description = document.getElementById('description').innerHTML = weatherData.weather[0].main;
        let weatherIcon = document.getElementById('weatherIcon').setAttribute('src', 'https://openweathermap.org/payload/api/media/file/' + weatherData.weather[0].icon + '.png');
        let humidity = document.getElementById('humidity').innerHTML = weatherData.main.humidity;
        let windSpeed = document.getElementById('windSpeed').innerHTML = weatherData.wind.speed;

        weatherResult.classList.replace('d-none', 'd-block');
        cityInput.value = '';

    } catch (error) {
        console.error('Error fetching weather:', error);
        text_error.innerHTML = error.message;
    }
}

function convertToCelsius(kelvin) {
    return (kelvin - 273.15).toFixed(2);
}

function activeSearchBtn() {
    searchBtn.removeAttribute('disabled');
    cityInput.removeAttribute('disabled');
    active_input = true;
    searchBtn.blur()
}

function deactiveSearchBtn() {
    searchBtn.setAttribute('disabled', true);
    cityInput.setAttribute('disabled', true);
    active_input = false;
}