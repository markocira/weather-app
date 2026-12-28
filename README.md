# 🌦️ Weather App — Archive: Keyed OpenWeatherMap MVP

> Archive branch — not the deployed version.
> `main` uses the keyless Open-Meteo refactor for public deployment.
> This branch preserves the working keyed OpenWeatherMap MVP as a reference and for local use.

## 📌 What this branch is

- A snapshot of the Weather App before the keyless Open-Meteo refactor.
- Uses OpenWeatherMap with a local API key.
- Keeps the original keyed `js/api.js` implementation and the OpenWeatherMap `main`-condition icon map.
- Intended for local development and as a reference for the keyed provider pattern.

## 🚫 What this branch is not

- Not the public demo branch.
- Not deployed to GitHub Pages.
- Not safe to deploy as-is: `js/config.js` is gitignored and absent from the repository, so a deployed build would fail with a missing module error.

## ✨ Features

- Search by city name.
- Current temperature in °C.
- Weather description and Font Awesome condition icon.
- Loading state with CSS/SVG spinner.
- Honest error states for 404, 401, 429, 5xx, and network failure.
- Mobile-first responsive layout.

## 🛠️ Tech stack

- HTML
- CSS
- Vanilla JavaScript modules (`type="module"`)
- OpenWeatherMap Current Weather API
- Font Awesome Free inline SVGs

## Project structure:

```text
weather-app/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js          ← entry point (imports everything)
│   ├── api.js           ← fetch + try/catch logic
│   ├── ui.js            ← DOM rendering, loading/error messages
│   └── config.js        ← API key (in .gitignore)
└── assets/
    └── icons/
```

## 📸 Screenshots

![Desktop weather card](screenshots/desktop.png)

![Mobile weather card](screenshots/mobile.png)

![Error state](screenshots/error-state.png)

## 🚀 Run this branch locally

1. Clone the repository:

   ```bash
   git clone https://github.com/markocira/weather-app.git
   cd weather-app
   ```

---
