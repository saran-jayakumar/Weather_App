const apiKey = "b6c0b4454d5bc7be84d8681a55d225b7";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  }
});

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    showWeather(data);
  } catch (error) {
    weatherInfo.style.display = "block";
    weatherInfo.innerHTML = `<p>${error.message}</p>`;
  }
}

function showWeather(data) {
  const { name } = data;
  const { temp, temp_min, temp_max, humidity } = data.main;
  const { description, icon } = data.weather[0];

  weatherInfo.style.display = "block";
  weatherInfo.innerHTML = `
    <h3>${name}</h3>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
    <p>${description.charAt(0).toUpperCase() + description.slice(1)}</p>
    <p><strong>Temperature:</strong> ${temp.toFixed(1)}°C</p>
    <p><strong>Min:</strong> ${temp_min.toFixed(1)}°C | <strong>Max:</strong> ${temp_max.toFixed(1)}°C</p>
    <p><strong>Humidity:</strong> ${humidity}%</p>
    `;
}
