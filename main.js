const dom = {
  form: document.getElementById("search-form"),
  input: document.getElementById("city-input"),
  errorMsg: document.getElementById("error-msg"),
  spinner: document.getElementById("spinner"),
  card: document.getElementById("weather-card"),

  cityName: document.getElementById("city-name"),
  regionCountry: document.getElementById("region-country"),
  localTime: document.getElementById("local-time"),

  conditionIcon: document.getElementById("condition-icon"),
  tempNow: document.getElementById("temp-now"),
  conditionText: document.getElementById("condition-text"),
  feelsLike: document.getElementById("feels-like"),

  windSpeed: document.getElementById("wind-speed"),
  windDir: document.getElementById("wind-dir"),
  windGust: document.getElementById("wind-gust"),

  humidityVal: document.getElementById("humidity-val"),
  humidityBar: document.getElementById("humidity-bar"),

  precipMm: document.getElementById("precip-mm"),
  pressureVal: document.getElementById("pressure-val"),
  visibilityVal: document.getElementById("visibility-val"),

  uvVal: document.getElementById("uv-val"),
  uvBar: document.getElementById("uv-bar"),

  cloudVal: document.getElementById("cloud-val"),
  updatedVal: document.getElementById("updated-val"),
};

dom.form.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = dom.input.value.trim();
  if (!city) return;
  getWeather(city);
});

async function getWeather(city) {
  clearError();
  toggleLoading(true);

  try {
    const url = `https://api.weatherapi.com/v1/current.json?key=${WEATHER_API_KEY}&q=${encodeURIComponent(
      city
    )}&aqi=no`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.error) {
      throw new Error(data.error.message || "City not found.");
    }

    renderWeather(data);
  } catch (err) {
    showError(err.message || "Something went wrong. Please try again.");
    dom.card.classList.add("hidden");
  } finally {
    toggleLoading(false);
  }
}

function renderWeather(data) {
  const { location, current } = data;

  dom.cityName.textContent = location.name;
  dom.regionCountry.textContent = `${location.region}, ${location.country}`;
  dom.localTime.textContent = `Local time: ${location.localtime}`;

  dom.conditionIcon.src = current.condition.icon.startsWith("http")
    ? current.condition.icon
    : `https:${current.condition.icon}`;
  dom.conditionIcon.alt = current.condition.text;

  dom.tempNow.textContent = `${Math.round(current.temp_c)}°C`;
  dom.conditionText.textContent = current.condition.text;
  dom.feelsLike.textContent = `Feels like ${Math.round(
    current.feelslike_c
  )}°C`;

  dom.windSpeed.textContent = `${current.wind_kph} km/h (${current.wind_mph} mph)`;
  dom.windDir.textContent = `Direction: ${current.wind_dir} (${current.wind_degree}°)`;
  dom.windGust.textContent = `Gust: ${current.gust_kph} km/h`;

  dom.humidityVal.textContent = `${current.humidity}%`;
  dom.humidityBar.style.width = `${current.humidity}%`;

  dom.precipMm.textContent = `${current.precip_mm} mm`;
  dom.pressureVal.textContent = `${current.pressure_mb} mb`;
  dom.visibilityVal.textContent = `${current.vis_km} km`;

  dom.uvVal.textContent = `${current.uv} (${uvLabel(current.uv)})`;
  dom.uvBar.style.width = `${Math.min(current.uv * 10, 100)}%`;

  dom.cloudVal.textContent = `${current.cloud}%`;
  dom.updatedVal.textContent = current.last_updated;

  dom.card.classList.remove("hidden");
}

function uvLabel(uv) {
  if (uv <= 2) return "Low";
  if (uv <= 5) return "Moderate";
  if (uv <= 7) return "High";
  if (uv <= 10) return "Very High";
  return "Extreme";
}

function toggleLoading(isLoading) {
  dom.spinner.classList.toggle("hidden", !isLoading);
  if (isLoading) dom.card.classList.add("hidden");
}

function showError(message) {
  dom.errorMsg.textContent = message;
  dom.errorMsg.classList.remove("hidden");
}

function clearError() {
  dom.errorMsg.textContent = "";
  dom.errorMsg.classList.add("hidden");
}