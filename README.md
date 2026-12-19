# Jacket Check

Live site: https://YOUR-PROJECT.vercel.app

## What this is
Weather apps throw a bunch of numbers at you, which doesn't really answer the only question you care about: what should I wear?

Jacket Check keeps it simple. Type in a city, and it tells you whether to grab a coat, a jacket, a hoodie, or just a T-shirt—plus an umbrella—for today and the next three days. You can also save cities to check later without having to make an account.

There are three pages: Home, Weather (advice, a temperature chart, and a map), and About. It works smoothly on any modern phone or computer browser.

## How it works
Your browser only talks to our Express server. The server grabs live weather from Open-Meteo and saves your cities in Supabase. Instead of making you sign up, we just save a random ID in your browser (localStorage) to remember your list.

Here's what each file does:
```
index.js              The main server and API routes
advice.js             The rules that turn weather into clothing tips
public/               The frontend pages, styles, and scripts
test/advice.test.js   Tests to make sure the clothing rules work
docs/schema.sql       The SQL file to set up your database
vercel.json           Config so Vercel knows how to host the app
```

## Getting started locally

You'll need Node.js (v18 or newer) and a free Supabase account.

1. Download the code and install packages:
   ```bash
   git clone [https://github.com/YOUR-USERNAME/jacket-check.git](https://github.com/YOUR-USERNAME/jacket-check.git)
   cd jacket-check
   npm install
   ```
2. Set up the database: Open the SQL Editor in Supabase, paste in the code from docs/schema.sql, and click Run.
3. Add your keys: Copy .env.example into a new .env file, then paste in your SUPABASE_URL and SUPABASE_KEY (found in Supabase under Project Settings -> API).

## Running, testing, and deploying

- Run locally: Run npm start and open http://localhost:3000. It uses nodemon, so the server restarts on its own whenever you save changes.
- Run tests: Run npm test to check that advice.js suggests the right clothes and umbrella alerts.
- Deploy: Push your code to GitHub, import the project into Vercel, add your SUPABASE_URL and SUPABASE_KEY under environment variables, and click Deploy.

## API Routes

| Method | Route | What it does |
| :--- | :--- | :--- |
| GET | /forecast?city=College Park | Looks up the city, grabs the forecast from Open-Meteo, and returns temps, rain chances, and clothing advice for today + 3 days. |
| GET | /cities?device_id=... | Loads the saved cities for this browser. |
| POST | /city | Saves a city. Send { "deviceId": "...", "city": "College Park, Maryland" } in the body. |

If something breaks, the API sends back an error status code and a JSON message.

## Known quirks
- Same city names: Searching "Springfield" just picks the first match. Typing the state (like "Springfield, Illinois") gets the right one, though users have to know to do that.
- Simple saved list: You can save the same city twice, there's no delete button yet, and clearing your browser history wipes your list.
- Fahrenheit only: Celsius isn't an option yet.

## What's next
- Let users pick the right city from a dropdown when multiple places share a name
- Block duplicate saves and add a delete button
- Add a °F / °C switch
- Include hourly forecasts plus tips for wind and snow