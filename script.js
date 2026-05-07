const apiKey = "c5223b94a047e949253e77adef2e1989";

let map = L.map('map').setView([20, 77], 4);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

async function getWeather() {

  const city = document.getElementById("city").value;

  try {

    const url =
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    console.log(data);

    if (data.cod != 200) {
      document.getElementById("weatherBox").innerHTML =
        `❌ Error: ${data.message}`;
      return;
    }

    const temp = data.main.temp;
    const weather = data.weather[0].main;

    const lat = data.coord.lat;
    const lon = data.coord.lon;

    document.getElementById("weatherBox").innerHTML = `
      <h2>${city}</h2>
      <p>🌡 Temperature: ${temp}°C</p>
      <p>☁ Condition: ${weather}</p>
    `;

    let warning = "";

    if (
      weather.toLowerCase().includes("rain") ||
      weather.toLowerCase().includes("storm")
    ) {
      warning = "⚠ Heavy rain risk. Carry umbrella!";
    } else {
      warning = "✅ Low rain risk.";
    }

    document.getElementById("weatherBox").innerHTML += `
      <p>${warning}</p>
    `;

    map.setView([lat, lon], 10);

    L.marker([lat, lon])
      .addTo(map)
      .bindPopup(city)
      .openPopup();

  } catch (error) {

    console.log(error);

    document.getElementById("weatherBox").innerHTML =
      "❌ Something went wrong.";

  }
}