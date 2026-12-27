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

if (localStorage.userInput) {
  cityInput.value = localStorage.userInput.trim();
}

// Submit Event Listener (The Orchestrator)

weatherForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  let userInput = cityInput.value.trim();

  try {
    if (userInput === '') {
      clearWeatherDisplay();

      hideLoadingState();

      showErrorState();

      addErrorMessage('Please enter a City name');

      localStorage.removeItem('userInput');
    } else {
      clearWeatherDisplay();

      hideErrorState();

      showLoadingState();

      const cityName = userInput;

      localStorage.setItem('userInput', cityName);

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

// Initial Load

if (localStorage.userInput) {
  const userInput = localStorage.getItem('userInput');

  if (userInput.trim() === '') {
  } else {
    try {
      clearWeatherDisplay();

      hideErrorState();

      showLoadingState();

      const cityName = localStorage.getItem('userInput');

      const weatherData = await getWeather(cityName);

      renderWeather(weatherData);

      hideLoadingState();
    } catch (error) {
      clearWeatherDisplay();

      hideLoadingState();

      showErrorState();

      addErrorMessage(error.message);
    } finally {
      hideLoadingState();
    }
  }
}
