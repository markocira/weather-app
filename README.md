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

- Remembers last searched city via localStorage and reloads weather on refresh.

## 🛠️ Tech stack

- **HTML5**: Semantic form, labels and live-region containers.

- **CSS3**: Mobile-first styling, CSS variables, Flexbox, `clamp()`, and media queries.

- **Vanilla JavaScript (ES6+)**: Modules, `fetch`, `async/await`, `try/catch/finally`, `URLSearchParams`, and DOM rendering with `createElement` + `appendChild` + `textContent`.

- **OpenWeatherMap API**: Keyed Current Weather endpoint.

- **Font Awesome Free**: Local inline SVGs with license file included.

## 🧠 Architecture & Best Practices

- **Separation of Concerns**: `api.js` owns fetching and status mapping; `ui.js` owns DOM rendering; `main.js` orchestrates.

- **Config Pattern**: `config.js` is gitignored; `config.example.js` is committed as the safe template.

- **XSS-Safe Rendering**: API and user data use `textContent`; **only** hardcoded static SVG markup uses `innerHTML`.

- **URL Encoding**: `URLSearchParams` is the single encoding owner for the query string.

- **Status Handling**: `response.ok` is checked before `.json()`; non-OK statuses map to
  honest messages.

- **Error Boundary**: `main.js` catches rethrown errors from `api.js`; `api.js` never touches the DOM.

## 🔐 API Key Safety

- `js/config.js` is listed in .gitignore.

- Never commit `js/config.js`.

- `js/config.example.js` is the committed template.

- The real API key is not included in this repository.

## 🌿 Git Branch Context

- **main** — deployed keyless Open-Meteo version.

- **archive/openweathermap-keyed** — this keyed MVP archive.

- **refactor/keyless-open-meteo** — working branch for the keyless refactor.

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

## 🚀 Run this branch locally

### Local Setup:

This branch is not deployed to GitHub Pages because it imports a gitignored `js/config.js`.

1. Clone the repository:

   ```bash
   git clone https://github.com/markocira/weather-app.git
   cd weather-app
   ```

2. Switch to this branch:

   ```bash
   git checkout archive/openweathermap-keyed
   ```

3. Create your local config file:
   ```bash
   cp js/config.example.js js/config.js
   ```
4. Add your OpenWeatherMap API key to `js/config.js`.

5. Serve the folder with Live Server or any local static server. Module scripts require a server; opening `index.html` directly will not work.

6. Search for a city with the search bar.

## 📸 Screenshots

### Desktop View

![Desktop weather card](screenshots/desktop.png)

### Mobile View

![Mobile weather card](screenshots/mobile.png)

### Error State

![Error state](screenshots/error-state.png)

## 📄 License

MIT — see [LICENSE](LICENSE).

---
