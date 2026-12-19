# Developer Manual

## Setup
You need Node.js 22+ and a Supabase account.

```
git clone https://github.com/Natehan05/INST377-Final-JacketCheck-.git
cd INST377-Final-JacketCheck-
npm install
```

Run `docs/schema.sql` in the Supabase SQL Editor. Then make a `.env` file with your `SUPABASE_URL` and `SUPABASE_KEY`.

## Run
`npm start`, then go to http://localhost:3000.

To deploy, import the repo on Vercel and add the same two keys.

## Tests
`npm test` checks the clothing advice.

## API
| Method | Route | What it does |
|---|---|---|
| GET | /forecast?city=... | Gets the weather and what to wear |
| GET | /cities?device_id=... | Gets saved cities |
| POST | /city | Saves a city |

## Known bugs
- Common city names pick the first match. Add the state to fix it.
- You can't delete saved cities.
- Only °F.

## Future plans
- Delete button
- °F / °C switch
- Hourly weather