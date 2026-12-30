// Helper function:

const createGeocodingAPIQueryString = (city) => {
  const searchParams = new URLSearchParams();

  searchParams.append('name', city.trim());
  searchParams.append('count', '1');
  searchParams.append('language', 'en');

  return searchParams.toString();
};

const createWeatherQueryString = (latitude, longitude) => {
  const searchParams = new URLSearchParams();

  searchParams.append('latitude', latitude);
  searchParams.append('longitude', longitude);
  searchParams.append(
    'current',
    'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code'
  );
  searchParams.append('temperature_unit', 'celsius');
  searchParams.append('timezone', 'auto');

  return searchParams.toString();
};

// Public API that returns the parsed weather object:
export const getWeather = async (city) => {
  try {
    const geocodingAPIQueryString =
      createGeocodingAPIQueryString(city);

    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?${geocodingAPIQueryString}`
    );

    if (!response.ok) {
      throw new Error(
        'Could not reach the weather service. Please try again.'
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

    const geocodingData = await response.json();

    if (
      !geocodingData.results ||
      geocodingData.results.length === 0
    ) {
      throw new Error(
        'City not found. Check the spelling and try again'
      );
    } else {
      const weatherQueryString = createWeatherQueryString(
        geocodingData.results[0].latitude,
        geocodingData.results[0].longitude
      );

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?${weatherQueryString}`
      );

      if (!response.ok && response.status === 404) {
        throw new Error(
          'City not found. Check the spelling and try again.'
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

      const normalizedWeatherObject = {
        cityName: geocodingData.results[0].name,
        temperatureC: weather.current.temperature_2m,
        weatherCode: weather.current.weather_code,
        windSpeed: weather.current.wind_speed_10m,
        humidity: weather.current.relative_humidity_2m,

        temperatureUnit:
          weather.current_units.temperature_2m,
        windSpeedUnit: weather.current_units.wind_speed_10m,
        humidityUnit:
          weather.current_units.relative_humidity_2m,
      };

      return normalizedWeatherObject;
    }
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
