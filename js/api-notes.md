# Open-Meteo API Reference Notes
# Saved from offline docs — verify against js/api-docs/ before trusting a field name.

## 1. Geocoding API — city name → coordinates

- Endpoint: https://geocoding-api.open-meteo.com/v1/search
- Method: GET
- Required query param: `name` (city name)
- Optional params used: `count=1`, `language=en`
- Response fields used:
  - `results[0].latitude`  (number)
  - `results[0].longitude` (number)
  - `results[0].name`      (string — resolved place name)
- Gotcha: `results` may be missing or an empty array for an unknown city.
  Treat that as "City not found" — throw a manual Error before calling forecast.

## 2. Weather Forecast API — coordinates → current weather

- Endpoint: https://api.open-meteo.com/v1/forecast
- Method: GET
- Required query params: `latitude`, `longitude`
- Optional params used:
  - `current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
  - `temperature_unit=celsius`
  - `timezone=auto`
- Response fields used (under `current`):
  - `current.temperature_2m`        (°C)
  - `current.relative_humidity_2m`  (%)
  - `current.wind_speed_10m`        (km/h — default unit)
  - `current.weather_code`          (WMO numeric code — map in ui.js)
- Gotcha: fetch resolves on 404 — always check `response.ok` before `.json()`.

## 3. WMO Weather Interpretation Codes (map in ui.js, Phase 8.2)

| Code range        | Meaning                                  | Icon group (FA symbol id)        |
|-------------------|------------------------------------------|----------------------------------|
| 0                 | Clear sky                                | icon-sun                         |
| 1–3               | Mainly clear / partly cloudy / overcast  | icon-cloud                       |
| 45, 48            | Fog and depositing rime fog              | icon-smog                        |
| 51, 53, 55        | Drizzle: light / moderate / dense        | icon-cloud-rain                  |
| 56, 57            | Freezing drizzle: light / dense          | icon-cloud-rain                  |
| 61, 63, 65        | Rain: slight / moderate / heavy          | icon-cloud-rain                  |
| 66, 67            | Freezing rain: light / heavy             | icon-cloud-rain                  |
| 71, 73, 75        | Snow fall: slight / moderate / heavy     | icon-snowflake                   |
| 77                | Snow grains                              | icon-snowflake                   |
| 80, 81, 82        | Rain showers: slight / moderate / violent| icon-cloud-rain                  |
| 85, 86            | Snow showers: slight / heavy             | icon-snowflake                   |
| 95                | Thunderstorm: slight or moderate         | icon-cloud-bolt                  |
| 96, 99            | Thunderstorm with slight / heavy hail    | icon-cloud-bolt                  |
| anything else     | Unknown condition                        | icon-cloud (fallback)            |

## 4. Normalized return shape from getWeather(city)

    { cityName, temperatureC, weatherCode, windSpeed, humidity }

`ui.js` renderWeather reads only these five fields — never OpenWeatherMap field names.