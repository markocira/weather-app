import { getWeather } from './api.js';

import {
  renderWeather,
  clearWeatherDisplay,
  hideLoadingState,
  showErrorState,
  hideErrorState,
  showLoadingState,
  addErrorMessage,
} from './ui.js';

// Global variables

const weatherForm = document.querySelector('#weather-form');

const cityInput = weatherForm.querySelector('#city-input');

// Submit Event Listener (The Orchestrator)

weatherForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  try {
    if (cityInput.value.trim() === '') {
      clearWeatherDisplay();

      hideLoadingState();

      showErrorState();

      addErrorMessage('Please enter a City name');
    } else {
      clearWeatherDisplay();

      hideErrorState();

      showLoadingState();

      const cityName = cityInput.value.trim();

      const weatherData = await getWeather(cityName);

      renderWeather(weatherData);

      hideLoadingState();
    }
  } catch (error) {
    clearWeatherDisplay();

    hideLoadingState();

    showErrorState();

    addErrorMessage(error.message);
  } finally {
    hideLoadingState();
  }
});
