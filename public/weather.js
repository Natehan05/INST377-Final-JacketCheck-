// make a random id for this browser so we can save cities without logging in
let deviceId = localStorage.getItem('deviceId');
if (!deviceId) {
  deviceId = crypto.randomUUID();
  localStorage.setItem('deviceId', deviceId);
}

let currentCity = '';
let chart;
let marker;

// set up the map (Leaflet), starts on College Park
const map = L.map('map').setView([38.98, -76.94], 9);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors',
}).addTo(map);

function searchCity() {
  const city = document.getElementById('city-input').value;
  loadForecast(city);
}

async function loadForecast(city) {
  document.getElementById('advice').innerHTML = 'Loading...';

  await fetch(`/forecast?city=${city}`)
    .then((result) => result.json())
    .then((data) => {
      console.log(data);

      if (data.message) {
        document.getElementById('advice').innerHTML = data.message;
        return;
      }

      // keep the state with the name so "Springfield" finds the right one later
      if (data.state) {
        currentCity = data.name + ', ' + data.state;
      } else {
        currentCity = data.name;
      }

      document.getElementById('place').innerHTML = 'Right now in ' + currentCity;
      document.getElementById('advice').innerHTML = data.advice;
      document.getElementById('current').innerHTML = `${data.temp}°F, feels like ${data.feelsLike}°F`;

      // the 3 day cards
      const dayNames = ['Today', 'Tomorrow', 'Day 3'];
      let cards = '';
      for (let i = 0; i < 3; i++) {
        const day = data.days[i];
        cards += `
          <div class="box">
            <h3>${dayNames[i]}</h3>
            <p>${day.high}° / ${day.low}° · ${day.rain}% rain</p>
            <p><strong>${day.advice}</strong></p>
          </div>`;
      }
      document.getElementById('days').innerHTML = cards;

      // bar chart of highs and lows (Chart.js)
      const highs = [];
      const lows = [];
      for (let i = 0; i < 3; i++) {
        highs.push(data.days[i].high);
        lows.push(data.days[i].low);
      }

      if (chart) {
        chart.destroy();
      }
      chart = new Chart(document.getElementById('chart'), {
        type: 'bar',
        data: {
          labels: dayNames,
          datasets: [
            { label: 'High (°F)', data: highs, backgroundColor: '#e21833' },
            { label: 'Low (°F)', data: lows, backgroundColor: '#ffd200' },
          ],
        },
      });

      // move the map to the city
      if (marker) {
        marker.remove();
      }
      marker = L.marker([data.lat, data.lon]).addTo(map);
      map.setView([data.lat, data.lon], 9);
    });
}

async function loadSavedCities() {
  await fetch(`/cities?device_id=${deviceId}`)
    .then((result) => result.json())
    .then((data) => {
      console.log(data);

      if (data.length == 0) {
        return;
      }

      const list = document.getElementById('saved-cities');
      list.innerHTML = '';

      for (let i = 0; i < data.length; i++) {
        const button = document.createElement('button');
        button.className = 'city';
        button.innerHTML = data[i].city;
        button.onclick = () => loadForecast(data[i].city);
        list.appendChild(button);
      }
    });
}

async function saveCity() {
  if (currentCity == '') {
    return;
  }

  await fetch('/city', {
    method: 'POST',
    body: JSON.stringify({
      deviceId: deviceId,
      city: currentCity,
    }),
    headers: {
      'content-type': 'application/json',
    },
  });

  await loadSavedCities();
}

window.onload = () => {
  loadSavedCities();

  // if they searched on the home page, the city is in the url
  const params = new URLSearchParams(window.location.search);
  const city = params.get('city');
  if (city) {
    document.getElementById('city-input').value = city;
    loadForecast(city);
  }
};
