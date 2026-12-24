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

    if (!response.ok) {
      throw new Error('City not found');
      // TODO(phase 8): map 401/429/500 errors to distinct messages.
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
