export const weatherForm =
  document.querySelector('#weather-form');
export const cityInput =
  weatherForm.querySelector('#city-input');
export const weatherDisplay = document.querySelector(
  '#weather-display'
);
export const loadingMessage = document.querySelector(
  '#loading-message'
);
export const errorMessage = document.querySelector(
  '#error-message'
);

export const clearWeatherDisplay = () => {
  weatherDisplay.replaceChildren();
};

const createElement = (elName) => {
  const el = document.createElement(elName);
  return el;
};

export const renderWeather = (data) => {
  clearWeatherDisplay();

  const weatherCard = createElement('div');
  const cityName = createElement('h1');
  const tempH1 = createElement('h1');
  const tempValue = createElement('strong');
  const description = createElement('p');

  cityName.textContent = `${data.name}`;
  tempValue.textContent = `${Math.round(data.main.temp)}°C`;
  description.textContent = `${data.weather[0].description}`;

  weatherDisplay.appendChild(weatherCard);

  weatherCard.appendChild(cityName);
  weatherCard.appendChild(tempH1);
  weatherCard.appendChild(description);

  tempH1.appendChild(tempValue);
};
