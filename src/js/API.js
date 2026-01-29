"use strict";
export default class API {
  async getCountries() {
    let response = await fetch(
      "https://date.nager.at/api/v3/AvailableCountries",
    );
    if (response.ok) {
      let countries = await response.json();
      return countries;
    } else {
      console.log("Error in getCountries()");
    }
  }

  async getFlag40(code) {
    let response = await fetch(`https://flagcdn.com/w40/${code}.png`);
    if (response.ok) {
      let flag = response.url;
      return flag;
    } else {
      console.log("Error in getFlag()");
    }
  }

  async getCountryDetails(code) {
    let response = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
    if (response.ok) {
      let country = await response.json();
      return country;
    } else {
      console.log("Error in getCountryDetails()");
    }
  }

  async getCountryHolidays(year, code) {
    let response = await fetch(
      `https://date.nager.at/api/v3/PublicHolidays/${year}/${code}`,
    );
    if (response.ok) {
      const holiday = await response.json();
      return holiday;
    } else {
      console.log("Error in getCountryHolidays");
    }
  }

  async getCountryEvents(code, city) {
    const response = await fetch(
      `https://app.ticketmaster.com/discovery/v2/events.json?apikey=yDJtiyQIldxNtKjOAf7jJ3dUdBY6Ea8i&city=${city}&countryCode=${code}&size=20`,
    );
    if (response.ok) {
      const events = await response.json();
      return events;
    } else {
      console.log("error in getCountryEvents()");
    }
  }

  async getCountryWeekends(code, year) {
    const response = await fetch(
      `https://date.nager.at/api/v3/LongWeekend/${year}/${code}`,
    );
    if (response.ok) {
      const events = await response.json();
      return events;
    } else {
      console.log("error in getCountryWeekends()");
    }
  }

  async getForecast(latlng) {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latlng[0]}&longitude=${latlng[1]}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto`,
    );
    if (response.ok) {
      const forecast = await response.json();
      return forecast;
    } else {
      console.log("error in getForecast()");
    }
  }

  async getSunTimes(latlng, date) {
    const response = await fetch(
      `https://api.sunrise-sunset.org/json?lat=${latlng[0]}&lng=${latlng[1]}&date=${date}&formatted=0`,
    );
    if (response.ok) {
      const sunTimes = await response.json();
      return sunTimes;
    } else {
      console.log("error in getSuntimes()");
    }
  }

  async getExchangeRates(base = "USD") {
    const response = await fetch(
      `https://v6.exchangerate-api.com/v6/b7734f8ef03ed71ee55c0169/latest/${base}`,
    );
    if (response.ok) {
      const exchangeRates = await response.json();
      return exchangeRates;
    } else {
      console.log("Error in getExchangeRates()");
    }
  }

  async convertCurrency(amount, fromCurrency, toCurrency) {
    const response = await fetch(
      `https://v6.exchangerate-api.com/v6/b7734f8ef03ed71ee55c0169/pair/${fromCurrency}/${toCurrency}/${amount}`,
    );
    if (response.ok) {
      const conversion = await response.json();
      return conversion;
    } else {
      console.log("Error in convertCurrency()");
    }
  }
}
