const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const { getAdvice } = require('./advice');
require('dotenv').config();

const app = express();
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
const getJson = (url) => fetch(url).then((r) => r.json());

app.use(express.json(), express.static(__dirname + '/public'));

app.get('/', (req, res) => {
  res.sendFile('public/index.html', { root: __dirname });
});
app.get('/forecast', async (req, res) => {
  const { city } = req.query;
  const { results } = await getJson(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
  );

  if (!results?.length) return res.status(404).json({ message: `Could not find ${city}` });

  const { name, admin1: state, latitude: lat, longitude: lon } = results[0];
  const { current, daily } = await getJson(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,apparent_temperature` +
      `&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
      `&temperature_unit=fahrenheit&timezone=auto&forecast_days=3`
  );

  const days = daily.time.map((_, i) => {
    const [high, low] = [daily.temperature_2m_max[i], daily.temperature_2m_min[i]].map(Math.round);
    const rain = daily.precipitation_probability_max[i];
    return { high, low, rain, advice: getAdvice(high, rain) };
  });

  const [temp, feelsLike] = [current.temperature_2m, current.apparent_temperature].map(Math.round);

  res.json({ name, state, lat, lon, temp, feelsLike, advice: getAdvice(feelsLike, days[0].rain), days });
});

app.get('/cities', async (req, res) => {
  const { data, error } = await supabase.from('saved_cities').select().eq('device_id', req.query.device_id);
  if (error) return res.status(500).json({ message: 'Could not get your cities' });
  res.json(data);
});

app.post('/city', async (req, res) => {
  const { deviceId: device_id, city } = req.body;
  const { data, error } = await supabase.from('saved_cities').insert([{ device_id, city }]).select();
  if (error) return res.status(500).json({ message: 'Could not save your city' });
  res.json(data);
});

app.listen(process.env.PORT || 3000, () => console.log('Server running'));