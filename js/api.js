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
