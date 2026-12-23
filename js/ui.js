// Global variables

export const weatherDisplay = document.querySelector(
  '#weather-display'
);

export const loadingState = document.querySelector(
  '#loading-state'
);

export const errorState =
  document.querySelector('#error-state');

// Helper Functions

export const clearCanvas = (canvas) => {
  canvas.replaceChildren();
};

export const showState = (state) => {
  state.classList.remove('hide');
};

export const hideState = (state) => {
  state.classList.add('hide');
};

const createElement = (elName) => {
  const el = document.createElement(elName);
  return el;
};

// DOM Rendering Function (The Painter)

export const renderWeather = (data) => {
  clearCanvas(weatherDisplay);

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
