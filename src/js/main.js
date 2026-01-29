"use strict";

import API from "./API.js";
import LocalStorage from "./Storage.js";
import DisplayDashboard from "./views/DashboardView.js";
import DisplayDiscovery from "./views/DiscoveryView.js";
import DisplaySavedPlans from "./views/PlansView.js";
import Swal from "https://cdn.jsdelivr.net/npm/sweetalert2@11.10.5/+esm";

// get dropdowns and their values
const dropDown = document.getElementById("global-country");
const yearDropdown = document.getElementById("global-year");
const cityDropDown = document.getElementById("global-city");
const globalSearchBtn = document.getElementById("global-search-btn");
let globalCity;
let globalYear;
let globalCountryCode;
let globalCurrencyCode = "USD";

let currentView = "dashboard-view";
let currentLink = "dashboard-link";

let displayDashboard = new DisplayDashboard();
let myInterval = displayDashboard.displayLocalTime();

let countries = [];
let flags = [];

let fetch = new API();
countries = await fetch.getCountries();
await getFlags(countries);

// if country selected --> make a real time clock for the country
setInterval(function () {
  let countryClock = document.getElementById("country-local-time");
  let countryOffsetStr;
  if (countryClock) {
    countryOffsetStr = document.getElementById("country-time-offset").innerText; // UTC-02:00
    console.log(countryOffsetStr);

    const offset = parseInt(countryOffsetStr.replace("UTC", "")); // -02

    const localTime = new Date();

    const utcTime = localTime.getTime() + localTime.getTimezoneOffset() * 60000;
    const TargetTime = new Date(utcTime + 3600000 * offset);
    countryClock.innerText = TargetTime.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }
}, 1000);

dropDown.addEventListener("input", async function () {
  let countryDetails = await fetch.getCountryDetails(dropDown.value);
  displayDashboard.showCitiesDropdown(countryDetails[0]);
  displayDashboard.showSelectedDestination(countryDetails[0]);
});

window.clearSelected = clearSelected;
function clearSelected() {
  dropDown.value = "";
  cityDropDown.value = "";
  yearDropdown.value = "2026";
  document.getElementById("selected-destination").classList.add("d-none");
  document.getElementById("holidays-selection").classList.add("d-none");
  document.getElementById("events-selection").classList.add("d-none");
  document.getElementById("lw-content").classList.add("d-none");
  document.getElementById("weekends-selection").classList.add("d-none");
  document.getElementById("weather-selection").classList.add("d-none");
  document.getElementById("sun-times-selection").classList.add("d-none");

  document.getElementById("holidays-content").innerHTML = "";
  document
    .getElementById("dashboard-country-info-section")
    .classList.add("d-none");
  globalCity = null;
  globalYear = 2026;
  globalCountryCode = null;
  globalCurrencyCode = "USD";
}

globalSearchBtn.addEventListener("click", async function () {
  globalYear = yearDropdown.value;
  globalCountryCode = dropDown.value;
  globalCity = cityDropDown.value;
  if (globalCountryCode) {
    let countryDetails = await fetch.getCountryDetails(globalCountryCode);
    displayDashboard.showCountryInfo(countryDetails[0]);
    document.getElementById("selected-destination").classList.remove("d-none");
    document
      .getElementById("dashboard-country-info-section")
      .classList.remove("d-none");
    globalCurrencyCode = Object.keys(countryDetails[0].currencies)[0];
  } else {
    console.log("select first");
  }
});

displayDashboard.showCountryDropdown(countries, flags);

async function getFlags(countries) {
  for (let country = 0; country < countries.length; country++) {
    let code = countries[country].countryCode;
    let flag = await fetch.getFlag40(code.toLowerCase());

    flags.push(flag);
  }
}

window.showNeighbourInfo = showNeighbourInfo;

async function showNeighbourInfo(code) {
  let countryDetails = await fetch.getCountryDetails(code);
  displayDashboard.showCountryInfo(countryDetails[0]);
}

window.showView = function (id) {
  let lastView = document.getElementById(currentView);
  lastView.classList.remove("active");
  currentView = id;
  document.getElementById(currentView).classList.add("active");
  let header = document.getElementById("top-header");
  switch (currentView) {
    case "dashboard-view":
      header.innerHTML = `<button id="mobile-menu-btn" class="mobile-menu-btn">
            <i class="fa-solid fa-bars"></i>
          </button>

          <div class="header-title">
            <h1 id="page-title">Dashboard</h1>
            <p id="page-subtitle">
              Welcome back! Ready to plan your next adventure?
            </p>
          </div>

          <div class="header-actions">
            <div class="header-datetime">
              <i class="fa-regular fa-clock"></i>
              <span id="current-datetime">Sat, Jan 25, 08:30 AM</span>
            </div>
          </div>`;
      document.getElementById(`${currentLink}`).classList.remove("active");
      document.getElementById(`dashboard-link`).classList.add("active");
      currentLink = "dashboard-link";
      break;
    case "holidays-view":
      header.innerHTML = `<button id="mobile-menu-btn" class="mobile-menu-btn">
            <i class="fa-solid fa-bars"></i>
          </button>

          <div class="header-title">
            <h1 id="page-title">Holidays</h1>
            <p id="page-subtitle">
              Explore public holidays around the world
            </p>
          </div>

          <div class="header-actions">
            <div class="header-datetime">
              <i class="fa-regular fa-clock"></i>
              <span id="current-datetime">Sat, Jan 25, 08:30 AM</span>
            </div>
          </div>`;
      document.getElementById(`${currentLink}`).classList.remove("active");
      document.getElementById(`holidays-link`).classList.add("active");
      currentLink = "holidays-link";
      break;
    case "events-view":
      header.innerHTML = `<button id="mobile-menu-btn" class="mobile-menu-btn">
            <i class="fa-solid fa-bars"></i>
          </button>

          <div class="header-title">
            <h1 id="page-title">Events</h1>
            <p id="page-subtitle">
              Find concerts, sports, and entertainment
            </p>
          </div>

          <div class="header-actions">
            <div class="header-datetime">
              <i class="fa-regular fa-clock"></i>
              <span id="current-datetime">Sat, Jan 25, 08:30 AM</span>
            </div>
          </div>`;
      document.getElementById(`${currentLink}`).classList.remove("active");
      document.getElementById(`events-link`).classList.add("active");
      currentLink = "events-link";
      break;
    case "long-weekends-view":
      header.innerHTML = `<button id="mobile-menu-btn" class="mobile-menu-btn">
            <i class="fa-solid fa-bars"></i>
          </button>

          <div class="header-title">
            <h1 id="page-title">Long Weekends</h1>
            <p id="page-subtitle">
              Find the perfect mini-trip opportunities
            </p>
          </div>

          <div class="header-actions">
            <div class="header-datetime">
              <i class="fa-regular fa-clock"></i>
              <span id="current-datetime">Sat, Jan 25, 08:30 AM</span>
            </div>
          </div>`;
      document.getElementById(`${currentLink}`).classList.remove("active");
      document.getElementById(`weekends-link`).classList.add("active");
      currentLink = "weekends-link";
      break;
    case "weather-view":
      header.innerHTML = `<button id="mobile-menu-btn" class="mobile-menu-btn">
            <i class="fa-solid fa-bars"></i>
          </button>

          <div class="header-title">
            <h1 id="page-title">Weather</h1>
            <p id="page-subtitle">
              Check forecasts for any destination
            </p>
          </div>

          <div class="header-actions">
            <div class="header-datetime">
              <i class="fa-regular fa-clock"></i>
              <span id="current-datetime">Sat, Jan 25, 08:30 AM</span>
            </div>
          </div>`;
      document.getElementById(`${currentLink}`).classList.remove("active");
      document.getElementById(`weather-link`).classList.add("active");
      currentLink = "weather-link";
      break;
    case "sun-times-view":
      header.innerHTML = `<button id="mobile-menu-btn" class="mobile-menu-btn">
            <i class="fa-solid fa-bars"></i>
          </button>

          <div class="header-title">
            <h1 id="page-title">Sun Times</h1>
            <p id="page-subtitle">
              Check sunrise and sunset times worldwide
            </p>
          </div>

          <div class="header-actions">
            <div class="header-datetime">
              <i class="fa-regular fa-clock"></i>
              <span id="current-datetime">Sat, Jan 25, 08:30 AM</span>
            </div>
          </div>`;
      document.getElementById(`${currentLink}`).classList.remove("active");
      document.getElementById(`sun-times-link`).classList.add("active");
      currentLink = "sun-times-link";
      break;
    case "currency-view":
      header.innerHTML = `<button id="mobile-menu-btn" class="mobile-menu-btn">
            <i class="fa-solid fa-bars"></i>
          </button>

          <div class="header-title">
            <h1 id="page-title">Currency</h1>
            <p id="page-subtitle">
              Convert currencies with live exchange rates
            </p>
          </div>

          <div class="header-actions">
            <div class="header-datetime">
              <i class="fa-regular fa-clock"></i>
              <span id="current-datetime">Sat, Jan 25, 08:30 AM</span>
            </div>
          </div>`;
      document.getElementById(`${currentLink}`).classList.remove("active");
      document.getElementById(`currency-link`).classList.add("active");
      currentLink = "currency-link";
      break;
    case "my-plans-view":
      header.innerHTML = `<button id="mobile-menu-btn" class="mobile-menu-btn">
            <i class="fa-solid fa-bars"></i>
          </button>

          <div class="header-title">
            <h1 id="page-title">My Plans</h1>
            <p id="page-subtitle">
              Your saved holidays and events
            </p>
          </div>

          <div class="header-actions">
            <div class="header-datetime">
              <i class="fa-regular fa-clock"></i>
              <span id="current-datetime">Sat, Jan 25, 08:30 AM</span>
            </div>
          </div>`;
      document.getElementById(`${currentLink}`).classList.remove("active");
      document.getElementById(`my-plans-link`).classList.add("active");
      currentLink = "my-plans-link";
      break;
  }
  clearInterval(myInterval);
  myInterval = displayDashboard.displayLocalTime();
};

// ----------------------------- Disvovery ------------------

// Holidays

let displayDiscovery = new DisplayDiscovery();
let holidays;
const holidaysLink = document.getElementById("holidays-link");

holidaysLink.addEventListener("click", async function () {
  document.getElementById("loading-overlay").classList.remove("hidden");

  try {
    if (!globalCountryCode) {
      document.getElementById("holidays-content").innerHTML =
        "<p>Choose a country and city.</p>";
      return;
    }
    let countryDetails = await fetch.getCountryDetails(globalCountryCode);
    console.log(countryDetails);
    displayDiscovery.showHolidaysCountry(countryDetails[0], globalYear);

    holidays = await fetch.getCountryHolidays(globalYear, globalCountryCode);

    displayDiscovery.displayHolidays(holidays);
  } catch (error) {
    console.log("An error occurred while fetching holidays:", error);
  } finally {
    document.getElementById("loading-overlay").classList.add("hidden");
  }
});

// Events

let EventsLink = document.getElementById("events-link");
EventsLink.addEventListener("click", async function () {
  document.getElementById("loading-overlay").classList.remove("hidden");
  try {
    if (globalCountryCode) {
      const countryDetails = await fetch.getCountryDetails(globalCountryCode);
      displayDiscovery.showEventsCountry(countryDetails[0]);
      let countryEvents = await fetch.getCountryEvents(
        globalCountryCode,
        globalCity,
      );
      displayDiscovery.displayEvents(countryEvents);
    } else {
      document.getElementById("events-content").innerHTML =
        "<p>Choose a country and city.</p>";
    }
  } catch (error) {
    console.log("An error occurred while fetching events:", error);
  } finally {
    document.getElementById("loading-overlay").classList.add("hidden");
  }
});

// Long Weekends

let WeekendsLink = document.getElementById("weekends-link");
WeekendsLink.addEventListener("click", async function () {
  document.getElementById("loading-overlay").classList.remove("hidden");
  try {
    if (globalCountryCode) {
      const countryDetails = await fetch.getCountryDetails(globalCountryCode);
      displayDiscovery.showWeekendsCountry(countryDetails[0], globalYear);
      let countryWeekends = await fetch.getCountryWeekends(
        globalCountryCode,
        globalYear,
      );
      if (countryWeekends) {
        displayDiscovery.displayWeekends(countryWeekends);
      } else {
        document.getElementById("lw-content").innerHTML =
          "<p>No long weekends found for this location and year.</p>";
      }
    } else {
      document.getElementById("lw-content").innerHTML =
        "<p>Choose a country and city.</p>";
    }
  } catch (error) {
    console.log("An error occurred while fetching long weekends:", error);
  } finally {
    document.getElementById("loading-overlay").classList.add("hidden");
  }
});

// Weather

let WeatherLink = document.getElementById("weather-link");
WeatherLink.addEventListener("click", async function () {
  document.getElementById("loading-overlay").classList.remove("hidden");
  try {
    if (globalCountryCode) {
      document.getElementById("weather-selection").classList.remove("d-none");
      const countryDetails = await fetch.getCountryDetails(globalCountryCode);
      displayDiscovery.showWeatherCountry(countryDetails[0]);

      const foreCast = await fetch.getForecast(
        countryDetails[0].capitalInfo.latlng,
      );
      displayDiscovery.displayWeather(foreCast, globalCity);
    } else {
      document.getElementById("weather-content").innerHTML =
        "<p>Choose a country and city.</p>";
    }
  } catch (error) {
    console.log("An error occurred while fetching weather:", error);
  } finally {
    document.getElementById("loading-overlay").classList.add("hidden");
  }
});

// Sun Times

let sunTimesLink = document.getElementById("sun-times-link");
sunTimesLink.addEventListener("click", async function () {
  document.getElementById("loading-overlay").classList.remove("hidden");
  try {
    if (globalCountryCode) {
      const countryDetails = await fetch.getCountryDetails(globalCountryCode);
      displayDiscovery.showSunTimesCountry(countryDetails[0], globalCity);
      const sunTimes = await fetch.getSunTimes(
        countryDetails[0].capitalInfo.latlng,
        getCountryTime(
          parseInt(countryDetails[0].timezones[0].replace("UTC", "")),
        ),
      );
      displayDiscovery.displaySunTimes(
        sunTimes,
        getCountryTime(
          parseInt(countryDetails[0].timezones[0].replace("UTC", "")),
        ),
        globalCity,
      );
    } else {
      document.getElementById("sun-times-content").innerHTML =
        "<p>Choose a country and city.</p>";
    }
  } catch (error) {
    console.log("An error occurred while fetching sun times:", error);
  } finally {
    document.getElementById("loading-overlay").classList.add("hidden");
  }
});

function getCountryTime(offset) {
  const localTime = new Date();
  console.log(localTime);

  const utcTime = localTime.getTime() + localTime.getTimezoneOffset() * 60000;
  const TargetTime = new Date(utcTime + 3600000 * offset);
  const date = TargetTime.toLocaleTimeString("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const [month, day, year] = date.split(",")[0].split("/");
  return [`${year}-${month}-${day}`, TargetTime];
}

// ----------------------------- My Plans And Storage ------------------
let plansView = new DisplaySavedPlans();
const storage = new LocalStorage();
plansView.displayPlans();
window.saveToMyPlans = function (item, type) {
  const myPlans = storage.setOrGetPlans();
  const object = JSON.parse(decodeURIComponent(item).replace(/^'|'$/g, ""));
  for (let i = 0; i < myPlans.holidays.length; i++) {
    if (myPlans.holidays[i].localName === object.localName) {
      Swal.fire({
        title: "Already saved!",
        text: "This holiday is Already saved to My Plans.",
        icon: "info",
        timer: 1500,
        showConfirmButton: false,
      });
      return;
    }
  }
  for (let i = 0; i < myPlans.events.length; i++) {
    if (myPlans.events[i].id === object.id) {
      Swal.fire({
        title: "Already saved!",
        text: "This event is Already saved to My Plans.",
        icon: "info",
        timer: 1500,
        showConfirmButton: false,
      });
      return;
    }
  }
  for (let i = 0; i < myPlans.longWeekends.length; i++) {
    if (myPlans.longWeekends[i].startDate === object.startDate) {
      Swal.fire({
        title: "Already saved!",
        text: "The weekend has been added to My Plans.",
        icon: "info",
        timer: 1500,
        showConfirmButton: false,
      });
      return;
    }
  }
  storage.setOrGetPlans(object, type);
  plansView.displayPlans();
};

window.deleteAllPlans = async function () {
  const plans = storage.setOrGetPlans();
  if (
    plans.holidays.length === 0 &&
    plans.events.length === 0 &&
    plans.longWeekends.length === 0
  ) {
    Swal.fire({
      title: "No Plans",
      text: "There are no saved plans to clear.",
      icon: "info",
      confirmButtonColor: "#3B82F6",
    });
  } else {
    await Swal.fire({
      title: "Clear All Plans?",
      text: "This will permanently delete all your saved plans. This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#EF4443",
      cancelButtonColor: "#63748B",
      confirmButtonText: "Yes, Clear all!",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Cleared!",
          text: "All your plans have been removed.",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
    storage.deleteAllPlans();
    plansView.displayPlans();
  }
};

window.removePlan = async function (itemNameOrDate, type) {
  const plans = storage.setOrGetPlans();
  if (type === "holidays") {
    for (let i = 0; i < plans.holidays.length; i++) {
      if (plans.holidays[i].localName === itemNameOrDate) {
        await Swal.fire({
          title: "Remove Plan?",
          text: "Are you sure you want to remove this plan?",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#EF4443",
          cancelButtonColor: "#63748B",
          confirmButtonText: "Yes, remove it!",
        }).then((result) => {
          if (result.isConfirmed) {
            Swal.fire({
              title: "Removed!",
              text: "The plan has been removed.",
              icon: "success",
              timer: 1500,
              showConfirmButton: false,
            });
            plans.holidays.splice(i, 1);
            localStorage.setItem("myPlans", JSON.stringify(plans));

            window.displayStoredPlans(lastPlanType);
          }
        });
        break;
      }
    }
  } else if (type === "events") {
    for (let i = 0; i < plans.events.length; i++) {
      if (plans.events[i].id === itemNameOrDate) {
        await Swal.fire({
          title: "Remove Plan?",
          text: "Are you sure you want to remove this plan?",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#EF4443",
          cancelButtonColor: "#63748B",
          confirmButtonText: "Yes, remove it!",
        }).then((result) => {
          if (result.isConfirmed) {
            Swal.fire({
              title: "Removed!",
              text: "The plan has been removed.",
              icon: "success",
              timer: 1500,
              showConfirmButton: false,
            });
            plans.events.splice(i, 1);
            localStorage.setItem("myPlans", JSON.stringify(plans));

            window.displayStoredPlans(lastPlanType);
          }
        });
        break;
      }
    }
  } else if (type === "weekends") {
    for (let i = 0; i < plans.longWeekends.length; i++) {
      if (plans.longWeekends[i].startDate === itemNameOrDate) {
        await Swal.fire({
          title: "Remove Plan?",
          text: "Are you sure you want to remove this plan?",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#EF4443",
          cancelButtonColor: "#63748B",
          confirmButtonText: "Yes, remove it!",
        }).then((result) => {
          if (result.isConfirmed) {
            Swal.fire({
              title: "Removed!",
              text: "The plan has been removed.",
              icon: "success",
              timer: 1500,
              showConfirmButton: false,
            });
            plans.longWeekends.splice(i, 1);
            localStorage.setItem("myPlans", JSON.stringify(plans));

            window.displayStoredPlans(lastPlanType);
          }
        });
        break;
      }
    }
  }
};

// ----------------------------- Manage Plans Type ------------------
let lastPlanType = "all";
window.displayStoredPlans = displayStoredPlans;
function displayStoredPlans(type) {
  let currentPlanType = type;
  const lastPlansFilter = document.getElementById(
    `${lastPlanType}-plans-filter`,
  );
  lastPlansFilter.classList.remove("active");
  const currentPlansFilter = document.getElementById(
    `${currentPlanType}-plans-filter`,
  );
  currentPlansFilter.classList.add("active");
  plansView.displayPlans(type);
  lastPlanType = currentPlanType;
}

// ----------------------------- Currency Converter ------------------
window.selectCurrency = selectCurrency;
const popularCurrencies = document.getElementById("popular-currencies");
initCurrencyConverter();
async function initCurrencyConverter() {
  const sourceCurrencySelect = document.getElementById("currency-from");
  const targetCurrencySelect = document.getElementById("currency-to");
  const rates = await fetch.getExchangeRates();
  const currencies = Object.keys(rates.conversion_rates);

  currencies.forEach((currency) => {
    const option1 = document.createElement("option");
    const option2 = document.createElement("option");
    option1.value = currency;
    option1.text = currency;
    option2.value = currency;
    option2.text = currency;
    sourceCurrencySelect.appendChild(option1);
    targetCurrencySelect.appendChild(option2);
  });
  targetCurrencySelect.value = "";

  popularCurrencies.innerHTML = `
  <div onclick="selectCurrency('EUR')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/eu.png"
                    alt="EUR"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">EUR</div>
                    <div class="name">Euro</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.EUR}</div>
                </div>
                <div onclick="selectCurrency('GBP')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/gb.png"
                    alt="GBP"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">GBP</div>
                    <div class="name">British Pound</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.GBP}</div>
                </div>
                <div onclick="selectCurrency('EGP')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/eg.png"
                    alt="EGP"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">EGP</div>
                    <div class="name">Egyptian Pound</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.EGP}</div>
                </div>
                <div onclick="selectCurrency('AED')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/ae.png"
                    alt="AED"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">AED</div>
                    <div class="name">UAE Dirham</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.AED}</div>
                </div>
                <div onclick="selectCurrency('SAR')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/sa.png"
                    alt="SAR"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">SAR</div>
                    <div class="name">Saudi Riyal</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.SAR}</div>
                </div>
                <div onclick="selectCurrency('JPY')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/jp.png"
                    alt="JPY"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">JPY</div>
                    <div class="name">Japanese Yen</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.JPY}</div>
                </div>
                <div onclick="selectCurrency('CAD')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/ca.png"
                    alt="CAD"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">CAD</div>
                    <div class="name">Canadian Dollar</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.CAD}</div>
                </div>
                <div onclick="selectCurrency('INR')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/in.png"
                    alt="INR"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">INR</div>
                    <div class="name">Indian Rupee</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.INR}</div>
                </div>
  `;
}

const convertBtn = document.getElementById("convert-btn");
convertBtn.addEventListener("click", async function () {
  document.getElementById("loading-overlay").classList.remove("hidden");
  const amountInput = document.getElementById("currency-amount");
  const sourceCurrency = document.getElementById("currency-from").value;
  const targetCurrency = document.getElementById("currency-to").value;
  const amount = parseFloat(amountInput.value);
  if (isNaN(amount) || amount <= 0 || targetCurrency == "") {
    Swal.fire({
      title: "Invalid Amount",
      text: "Please enter a valid amount greater than zero.",
      icon: "error",
      confirmButtonColor: "#3B82F6",
    });
  } else {
    const conversion = await fetch.convertCurrency(
      amount,
      sourceCurrency,
      targetCurrency,
    );
    console.log(conversion);

    const resultDiv = document.getElementById("currency-result");
    resultDiv.innerHTML = `
                <div class="conversion-display">
                  <div class="conversion-from">
                    <span class="amount">${amount.toFixed(2)}</span>
                    <span class="currency-code">${sourceCurrency}</span>
                  </div>
                  <div class="conversion-equals">
                    <i class="fa-solid fa-equals"></i>
                  </div>
                  <div class="conversion-to">
                    <span class="amount">${conversion.conversion_result.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    <span class="currency-code">${targetCurrency}</span>
                  </div>
                </div>
                <div class="exchange-rate-info">
                  <p>1 ${sourceCurrency} = ${conversion.conversion_rate.toFixed(2)} ${targetCurrency}</p>
                  <small>Last updated: ${new Date(conversion.time_last_update_utc).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</small>
                </div>
    `;
    resultDiv.classList.remove("hidden");
  }
  document.getElementById("loading-overlay").classList.add("hidden");
});

const sourceCurrencySelect = document.getElementById("currency-from");
sourceCurrencySelect.addEventListener("change", async function () {
  document.getElementById("loading-overlay").classList.remove("hidden");

  const rates = await fetch.getExchangeRates(sourceCurrencySelect.value);
  popularCurrencies.innerHTML = `
                <div onclick="selectCurrency('EUR')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/eu.png"
                    alt="EUR"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">EUR</div>
                    <div class="name">Euro</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.EUR}</div>
                </div>
                <div onclick="selectCurrency('GBP')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/gb.png"
                    alt="GBP"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">GBP</div>
                    <div class="name">British Pound</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.GBP}</div>
                </div>
                <div onclick="selectCurrency('EGP')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/eg.png"
                    alt="EGP"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">EGP</div>
                    <div class="name">Egyptian Pound</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.EGP}</div>
                </div>
                <div onclick="selectCurrency('AED')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/ae.png"
                    alt="AED"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">AED</div>
                    <div class="name">UAE Dirham</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.AED}</div>
                </div>
                <div onclick="selectCurrency('SAR')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/sa.png"
                    alt="SAR"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">SAR</div>
                    <div class="name">Saudi Riyal</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.SAR}</div>
                </div>
                <div onclick="selectCurrency('JPY')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/jp.png"
                    alt="JPY"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">JPY</div>
                    <div class="name">Japanese Yen</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.JPY}</div>
                </div>
                <div onclick="selectCurrency('CAD')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/ca.png"
                    alt="CAD"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">CAD</div>
                    <div class="name">Canadian Dollar</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.CAD}</div>
                </div>
                <div onclick="selectCurrency('INR')" class="popular-currency-card">
                  <img
                    src="https://flagcdn.com/w40/in.png"
                    alt="INR"
                    class="flag"
                  />
                  <div class="info">
                    <div class="code">INR</div>
                    <div class="name">Indian Rupee</div>
                  </div>
                  <div class="rate">${rates.conversion_rates.INR}</div>
                </div>
    `;
      document.getElementById("loading-overlay").classList.add("hidden");

});

function selectCurrency(code) {
  const targetCurrencySelect = document.getElementById("currency-to");
  targetCurrencySelect.value = code;
}
