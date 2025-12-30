const API_KEY = "42e48095a41cbabe7dc4429f7d70aab6";

document.getElementById("searchBtn").addEventListener("click", getWeather);

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if(!city) return alert("Enter city name");

  // Current Weather
  const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
  const data = await res.json();

  if(data.cod !== 200) return alert("City not found");

  document.getElementById("city").innerText = data.name;
  document.getElementById("temp").innerText = `${Math.round(data.main.temp)}°C`;
  document.getElementById("description").innerText = data.weather[0].description;
  document.getElementById("feels").innerText = `${Math.round(data.main.feels_like)}°C`;
  document.getElementById("humidity").innerText = `${data.main.humidity}%`;
  document.getElementById("wind").innerText = `${data.wind.speed} m/s`;
  document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  // 7-Day Forecast
  const {lat, lon} = data.coord;
  const forecastRes = await fetch(`https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=current,minutely,hourly,alerts&units=metric&appid=${API_KEY}`);
  const forecastData = await forecastRes.json();

  const forecastEl = document.getElementById("forecast");
  forecastEl.innerHTML = "";

  forecastData.daily.slice(0,7).forEach(day => {
    const date = new Date(day.dt*1000).toLocaleDateString('en-US',{weekday:'short'});
    forecastEl.innerHTML += `
      <div class="forecast-card">
        <h4>${date}</h4>
        <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">
        <p>${Math.round(day.temp.day)}°C</p>
        <p>${day.weather[0].main}</p>
      </div>
    `;
  });
}
