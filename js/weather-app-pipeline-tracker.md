# 📊 Pipeline Tracking — Weather App Search Path

## 🎯 What This Is

> **The pipeline is the path a single search travels. Each stage is a place a bug can live.**

Use this as a **debugging map** — when the app misbehaves, identify which stage is failing before touching code.

---

## 🛤️ The 13 Stages

| #   | Stage                    | Owner               | What Happens                                                                                                                                    |
| --- | ------------------------ | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Event source**         | HTML                | `#weather-form` submit fires                                                                                                                    |
| 2   | **Handler in `main.js`** | `main.js`           | `e.preventDefault()` stops page reload; the orchestrator begins                                                                                 |
| 3   | **Guard**                | `main.js`           | Read `#city-input.value.trim()`; empty input returns early. **No fetch, no render.**                                                            |
| 4   | **Clear**                | `main.js` → `ui.js` | `clearWeather()` empties `#weather-display` before new data arrives                                                                             |
| 5   | **Orchestrator → API**   | `main.js`           | `main.js` calls `getWeather(city)`. `main.js` does **not** build the URL; `api.js` owns that.                                                   |
| 6   | **API build**            | `api.js`            | `createWeatherQueryString(city)` uses `URLSearchParams`; it is the **single encoding owner**                                                    |
| 7   | **Fetch**                | `api.js`            | `fetch(url)` returns a Promise; `await` resolves to a Response                                                                                  |
| 8   | **Status check**         | `api.js`            | `response.ok` checked **before** `.json()`                                                                                                      |
| 9   | **Parse**                | `api.js`            | `await response.json()` gives a JS object, not JSON text                                                                                        |
| 10  | **Return**               | `api.js`            | `api.js` returns the object to `main.js`; `api.js` **never touches the DOM**                                                                    |
| 11  | **Render**               | `ui.js`             | `main.js` passes the object to `renderWeather(data)`; `ui.js` uses `createElement` + `textContent` + `append`. `ui.js` **never fetches**.       |
| 12  | **Catch**                | `main.js`           | An error thrown anywhere in **5–11** lands in `main.js`'s catch; `console.log(error.message)` for now; **Phase 5 turns this into the error UI** |
| 13  | **Finally**              | `main.js`           | **Phase 5 only:** `finally` always hides `#loading-message`                                                                                     |

---

## 🧠 Pipeline Mastery Tracker

> **Tick as you prove each one.**

- [x] I can name which file owns each stage (`main` / `api` / `ui` / `config`)
- [x] I can explain why `main.js` orchestrates and `api.js`/`ui.js` do not call each other
- [x] I can explain why `clearWeather()` runs **before** `getWeather()`, not after
- [x] I can explain why `renderWeather` must **not** fetch
- [x] I can explain what happens when the guard returns early (**no fetch, no render, no error**)
- [x] I can trace an error from `api.js` to `main.js`'s catch in **one sentence**
- [x] I can explain why `api.js` **rethrows** instead of rendering the error
- [x] I can point at the exact line where a fake city becomes `"City not found"`
- [x] I can explain why Phase 5's `finally` must hide the loading element on **every path**

---

## ✅ Already Demonstrated (Phase 3)

- [x] **Stages 6–10** — build, fetch, status, parse, return
- [x] Separation of API from DOM
- [x] Encoding ownership (`URLSearchParams` in `api.js` only)
- [x] Error message honesty (rethrow, don't swallow)

---

## 🎯 Pending (Phase 4)

- [x] **Stages 1–5** — event source, handler, guard, clear, orchestrator → API
- [x] **Stages 11–12** — render, catch

---
