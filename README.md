# 🌦️ Weather App

A responsive, keyless weather application built from scratch with HTML, CSS, and Vanilla JavaScript. Search a city and get current temperature, conditions, wind speed, and humidity — no API key required for anyone who opens the link.

## 🚀 Live Demo

#### [View the live app (Click here)](https://markocira.github.io/weather-app/)

## 📌 Overview

- Search any city by name.

- Fetches live data from the keyless Open-Meteo API.

- Two-step pipeline: city name → coordinates (geocoding) → current weather (forecast).

- Remembers the last searched city via `localStorage` and reloads it on refresh.

- Built as the third Phase 2 capstone to lock in modules, `fetch`, `async/await`, `try/catch/finally`, and DOM rendering.

## ✨ Key Features

- **City Search:** Search current weather by city name with an empty-input guard.

- **Current Conditions:** Temperature in °C, WMO-based description, and matching weather icon.

- **Wind & Humidity:** Two supporting stat cards for wind speed and relative humidity.

- **Loading State:** Inline SVG spinner shown while the request is in flight.

- **Honest Error States:** Distinct messages for "City not found", network failure, and generic non-OK responses.

- **Search Memory:** Last searched city persisted in `localStorage` and auto-loaded on page refresh.

- **Weather Code Translation:** WMO numeric codes mapped to human descriptions and icon ids.

- **Responsive Layout:** Mobile-first card layout with a desktop media query.

- **Accessible Markup:** Label/input association, `aria-live="polite"` results, `role="alert"` errors, and decorative icons hidden from screen readers.

## 🛠️ Tech Stack

- **HTML5:** Semantic form, labels, and live-region containers.

- **CSS3:** Mobile-first styling, CSS variables, Flexbox, `clamp()`, and media
  queries.

- **Vanilla JavaScript (ES6+):** Modules (`type="module"`), `fetch`, `async/await`, `try/catch/finally`, `URLSearchParams`, `localStorage`, and DOM rendering with `createElement` + `append` + `textContent`.

- **Open-Meteo API:** Keyless Geocoding API and Weather Forecast API.

- **Font Awesome Free:** Local inline SVGs with license file included.

## 🧠 Architecture & Best Practices

- **Separation of Concerns:** `api.js` owns fetching, status mapping, and normalization; `ui.js` owns DOM rendering; `main.js` orchestrates; `weather-codes.js` owns WMO translation.

- **Normalized Contract:** `api.js` returns raw numeric data with separate unit properties — `cityName`, `temperatureC`, `temperatureUnit`, `weatherCode`, `windSpeed`, `windSpeedUnit`, `humidity`, `humidityUnit`. `ui.js` never reads provider-specific field names.

- **Formatting in the UI Layer:** `ui.js` rounds with `Math.round()` and appends `"°C"` / `"%"` / `"km/h"`. `api.js` keeps raw numbers for future math.

- **URL Encoding:** `URLSearchParams` is the single encoding owner for query strings.

- **Status Handling:** `response.ok` is checked before `.json()`; non-OK statuses map to honest messages; the geocoding `results` array is guarded against missing or empty.

- **XSS-Safe Rendering:** API and user data use `textContent`; **only** hardcoded static SVG markup uses `innerHTML`.

- **Error Boundary:** `main.js` catches rethrown errors from `api.js`; `api.js` never touches the DOM.

- **Config Pattern:** `config.js` is gitignored; `config.example.js` is the committed template; the deployed demo does not need either.

## 🌐 Keyless Open-Meteo vs Keyed OpenWeatherMap

- **Deployed demo (`main`):** Uses keyless Open-Meteo so anyone can use the live link with no API key and no missing-file module error.

- **Local archive branch (`archive/openweathermap-keyed`):** Preserves the working keyed OpenWeatherMap MVP as a reference and for local experiments.

- **Keyed example:** `js/api-keyed.example.js` keeps the old keyed implementation outside the imported module graph so it can never break the deployed build.

## 🌤️ WMO Weather Code Translation

Open-Meteo returns a numeric WMO `weather_code` instead of a text description. `js/weather-codes.js` maps ranges to a description and an icon id:

- 0 → Clear sky
- 1–3 → Cloudy
- 45–48 → Fog
- 51–67 → Rain
- 71–77 → Snow
- 80–82 → Showers
- 95–99 → Thunderstorm
- anything else → Unknown conditions (fallback)

## 🗂️ Project Structure

```text
weather-app/
├── index.html
├── README.md
├── LICENSE
├── css/
│   └── style.css
├── js/
│   ├── main.js                 ← entry point; orchestrates form submit + initial load
│   ├── api.js                  ← geocoding + forecast fetch, status mapping, normalized object
│   ├── ui.js                   ← DOM rendering, loading/error states, weather card + stats
│   ├── weather-codes.js        ← WMO code ranges → description + iconId
│   ├── api-notes.md            ← offline Open-Meteo endpoint reference
│   ├── api-keyed.example.js    ← preserved keyed OpenWeatherMap reference (not imported)
│   ├── config.example.js       ← key template (committed)
│   └── config.js               ← real key (gitignored, optional, not used on main)
├── assets/
│   └── icons/                  ← Font Awesome Free inline SVGs + LICENSE.txt
└── screenshots/
    ├── desktop.png
    ├── mobile.png
    └── error-state.png
```

## 🚀 Run This Branch Locally

No API key is required on `main`.

1. Clone the repository:

   ```bash
   git clone https://github.com/markocira/weather-app.git
   cd weather-app
   ```

2. Confirm you are on `main`:

   ```bash
   git checkout main
   ```

3. Serve the folder with Live Server or any local static server. Module scripts require a server; opening `index.html` directly will not work.

4. Search for a city in the search bar.

## 🔐 API Key Safety

- `js/config.js` is listed in `.gitignore` and never committed.

- `js/config.example.js` is the committed template.

- The deployed demo uses no API key at all.

- The real OpenWeatherMap key is not included in this repository.

## 🌿 Git Branch Context

- **main** — deployed keyless Open-Meteo version.

- **archive/openweathermap-keyed** — keyed OpenWeatherMap MVP archive.

- **refactor/keyless-open-meteo** — working branch for the keyless refactor.

## 📸 Screenshots

### Desktop View

![Desktop weather card](screenshots/desktop.png)

### Error State

![Error state](screenshots/error-state.png)

### Mobile View

![Mobile weather card](screenshots/mobile2.png)

![Mobile weather card](screenshots/mobile.png)

## 📄 License

MIT — see [LICENSE](LICENSE).

---
