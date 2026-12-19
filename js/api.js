import { API_KEY } from './config.js';

export const getWeather = async (city) => {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );

    const weather = await response.json();

    if (!response.ok) {
      throw new Error('City not found');
    }

    return weather;
  } catch (error) {
    if (error.name === 'TypeError') {
      throw new Error('No internet connection');
    } else {
      throw error;
    }
  } finally {
  }
};
