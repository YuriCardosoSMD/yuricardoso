const WMO_WEATHER_MAP = {
  0: { desc: "Céu limpo", icon: "01d" },
  1: { desc: "Predominantemente limpo", icon: "02d" },
  2: { desc: "Parcialmente nublado", icon: "03d" },
  3: { desc: "Nublado", icon: "04d" },
  45: { desc: "Neblina", icon: "50d" },
  48: { desc: "Nevoeiro com geada", icon: "50d" },
  51: { desc: "Garoa leve", icon: "09d" },
  53: { desc: "Garoa moderada", icon: "09d" },
  55: { desc: "Garoa intensa", icon: "09d" },
  61: { desc: "Chuva leve", icon: "10d" },
  63: { desc: "Chuva moderada", icon: "10d" },
  65: { desc: "Chuva forte", icon: "10d" },
  71: { desc: "Neve leve", icon: "13d" },
  73: { desc: "Neve moderada", icon: "13d" },
  75: { desc: "Neve forte", icon: "13d" },
  80: { desc: "Pancadas de chuva leves", icon: "09d" },
  81: { desc: "Pancadas de chuva moderadas", icon: "09d" },
  82: { desc: "Pancadas de chuva fortes", icon: "09d" },
  95: { desc: "Trovoada", icon: "11d" },
  96: { desc: "Trovoada com granizo leve", icon: "11d" },
  99: { desc: "Trovoada com granizo forte", icon: "11d" },
};

const cityInput = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search");

const cityElement = document.querySelector("#city");
const tempElement = document.querySelector("#temperature span");
const descElement = document.querySelector("#description");
const weatherIconElement = document.querySelector("#weather-icon");
const countryElement = document.querySelector("#country");
const umidityElement = document.querySelector("#umidity span");
const windElement = document.querySelector("#wind span");

const weatherContainer = document.querySelector("#weather-data");
const errorMessageContainer = document.querySelector("#error-message");
const loader = document.querySelector("#loader");
const suggestionContainer = document.querySelector("#suggestions");
const suggestionButtons = document.querySelectorAll("#suggestions button");

const getWeatherData = async (city) => {
  const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=pt&format=json`;
  const geoRes = await fetch(geoURL);
  if (!geoRes.ok) {
    throw new Error(`Geocoding HTTP ${geoRes.status}`);
  }

  const geoData = await geoRes.json();
  const place = geoData.results && geoData.results[0];
  if (!place) {
    return null;
  }

  const forecastURL = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;
  const weatherRes = await fetch(forecastURL);
  if (!weatherRes.ok) {
    throw new Error(`Forecast HTTP ${weatherRes.status}`);
  }

  const weatherData = await weatherRes.json();
  return { place, current: weatherData.current };
};

const showErrorMessage = () => {
  errorMessageContainer.classList.remove("hide");
};

const hideInformation = () => {
  errorMessageContainer.classList.add("hide");
  weatherContainer.classList.add("hide");
  suggestionContainer.classList.add("hide");
};

const showWeatherData = async (rawCity) => {
  const city = rawCity.trim();
  if (!city) {
    return;
  }

  hideInformation();
  loader.classList.remove("hide");

  try {
    const result = await getWeatherData(city);

    if (!result || !result.current) {
      showErrorMessage();
      return;
    }

    const { place, current } = result;
    const condition = WMO_WEATHER_MAP[current.weather_code] || {
      desc: "Condição climática atual",
      icon: "02d",
    };

    cityElement.textContent = place.name;
    tempElement.textContent = String(Math.round(current.temperature_2m));
    descElement.textContent = condition.desc;
    weatherIconElement.setAttribute(
      "src",
      `https://openweathermap.org/img/wn/${condition.icon}.png`
    );
    weatherIconElement.setAttribute("alt", condition.desc);

    if (place.country_code) {
      countryElement.setAttribute(
        "src",
        `https://flagcdn.com/w40/${place.country_code.toLowerCase()}.png`
      );
      countryElement.setAttribute("alt", `Bandeira ${place.country || place.country_code}`);
      countryElement.classList.remove("hide");
      countryElement.onerror = () => countryElement.classList.add("hide");
    } else {
      countryElement.classList.add("hide");
    }

    umidityElement.textContent = `${Math.round(current.relative_humidity_2m)}%`;
    windElement.textContent = `${Math.round(current.wind_speed_10m)}km/h`;

    weatherContainer.classList.remove("hide");
  } catch (error) {
    console.error("Erro ao consultar clima:", error);
    showErrorMessage();
  } finally {
    loader.classList.add("hide");
  }
};

searchBtn.addEventListener("click", (e) => {
  e.preventDefault();
  showWeatherData(cityInput.value);
});

cityInput.addEventListener("keyup", (e) => {
  if (e.code === "Enter") {
    showWeatherData(e.target.value);
  }
});

suggestionButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const city = btn.getAttribute("id") || "";
    showWeatherData(city);
  });
});
