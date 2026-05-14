const API_KEY = "1e4b5b99f0d68d24cabe4acc2f73e324"; 

async function getWeather() {
  const city = document.getElementById("city").value;

  if (!city) {
    alert("Enter city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod != 200) {
      document.getElementById("weather").innerHTML = "City not found!";
      return;
    }

    document.getElementById("weather").innerHTML = `
      <h2>${data.name}</h2>
      <h1>${data.main.temp}°C</h1>
      <p>${data.weather[0].main}</p>

      <div class="weather-info">
        <div>💧 ${data.main.humidity}%</div>
        <div>🌬️ ${data.wind.speed} m/s</div>
      </div>
    `;

  } catch (err) {
    document.getElementById("weather").innerHTML = "Error fetching data!";
  }
}