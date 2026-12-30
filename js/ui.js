import { describeWeatherCode } from './weather-codes.js';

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

const addSunSVG = (wrapper) => {
  return (wrapper.innerHTML =
    '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--! Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M210.2 53.9C217.6 50.8 226 51.7 232.7 56.1L320.5 114.3L408.3 56.1C415 51.7 423.4 50.9 430.8 53.9C438.2 56.9 443.4 63.5 445 71.3L465.9 174.5L569.1 195.4C576.9 197 583.5 202.4 586.5 209.7C589.5 217 588.7 225.5 584.3 232.2L526.1 320L584.3 407.8C588.7 414.5 589.5 422.9 586.5 430.3C583.5 437.7 576.9 443.1 569.1 444.6L465.8 465.4L445 568.7C443.4 576.5 438 583.1 430.7 586.1C423.4 589.1 414.9 588.3 408.2 583.9L320.4 525.7L232.6 583.9C225.9 588.3 217.5 589.1 210.1 586.1C202.7 583.1 197.3 576.5 195.8 568.7L175 465.4L71.7 444.5C63.9 442.9 57.3 437.5 54.3 430.2C51.3 422.9 52.1 414.4 56.5 407.7L114.7 320L56.5 232.2C52.1 225.5 51.3 217.1 54.3 209.7C57.3 202.3 63.9 196.9 71.7 195.4L175 174.6L195.9 71.3C197.5 63.5 202.9 56.9 210.2 53.9zM239.6 320C239.6 275.6 275.6 239.6 320 239.6C364.4 239.6 400.4 275.6 400.4 320C400.4 364.4 364.4 400.4 320 400.4C275.6 400.4 239.6 364.4 239.6 320zM448.4 320C448.4 249.1 390.9 191.6 320 191.6C249.1 191.6 191.6 249.1 191.6 320C191.6 390.9 249.1 448.4 320 448.4C390.9 448.4 448.4 390.9 448.4 320z"/></svg>');
};
const addCloudSVG = (wrapper) => {
  return (wrapper.innerHTML =
    '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--! Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M32 400C32 479.5 96.5 544 176 544L480 544C550.7 544 608 486.7 608 416C608 364.4 577.5 319.9 533.5 299.7C540.2 286.6 544 271.7 544 256C544 203 501 160 448 160C430.3 160 413.8 164.8 399.6 173.1C375.5 127.3 327.4 96 272 96C192.5 96 128 160.5 128 240C128 248 128.7 255.9 129.9 263.5C73 282.7 32 336.6 32 400z"/></svg>');
};
const addRainSVG = (wrapper) => {
  return (wrapper.innerHTML =
    '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--! Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M160 384C107 384 64 341 64 288C64 245.5 91.6 209.4 129.9 196.8C128.6 190.1 128 183.1 128 176C128 114.1 178.1 64 240 64C283.1 64 320.5 88.3 339.2 124C353.9 106.9 375.7 96 400 96C444.2 96 480 131.8 480 176C480 181.5 479.4 186.8 478.4 192C478.9 192 479.5 192 480 192C533 192 576 235 576 288C576 341 533 384 480 384L160 384zM161.6 452.2C162.7 449.7 165.2 448 168 448C170.8 448 173.3 449.6 174.4 452.2L204.6 520.4C206.8 525.5 208 530.9 208 536.4C208 558.3 189.9 576 168 576C146.1 576 128 558.3 128 536.4C128 530.9 129.2 525.4 131.4 520.4L161.6 452.2zM313.6 452.2C314.7 449.7 317.2 448 320 448C322.8 448 325.3 449.6 326.4 452.2L356.6 520.4C358.8 525.5 360 530.9 360 536.4C360 558.3 341.9 576 320 576C298.1 576 280 558.3 280 536.4C280 530.9 281.2 525.4 283.4 520.4L313.6 452.2zM435.4 520.4L465.6 452.2C466.7 449.7 469.2 448 472 448C474.8 448 477.3 449.6 478.4 452.2L508.6 520.4C510.8 525.5 512 530.9 512 536.4C512 558.3 493.9 576 472 576C450.1 576 432 558.3 432 536.4C432 530.9 433.2 525.4 435.4 520.4z"/></svg>');
};
const addBoltSVG = (wrapper) => {
  return (wrapper.innerHTML =
    '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--! Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M64 288C64 341 107 384 160 384L198.6 384L322.7 273C334.9 262.1 350.7 256 367.1 256C411.7 256 443.6 299 430.8 341.7L418.1 384L480 384C533 384 576 341 576 288C576 235 533 192 480 192C479.5 192 478.9 192 478.4 192C479.5 186.8 480 181.5 480 176C480 131.8 444.2 96 400 96C375.7 96 353.9 106.9 339.2 124C320.5 88.3 283.1 64 240 64C178.1 64 128 114.1 128 176C128 183.1 128.7 190.1 129.9 196.8C91.6 209.4 64 245.5 64 288zM224.6 464L286.4 464L255.2 568.1C251.6 580 260.5 592 273 592C277.6 592 282 590.3 285.4 587.3L426.5 460.9C430 457.8 432 453.3 432 448.5C432 439.3 424.6 431.9 415.4 431.9L353.6 431.9L384.8 327.8C388.4 315.9 379.5 303.9 367 303.9C362.4 303.9 358 305.6 354.6 308.6L213.5 435.1C210 438.2 208 442.7 208 447.5C208 456.7 215.4 464.1 224.6 464.1z"/></svg>');
};
const addSnowFlakeSVG = (wrapper) => {
  return (wrapper.innerHTML =
    '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--! Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M352.2 64C352.2 46.3 337.9 32 320.2 32C302.5 32 288.2 46.3 288.2 64L288.2 126.1L273.2 111.1C263.8 101.7 248.6 101.7 239.3 111.1C230 120.5 229.9 135.7 239.3 145L288.3 194L288.3 264.6L227.1 229.3L209.2 162.4C205.8 149.6 192.6 142 179.8 145.4C167 148.8 159.3 162 162.7 174.8L168.2 195.3L114.5 164.3C99.2 155.5 79.6 160.7 70.8 176C62 191.3 67.2 210.9 82.5 219.7L136.2 250.7L115.7 256.2C102.9 259.6 95.3 272.8 98.7 285.6C102.1 298.4 115.3 306 128.1 302.6L195 284.7L256.2 320L195 355.3L128.1 337.4C115.3 334 102.1 341.6 98.7 354.4C95.3 367.2 102.9 380.4 115.7 383.8L136.2 389.3L82.5 420.3C67.2 429.1 62 448.7 70.8 464C79.6 479.3 99.2 484.6 114.5 475.7L168.2 444.7L162.7 465.2C159.3 478 166.9 491.2 179.7 494.6C192.5 498 205.7 490.4 209.1 477.6L227 410.7L288.2 375.4L288.2 446L239.2 495C229.8 504.4 229.8 519.6 239.2 528.9C248.6 538.2 263.8 538.3 273.1 528.9L288.1 513.9L288.1 576C288.1 593.7 302.4 608 320.1 608C337.8 608 352.1 593.7 352.1 576L352.1 513.9L367.1 528.9C376.5 538.3 391.7 538.3 401 528.9C410.3 519.5 410.4 504.3 401 495L352 446L352 375.4L413.2 410.7L431.1 477.6C434.5 490.4 447.7 498 460.5 494.6C473.3 491.2 480.9 478 477.5 465.2L472 444.7L525.7 475.7C541 484.5 560.6 479.3 569.4 464C578.2 448.7 573 429.1 557.7 420.3L504 389.3L524.5 383.8C537.3 380.4 544.9 367.2 541.5 354.4C538.1 341.6 524.9 334 512.1 337.4L445.2 355.3L384 320L445.2 284.7L512.1 302.6C524.9 306 538.1 298.4 541.5 285.6C544.9 272.8 537.3 259.6 524.5 256.2L504 250.7L557.7 219.7C573 210.9 578.3 191.3 569.4 176C560.5 160.7 541 155.5 525.7 164.3L472 195.3L477.5 174.8C480.9 162 473.3 148.8 460.5 145.4C447.7 142 434.5 149.6 431.1 162.4L413.2 229.3L352 264.6L352 194L401 145C410.4 135.6 410.4 120.4 401 111.1C391.6 101.8 376.4 101.7 367.1 111.1L352.1 126.1L352.1 64z"/></svg>');
};
const addSmogSVG = (wrapper) => {
  return (wrapper.innerHTML =
    '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--! Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M208 352C128.5 352 64 287.5 64 208C64 128.5 128.5 64 208 64C235.2 64 260.6 71.5 282.3 84.6C302.4 71.6 326.3 64 352 64C399.4 64 440.7 89.7 462.9 128L464 128C525.9 128 576 178.1 576 240C576 300.3 528.4 349.4 468.8 351.9C446.2 371.9 416.5 384 384 384C351.5 384 321.9 371.9 299.3 352L208 352zM544 456C544 469.3 533.3 480 520 480L56 480C42.7 480 32 469.3 32 456C32 442.7 42.7 432 56 432L520 432C533.3 432 544 442.7 544 456zM120 528L200 528C213.3 528 224 538.7 224 552C224 565.3 213.3 576 200 576L120 576C106.7 576 96 565.3 96 552C96 538.7 106.7 528 120 528zM296 528L584 528C597.3 528 608 538.7 608 552C608 565.3 597.3 576 584 576L296 576C282.7 576 272 565.3 272 552C272 538.7 282.7 528 296 528z"/></svg>');
};
const addWindSVG = (wrapper) => {
  return (wrapper.innerHTML =
    '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--! Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M352 96C352 113.7 366.3 128 384 128L424 128C437.3 128 448 138.7 448 152C448 165.3 437.3 176 424 176L96 176C78.3 176 64 190.3 64 208C64 225.7 78.3 240 96 240L424 240C472.6 240 512 200.6 512 152C512 103.4 472.6 64 424 64L384 64C366.3 64 352 78.3 352 96zM416 448C416 465.7 430.3 480 448 480L480 480C533 480 576 437 576 384C576 331 533 288 480 288L96 288C78.3 288 64 302.3 64 320C64 337.7 78.3 352 96 352L480 352C497.7 352 512 366.3 512 384C512 401.7 497.7 416 480 416L448 416C430.3 416 416 430.3 416 448zM192 576L232 576C280.6 576 320 536.6 320 488C320 439.4 280.6 400 232 400L96 400C78.3 400 64 414.3 64 432C64 449.7 78.3 464 96 464L232 464C245.3 464 256 474.7 256 488C256 501.3 245.3 512 232 512L192 512C174.3 512 160 526.3 160 544C160 561.7 174.3 576 192 576z"/></svg>');
};
const addTornadoSVG = (wrapper) => {
  return (wrapper.innerHTML =
    '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--! Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M96 96L96 109.6C96 126.7 97.7 143.6 101 160L453.8 160C457 153.1 461.3 146.7 466.8 141.2L505.4 102.6C509.6 98.4 512 92.6 512 86.6C512 74.1 501.9 64 489.4 64L128 64C110.3 64 96 78.3 96 96zM451.7 208L115.7 208C128.1 237.7 145.9 264.8 168.4 288L508 288L460.8 225.1C456.9 219.9 453.8 214.1 451.6 208zM338.6 398.7C346.8 403.5 354.4 409.4 361.1 416L541 416C543 406.2 544 396.1 544 385.9C544 368.8 541.1 351.9 535.4 336L232 336L338.6 398.7zM390.3 464C395.6 481 396.8 499.2 393.9 517L388 552.7C386 564.9 395.4 576.1 407.8 576.1C413.1 576.1 418.2 574 422 570.2L500.2 492C508.7 483.5 516 474.2 522.1 464.1L390.3 464.1z"/></svg>');
};
const addDropletSVG = (wrapper) => {
  return (wrapper.innerHTML =
    '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--! Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M320 576C214 576 128 490 128 384C128 292.8 258.2 109.9 294.6 60.5C300.5 52.5 309.8 48 319.8 48L320.2 48C330.2 48 339.5 52.5 345.4 60.5C381.8 109.9 512 292.8 512 384C512 490 426 576 320 576zM240 376C240 362.7 229.3 352 216 352C202.7 352 192 362.7 192 376C192 451.1 252.9 512 328 512C341.3 512 352 501.3 352 488C352 474.7 341.3 464 328 464C279.4 464 240 424.6 240 376z"/></svg>');
};
const addMoonSVG = (wrapper) => {
  return (wrapper.innerHTML =
    '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--! Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576C388.8 576 451.3 548.8 497.3 504.6C504.6 497.6 506.7 486.7 502.6 477.5C498.5 468.3 488.9 462.6 478.8 463.4C473.9 463.8 469 464 464 464C362.4 464 280 381.6 280 280C280 207.9 321.5 145.4 382.1 115.2C391.2 110.7 396.4 100.9 395.2 90.8C394 80.7 386.6 72.5 376.7 70.3C358.4 66.2 339.4 64 320 64z"/></svg>');
};

// DOM Rendering Function (The Painter)

export const renderWeather = (data) => {
  clearWeatherDisplay();

  const weatherCard = createElement('div');
  const city = createElement('h1');
  const iconWrapper = createElement('span');
  const temperature = createElement('strong');
  const description = createElement('p');

  // `data` parameter returns: { cityName, temperatureC, weatherCode, windSpeed, humidity, temperatureUnit, windSpeedUnit, humidityUnit }

  const condition = describeWeatherCode(data.weatherCode);

  // `condition` returns: { description, iconId }

  city.textContent = `${data.cityName}`;
  temperature.textContent = `${Math.round(data.temperatureC)}${data.temperatureUnit}`;
  description.textContent = `${condition.description}`;

  if (condition.iconId === 'sun') {
    addSunSVG(iconWrapper);
    iconWrapper.classList.add('clear');
  } else if (condition.iconId === 'cloud') {
    addCloudSVG(iconWrapper);
    iconWrapper.classList.add('clouds');
  } else if (condition.iconId === 'cloud-rain') {
    addRainSVG(iconWrapper);
    iconWrapper.classList.add('rain');
  } else if (condition.iconId === 'cloud-bolt') {
    addBoltSVG(iconWrapper);
    iconWrapper.classList.add('thunderstorm');
  } else if (condition.iconId === 'snowflake') {
    addSnowFlakeSVG(iconWrapper);
    iconWrapper.classList.add('snow');
  } else if (condition.iconId === 'smog') {
    addSmogSVG(iconWrapper);
    iconWrapper.classList.add('smog');
  } else if (condition.iconId === 'wind') {
    addWindSVG(iconWrapper);
    iconWrapper.classList.add('squall');
  } else if (condition.iconId === 'tornado') {
    addTornadoSVG(iconWrapper);
    iconWrapper.classList.add('squall');
  } else {
    addCloudSVG(iconWrapper);
    iconWrapper.classList.add('fallback');
  }

  weatherDisplay.appendChild(weatherCard);

  weatherCard.appendChild(city);
  weatherCard.appendChild(iconWrapper);
  weatherCard.appendChild(temperature);
  weatherCard.appendChild(description);

  weatherCard.classList.add('card');
  city.classList.add('city-name');
  iconWrapper.classList.add('icon-wrapper');
  temperature.classList.add('temperature');
  description.classList.add('description');

  if (data.temperatureC > 25) {
    temperature.classList.add('temperature-hot');
  } else {
    temperature.classList.remove('temperature-hot');
  }

  // mini cards

  const gridWrapper = createElement('div');
  const windSpeedCard = createElement('div');
  const humidityCard = createElement('div');
  const windSpeedLabel = createElement('h3');
  const windSpeedValue = createElement('p');
  const humidityLabel = createElement('h3');
  const humidityValue = createElement('p');
  const windSpeedIcon = createElement('span');
  const humidityIcon = createElement('span');

  windSpeedLabel.textContent = 'WIND SPEED';
  windSpeedValue.textContent = `${Math.round(data.windSpeed)}${data.windSpeedUnit}`;

  humidityLabel.textContent = 'HUMIDITY';
  humidityValue.textContent = `${data.humidity}${data.humidityUnit}`;

  addWindSVG(windSpeedIcon);
  addDropletSVG(humidityIcon);

  weatherDisplay.appendChild(gridWrapper);
  weatherDisplay.appendChild(windSpeedCard);
  weatherDisplay.appendChild(humidityCard);

  gridWrapper.appendChild(windSpeedCard);
  gridWrapper.appendChild(humidityCard);

  windSpeedCard.appendChild(windSpeedLabel);
  windSpeedCard.appendChild(windSpeedValue);
  humidityCard.appendChild(humidityLabel);
  humidityCard.appendChild(humidityValue);

  windSpeedLabel.appendChild(windSpeedIcon);
  humidityLabel.appendChild(humidityIcon);

  gridWrapper.classList.add('grid-wrapper');
  windSpeedCard.classList.add('card');
  humidityCard.classList.add('card');
  windSpeedLabel.classList.add('mini-card-label');
  windSpeedValue.classList.add('mini-card-value');
  humidityLabel.classList.add('mini-card-label');
  humidityValue.classList.add('mini-card-value');
  windSpeedIcon.classList.add('mini-card-icon');
  humidityIcon.classList.add('mini-card-icon');
};
