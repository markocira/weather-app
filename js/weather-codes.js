// `describeWeatherCode(weatherCode)` takes one number (weatherCode) and returns an object with two named properties containing two strings each: 'description' and 'iconId'.

export const describeWeatherCode = (weatherCode) => {
  const code = weatherCode;

  if (code === 0) {
    return {
      description: 'Clear sky',
      iconId: 'sun',
    };
  } else if (code >= 1 && code <= 3) {
    return {
      description: 'Cloudy',
      iconId: 'cloud',
    };
  } else if (code >= 45 && code <= 48) {
    return {
      description: 'Foggy',
      iconId: 'smog',
    };
  } else if (code >= 51 && code <= 67) {
    return {
      description: 'Rain',
      iconId: 'cloud-rain',
    };
  } else if (code >= 71 && code <= 77) {
    return {
      description: 'Snow',
      iconId: 'snowflake',
    };
  } else if (code >= 80 && code <= 82) {
    return {
      description: 'Showers',
      iconId: 'cloud-rain',
    };
  } else if (code >= 95 && code <= 99) {
    return {
      description: 'Thunderstorm',
      iconId: 'cloud-bolt',
    };
  } else {
    return {
      description: 'Unknown conditions',
      iconId: 'cloud',
    };
  }
};
