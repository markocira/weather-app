import { getWeather } from './api.js';
import {
  renderWeather,
  weatherForm,
  cityInput,
  clearWeatherDisplay,
  loadingMessage,
  errorMessage,
} from './ui.js';

try {
  weatherForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (cityInput.value.trim() === '') {
    } else {
      clearWeatherDisplay();

      const cityName = await cityInput.value.trim();

      const weatherData = await getWeather(cityName);

      renderWeather(weatherData);
    }
  });
} catch (error) {
  console.log(error.message);
}
