"use strict";
export default class DisplayDashboard {
  showCountryDropdown(countries, flags) {
    const countryDropDown = document.getElementById("global-country");
    let cartona = `<option value="" disabled selected>Select Country</option>`;
    for (let country = 0; country < countries.length; country++) {
      cartona += `<option value="${countries[country].countryCode}"><img class="country-icon" src="${flags[country]}" />${countries[country].name} ${countries[country].countryCode}</option>`;
    }
    countryDropDown.innerHTML = cartona;
  }
  showCitiesDropdown(countryDetails) {
    const cityDropDown = document.getElementById("global-city");
    let cities = countryDetails.capital;
    let cartona = `<option value="" disabled selected>Select a City</option>`;
    console.log(cities);

    for (let i = 0; i < cities.length; i++) {
      cartona += `<option value="${cities[i]}" selected>${cities[i]}</option>`;
    }
    cityDropDown.innerHTML = cartona;
  }
  showSelectedDestination(countryDetails) {
    const destinationEle = document.getElementById("selected-destination");
    destinationEle.classList.remove("d-none");
    destinationEle.innerHTML = `
    <div class="selected-flag">
                    <img
                      id="selected-country-flag"
                      src="${countryDetails.flags.png}"
                      alt="${countryDetails.flags.alt}"
                    />
                  </div>
                  <div class="selected-info">
                    <span
                      class="selected-country-name"
                      id="selected-country-name"
                      >${countryDetails.name.common}</span
                    >
                    <span class="selected-city-name" id="selected-city-name"
                      >• ${countryDetails.capital[0]}</span
                    >
                  </div>
                  <button onclick="clearSelected()" class="clear-selection-btn" id="clear-selection-btn">
                    <i class="fa-solid fa-xmark"></i>
                  </button>
    `;
  }
  displayLocalTime() {
    const clock = document.getElementById("current-datetime");
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    let date = new Date();
    clock.innerText = `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}, ${
      date.getHours() > 12
        ? date.getHours() - 12
        : date.getHours() <= 9
          ? "0" + date.getHours()
          : date.getHours()
    }:${
      date.getMinutes() > 9 ? date.getMinutes() : "0" + date.getMinutes()
    } ${date.getHours() >= 12 ? "PM" : "AM"}`;
    return setInterval(function () {
      let date = new Date();
      let time = `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}, ${
        date.getHours() > 12
          ? date.getHours() - 12
          : date.getHours() <= 9
            ? "0" + date.getHours()
            : date.getHours()
      }:${
        date.getMinutes() > 9 ? date.getMinutes() : "0" + date.getMinutes()
      } ${date.getHours() >= 12 ? "PM" : "AM"}`;
      clock.innerText = time;
    }, 1000);
  }
  showCountryInfo(country) {
    const countryInfo = document.getElementById(
      "dashboard-country-info-section",
    );
    let cartona = `
    <div class="section-header">
                <h2><i class="fa-solid fa-flag"></i> Country Information</h2>
              </div>
              <div id="dashboard-country-info" class="dashboard-country-info">
                <div class="dashboard-country-header">
                  <img
                    src="${country.flags.png}"
                    alt="${country.flags.alt}"
                    class="dashboard-country-flag"
                  />
                  <div class="dashboard-country-title">
                    <h3>${country.name.common}</h3>
                    <p class="official-name">${country.name.official}</p>
                    <span class="region"
                      ><i class="fa-solid fa-location-dot"></i> ${country.region} •
                      ${country.subregion}</span
                    >
                  </div>
                </div>

                <div class="dashboard-local-time">
                  <div class="local-time-display">
                    <i class="fa-solid fa-clock"></i>
                    <span class="local-time-value" id="country-local-time"
                      >${getTimeByUtc(country.timezones[0])}</span>
                    <span class="local-time-zone" id="country-time-offset">${country.timezones[0]}</span>
                  </div>
                </div>

                <div class="dashboard-country-grid">
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-building-columns"></i>
                    <span class="label">Capital</span>
                    <span class="value">${country.capital}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-users"></i>
                    <span class="label">Population</span>
                    <span class="value">${getPopulation(country)}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-ruler-combined"></i>
                    <span class="label">Area</span>
                    <span class="value">${getArea(country)}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-globe"></i>
                    <span class="label">Continent</span>
                    <span class="value">${country.continents[0]}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-phone"></i>
                    <span class="label">Calling Code</span>
                    <span class="value">${country.idd.root + country.idd.suffixes[0]}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-car"></i>
                    <span class="label">Driving Side</span>
                    <span class="value">${country.car.side}</span>
                  </div>
                  <div class="dashboard-country-detail">
                    <i class="fa-solid fa-calendar-week"></i>
                    <span class="label">Week Starts</span>
                    <span class="value">${country.startOfWeek}</span>
                  </div>
                </div>

                <div class="dashboard-country-extras">
                  <div class="dashboard-country-extra">
                    <h4><i class="fa-solid fa-coins"></i> Currency</h4>
                    <div class="extra-tags">
                      <span class="extra-tag">${getCurrency(country)}</span>
                    </div>
                  </div>
                  <div class="dashboard-country-extra">
                    <h4><i class="fa-solid fa-language"></i> Languages</h4>
                    <div class="extra-tags">
                      ${getLanguages(country)}
                    </div>
                  </div>
                  ${getNeighbors(country)}
                </div>

                <div class="dashboard-country-actions">
                  <a
                    href="${country.maps.googleMaps}"
                    target="_blank"
                    class="btn-map-link"
                  >
                    <i class="fa-solid fa-map"></i> View on Google Maps
                  </a>
                </div>
              </div>
    `;
    countryInfo.innerHTML = cartona;

    function getPopulation(country) {
      let str = `${country.population}`;
      let result = ``;
      let comma = 0;
      for (let char = str.length - 1; char >= 0; char--) {
        console.log(str[char]);
        if (comma == 3) {
          result = "," + result;
          comma = 0;
          char++;
        } else {
          result = str.at(char) + result;
          comma++;
        }
      }
      return result;
    }

    function getArea(country) {
      let str = `${country.area}`;
      let result = ``;
      let comma = 0;
      for (let char = str.length - 1; char >= 0; char--) {
        console.log(str[char]);
        if (comma == 3) {
          result = "," + result;
          comma = 0;
          char++;
        } else {
          result = str.at(char) + result;
          comma++;
        }
      }
      return result + " km²";
    }

    function getCurrency(country) {
      const currencies = country.currencies;
      const currencyInfo = Object.values(currencies)[0];
      const currencyAbbr = Object.keys(currencies)[0];
      return `${currencyInfo.name} (${currencyAbbr} ${currencyInfo.symbol})`;
    }

    function getLanguages(country) {
      const languages = Object.values(country.languages);
      let cartona = ``;
      for (let lang = 0; lang < languages.length; lang++) {
        cartona += `<span class="extra-tag">${languages[lang]}</span>`;
      }

      return cartona;
    }
    function getNeighbors(country) {
      const borders = country.borders;
      console.log(borders);

      if (borders) {
        let cartona = ``;
        for (let country = 0; country < borders.length; country++) {
          cartona += `<span onclick="showNeighbourInfo('${borders[country]}')" class="extra-tag border-tag">${borders[country]}</span>`;
        }
        return `<div class="dashboard-country-extra">
                    <h4>
                      <i class="fa-solid fa-map-location-dot"></i> Neighbors
                    </h4>
                    <div class="extra-tags">
                      ${cartona}
                    </div>
                  </div>`;
      } else {
        return ``;
      }
    }
    function getTimeByUtc(offsetStr) {
      const offset = parseInt(offsetStr.replace("UTC", ""));
      const countryClock = document.getElementById("country-local-time");
      const localTime = new Date();
      console.log(localTime);

      const utcTime =
        localTime.getTime() + localTime.getTimezoneOffset() * 60000;
      const TargetTime = new Date(utcTime + 3600000 * offset);
      return TargetTime.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    }
  }

}
