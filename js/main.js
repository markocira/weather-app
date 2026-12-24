import { getWeather } from './api.js';

import {
  weatherDisplay,
  loadingState,
  errorState,
  clearCanvas,
  showState,
  hideState,
  renderWeather,
} from './ui.js';

// Global variables

const weatherForm = document.querySelector('#weather-form');

const cityInput = weatherForm.querySelector('#city-input');

// Submit Event Listener (The Orchestrator)

weatherForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  try {
    if (cityInput.value.trim() === '') {
      clearCanvas(weatherDisplay);
      hideState(loadingState);
      showState(errorState);
      errorState.textContent = 'Please enter a City name';
    } else {
      clearCanvas(weatherDisplay);

      hideState(errorState);

      showState(loadingState);

      const cityName = cityInput.value.trim();

      const weatherData = await getWeather(cityName);

      renderWeather(weatherData);

      hideState(loadingState);
    }
  } catch (error) {
    hideState(loadingState);

    showState(errorState);

    errorState.textContent = error.message;
  } finally {
    hideState(loadingState);
  }
});
