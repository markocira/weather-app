// Global variables

export const weatherDisplay = document.querySelector(
  '#weather-display'
);

const loadingState = document.querySelector(
  '#loading-state'
);

const errorState = document.querySelector('#error-state');

// Helper Functions

export const clearWeatherDisplay = () => {
  weatherDisplay.replaceChildren();
};

export const showLoadingState = () => {
  loadingState.classList.remove('hide');
};

export const hideLoadingState = () => {
  loadingState.classList.add('hide');
};

export const showErrorState = () => {
  errorState.classList.remove('hide');
};

export const hideErrorState = () => {
  errorState.classList.add('hide');
};

export const addErrorMessage = (message) => {
  errorState.textContent = message;
};

const createElement = (elName) => {
  const el = document.createElement(elName);
  return el;
};

// DOM Rendering Function (The Painter)

export const renderWeather = (data) => {
  clearWeatherDisplay();

  const weatherCard = createElement('div');
  const cityName = createElement('h1');
  const temperature = createElement('strong');
  const description = createElement('p');

  cityName.textContent = `${data.name}`;
  temperature.textContent = `${Math.round(data.main.temp)}°C`;
  description.textContent = `${data.weather[0].description}`;

  weatherDisplay.appendChild(weatherCard);

  weatherCard.appendChild(cityName);
  weatherCard.appendChild(temperature);
  weatherCard.appendChild(description);

  weatherCard.classList.add('card');
  cityName.classList.add('city-name');
  temperature.classList.add('temperature');
  description.classList.add('description');
};
