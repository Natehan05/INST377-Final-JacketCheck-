# Developer Manual

This guide is for developers taking over Jacket Check. It assumes you know web development basics, but not how this project works.

## How the project is set up

```
index.js              Express server with the 3 API endpoints (built from the INST377 Week 13 template)
advice.js             Rules that turn temperature and rain chance into advice
public/               Front end: index.html, weather.html, about.html, weather.js, style.css
test/advice.test.js   Tests for advice.js
docs/schema.sql       SQL to create the database table
vercel.json           Tells Vercel to run index.js
```

The browser only talks to our Express server. The server talks to the Open-Meteo API (weather) and to Supabase (saved cities). Each browser gets a random ID stored in localStorage, so saved cities work without accounts.

## Installing

You need [Node.js](https://nodejs.org/) 18 or newer and a free [Supabase](https://supabase.com/) account.

1. Clone the repo and install the dependencies:
   ```bash
   git clone https://github.com/YOUR-USERNAME/jacket-check.git
   cd jacket-check
   npm install
   ```
2. In Supabase, create a project, open **SQL Editor**, paste in `docs/schema.sql`, and click **Run**.
3. Copy `.env.example` to `.env`. Fill in `SUPABASE_URL` and `SUPABASE_KEY` (the anon key) from **Project Settings → API** in Supabase.

## Running the app

```bash
npm start
```

This uses nodemon, so the server restarts when you change a file. Then open http://localhost:3000.

To deploy on Vercel: push the repo to GitHub, import it in Vercel, add `SUPABASE_URL` and `SUPABASE_KEY` as environment variables, and click **Deploy**.

## Running the tests

```bash
npm test
```

This runs `test/advice.test.js` with Node's built-in test runner. The tests check that `advice.js` suggests the right clothing and adds an umbrella when rain is likely.

## API

| Method | Endpoint | What it does |
|--------|----------|--------------|
| GET | `/forecast?city=College Park` | Looks up the city with the Open-Meteo Geocoding API, then gets its weather from the Open-Meteo Forecast API. Returns the city's name, state and coordinates, the current temperature and "feels like" temperature, today's advice, and 3 days of high, low, rain chance and advice. |
| GET | `/cities?device_id=...` | Reads this browser's saved cities from Supabase. |
| POST | `/city` | Saves a city to Supabase. Body: `{ "deviceId": "...", "city": "College Park, Maryland" }` |

Errors come back with a status code and `{ "message": "..." }`.

## Known bugs

- The search uses the first city Open-Meteo finds, so a plain "Springfield" may give the wrong one. Typing the state after a comma ("Springfield, Illinois") fixes it, but users have to know to do that.
- You can save the same city more than once, and there is no way to remove a saved city.
- Saved cities are tied to one browser. Clearing browser data loses them.
- Temperatures are only in °F.

## Roadmap

- Let users pick between cities with the same name
- Add a remove button and block duplicate saves
- Add a °F / °C switch
- Add hourly forecasts and tips for wind and snow
