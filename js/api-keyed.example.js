import { API_KEY } from './config.js';

// Helper function:

const createWeatherQueryString = (city) => {
  const searchParams = new URLSearchParams();

  searchParams.append('q', city.trim());
  searchParams.append('units', 'metric');
  searchParams.append('appid', API_KEY);

  return searchParams.toString();
};

// Public API that returns the parsed weather object:
export const getWeather = async (city) => {
  try {
    const weatherQueryString =
      createWeatherQueryString(city);

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?${weatherQueryString}`
    );

    if (!response.ok && response.status === 404) {
      throw new Error(
        'City not found. Check the spelling and try again.'
      );
    } else if (!response.ok && response.status === 401) {
      throw new Error(
        'Weather service key is not active yet. Try again later.'
      );
    } else if (!response.ok && response.status === 429) {
      throw new Error(
        'Too many requests. Wait a moment and try again.'
      );
    } else if (!response.ok && response.status >= 500) {
      throw new Error(
        'Weather service is unavailable. Try again later.'
      );
    }

    const weather = await response.json();

    return weather;
  } catch (error) {
    if (error.name === 'TypeError') {
      throw new Error(
        'Could not reach weather service. Check your network and try again.'
      );
    } else {
      throw error;
    }
  }
};

// OWM main-keyed icon map, that lives in the `renderWeather(data)` function in 'js/ui.js':
/*

if (data.weather[0].main === 'Clear') {
    addSunSVG(iconWrapper);
    iconWrapper.classList.add('clear');
  } else if (data.weather[0].main === 'Clouds') {
    addCloudSVG(iconWrapper);
    iconWrapper.classList.add('clouds');
  } else if (
    data.weather[0].main === 'Rain' ||
    data.weather[0].main === 'Drizzle'
  ) {
    addRainSVG(iconWrapper);
    iconWrapper.classList.add('rain');
  } else if (data.weather[0].main === 'Thunderstorm') {
    addBoltSVG(iconWrapper);
    iconWrapper.classList.add('thunderstorm');
  } else if (data.weather[0].main === 'Snow') {
    addSnowFlakeSVG(iconWrapper);
    iconWrapper.classList.add('snow');
  } else if (
    data.weather[0].main === 'Mist' ||
    data.weather[0].main === 'Fog' ||
    data.weather[0].main === 'Haze' ||
    data.weather[0].main === 'Smoke' ||
    data.weather[0].main === 'Dust' ||
    data.weather[0].main === 'Sand' ||
    data.weather[0].main === 'Ash'
  ) {
    addSmogSVG(iconWrapper);
    iconWrapper.classList.add('smog');
  } else if (data.weather[0].main === 'Squall') {
    addWindSVG(iconWrapper);
    iconWrapper.classList.add('squall');
  } else if (data.weather[0].main === 'Tornado') {
    addTornadoSVG(iconWrapper);
    iconWrapper.classList.add('squall');
  } else {
    addCloudSVG(iconWrapper);
    iconWrapper.classList.add('fallback');
  }


*/
