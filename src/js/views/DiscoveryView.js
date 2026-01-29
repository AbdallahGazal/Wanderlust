"use strict";
export default class DisplayDiscovery {
  showHolidaysCountry(country, year) {
    let countrySelected = document.getElementById("holidays-selection");
    countrySelected.classList.remove("d-none");
    countrySelected.innerHTML = `
    <div class="current-selection-badge">
                  <img
                    src="${country.flags.png}"
                    alt="${country.flags.alt}"
                    class="selection-flag"
                  />
                  <span>${country.name.common}</span>
                  <span class="selection-year">${year}</span>
                </div>
    `;
  }

  displayHolidays(holidays) {
    let cartona = ``;
    for (let holiday = 0; holiday < holidays.length; holiday++) {
      let dateArr = holidays[holiday].date.split("-");
      let day = parseInt(dateArr[2]);
      const months = [
        "JAN",
        "FEB",
        "MAR",
        "APR",
        "MAY",
        "JUN",
        "JUL",
        "AUG",
        "SEP",
        "OCT",
        "NOV",
        "DEC",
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
      let month = months[parseInt(dateArr[1])];
      cartona += `
      <div class="holiday-card">
                <div class="holiday-card-header">
                  <div class="holiday-date-box">
                    <span class="day">${day}</span><span class="month">${month}</span>
                  </div>
                  <button onClick="saveToMyPlans(\`'${encodeURIComponent(JSON.stringify(holidays[holiday]))}\`, 'holidays')" class="holiday-action-btn"> ${/* #TODO saveHoliday({}) */ ""}
                    <i class="fa-regular fa-heart"></i>
                  </button>
                </div>
                <h3>${holidays[holiday].localName}</h3>
                <p class="holiday-name">${holidays[holiday].name}</p>
                <div class="holiday-card-footer">
                  <span class="holiday-day-badge"
                    ><i class="fa-regular fa-calendar"></i>${getDayName(holidays[holiday].date)}</span
                  >
                  <span class="holiday-type-badge">${holidays[holiday].types[0]}</span>
                </div>
              </div>
      `;
      document.getElementById("holidays-content").innerHTML = cartona;
    }
    function getDayName(dateStr) {
      const date = new Date(dateStr);

      // Get the full name (e.g., "Monday")
      const dayName = date.toLocaleDateString("en-US", { weekday: "long" });

      return dayName; // Output: Monday
    }
  }

  showEventsCountry(country) {
    let countrySelected = document.getElementById("events-selection");
    countrySelected.classList.remove("d-none");
    countrySelected.innerHTML = `
    <div class="current-selection-badge">
                  <img
                    src="${country.flags.png}"
                    alt="${country.flags.alt}"
                    class="selection-flag"
                  />
                  <span>${country.name.common}</span>
                  <span class="selection-city"> ${country.capital[0]}</span>
                </div>
    `;
  }

  displayEvents(countryEvents) {
    if (countryEvents.page.totalElements === 0) {
      document.getElementById("events-content").innerHTML =
        `<p class="no-events-message">No events found for this location.</p>`;
      return;
    } else {
      const events = countryEvents._embedded.events;
      let cartona = ``;
      for (let event = 0; event < events.length; event++) {
        let name = events[event].name.split(": ")[0];
        const localDate = events[event].dates.start.localDate;
        const localTime = events[event].dates.start.localTime;

        const finalDateString = formatManual(localDate, localTime);
        console.log(finalDateString); // Jan 28, 2026 at 21:00
        cartona += `
      <div class="event-card">
                <div class="event-card-image">
                  <img
                    src="${events[event].images[0].url}"
                    alt="${events[event].name}"
                  />
                  <span class="event-card-category">${events[event].classifications[0].segment.name}</span>
                  <button onClick="saveToMyPlans(\`'${encodeURIComponent(JSON.stringify(events[event]))}\`, 'events')" class="event-card-save">  ${/*#TODO saveToPlans(object, "events")*/ ""}
                    <i class="fa-regular fa-heart"></i>
                  </button>
                </div>
                <div class="event-card-body">
                  <h3>${name}</h3>
                  <div class="event-card-info">
                    <div>
                      <i class="fa-regular fa-calendar"></i>${finalDateString}
                    </div>
                    <div>
                      <i class="fa-solid fa-location-dot"></i>${events[event]._embedded.venues[0].name},
                      ${events[event]._embedded.venues[0].city.name}
                    </div>
                  </div>
                  <div class="event-card-footer">
                    <button onClick="saveToPlans(${events[event]}, "events")" class="btn-event"> 
                      <i class="fa-regular fa-heart"></i> Save
                    </button>
                    <a href="${events[event].url}" target="_blank" class="btn-buy-ticket"
                      ><i class="fa-solid fa-ticket"></i> Buy Tickets</a
                    >
                  </div>
                </div>
              </div>
      `;
        console.log(cartona);
        document.getElementById("events-content").innerHTML = cartona;
      }
    }

    function formatManual(dateStr, timeStr) {
      const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];

      // 1. Split the date "2026-01-28" into [2026, 01, 28]
      const [year, month, day] = dateStr.split("-");

      // 2. Get the month name (parseInt handles the "01" string to index 0)
      const monthName = months[parseInt(month) - 1];

      // 3. Take only the first 5 characters of the time "21:00:00" -> "21:00"
      const shortTime = timeStr.substring(0, 5);

      // 4. Combine into your format: Jan 28, 2026 at 21:00
      return `${monthName} ${parseInt(day)}, ${year} at ${shortTime}`;
    }
  }

  showWeekendsCountry(country, year) {
    let countrySelected = document.getElementById("weekends-selection");
    countrySelected.classList.remove("d-none");
    countrySelected.innerHTML = `
                <div class="current-selection-badge">
                  <img
                    src="${country.flags.png}"
                    alt="${country.flags.alt}"
                    class="selection-flag"
                  />
                  <span>${country.name.common}</span>
                  <span class="selection-year">${year}</span>
                </div>
    `;
  }

  displayWeekends(weekends) {
    let cartona = ``;
    document.getElementById("lw-content").classList.remove("d-none");
    for (let weekend = 0; weekend < weekends.length; weekend++) {
      cartona += `
              <div class="lw-card">
                <div class="lw-card-header">
                  <span class="lw-badge"
                    ><i class="fa-solid fa-calendar-days"></i> ${weekends[weekend].dayCount} Days</span
                  >
                  <button onClick="saveToMyPlans(\`'${encodeURIComponent(JSON.stringify(weekends[weekend]))}\`, 'weekends')" class="holiday-action-btn">
                    <i class="fa-regular fa-heart"></i>
                  </button>
                </div>
                <h3>Long Weekend #${weekend + 1}</h3>
                <div class="lw-dates">
                  <i class="fa-regular fa-calendar"></i> ${formatManual(weekends[weekend].startDate)} - ${formatManual(weekends[weekend].endDate)}
                </div>
                ${
                  weekends[weekend].needBridgeDay
                    ? `<div class="lw-info-box warning">
                  <i class="fa-solid fa-info-circle"></i> Requires taking a
                  bridge day off
                </div>`
                    : `<div class="lw-info-box success">
                  <i class="fa-solid fa-check-circle"></i> No extra days off
                  needed!
                </div>`
                }
                
                <div class="lw-days-visual">
                  ${getDays(weekends[weekend].dayCount, weekends[weekend].startDate)}
                </div>
              </div>
      `;
      document.getElementById("lw-content").innerHTML = cartona;
    }

    function getDays(days, startDate) {
      let cartona = ``;
      let date = new Date(startDate);
      const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
      for (let i = 0; i < days; i++) {
        const dayName = daysOfWeek[date.getDay()];
        const dayNumber = date.getDate();

        const isWeekend = date.getDay() === 0 || date.getDay() === 6;
        const colorClass = isWeekend ? "weekend" : "";
        cartona += `
                  <div class="lw-day ${colorClass}">
                    <span class="name">${dayName}</span> <span class="num">${dayNumber}</span>
                  </div>
        `;

        date.setDate(date.getDate() + 1);
      }
      return cartona;
    }

    function formatManual(dateStr) {
      const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];

      // 1. Split the date "2026-01-28" into [2026, 01, 28]
      const [year, month, day] = dateStr.split("-");

      // 2. Get the month name (parseInt handles the "01" string to index 0)
      const monthName = months[parseInt(month) - 1];

      // 4. Combine into your format: Jan 28, 2026 at 21:00
      return `${monthName} ${day}, ${year}`;
    }
  }

  showWeatherCountry(country) {
    let countrySelected = document.getElementById("weather-selection");
    countrySelected.classList.remove("d-none");
    countrySelected.innerHTML = `
                <div class="current-selection-badge">
                  <img
                    src="${country.flags.png}"
                    alt="${country.flags.alt}"
                    class="selection-flag"
                  />
                  <span>${country.name.common}</span>
                  <span class="selection-city"> ${country.capital[0]}</span>
                </div>
    `;
  }

  displayWeather(foreCast, city) {
    let cartona = ``;
    document.getElementById("weather-content").classList.remove("d-none");
    cartona = `
    <!-- Current Weather Hero -->
              <div class="weather-hero-card weather-sunny">
                <div class="weather-location">
                  <i class="fa-solid fa-location-dot"></i>
                  <span>${city}</span>
                  <span class="weather-time">${getDate(foreCast.current.time)}</span>
                </div>
                <div class="weather-hero-main">
                  <div class="weather-hero-left">
                    <div class="weather-hero-icon">
                      <i class="fa-solid ${getWeatherClass(foreCast.current.weather_code)}"></i>
                    </div>
                    <div class="weather-hero-temp">
                      <span class="temp-value">${Math.round(foreCast.current.temperature_2m)}</span>
                      <span class="temp-unit">${foreCast.current_units.temperature_2m}</span>
                    </div>
                  </div>
                  <div class="weather-hero-right">
                    <div class="weather-condition">${getWeatherCondition(foreCast.current.weather_code)}</div>
                    <div class="weather-feels">Feels like ${Math.round(foreCast.current.apparent_temperature)}°C</div>
                    <div class="weather-high-low">
                      <span class="high"
                        ><i class="fa-solid fa-arrow-up"></i> ${getMax(foreCast.hourly, foreCast.current.time)}°</span
                      >
                      <span class="low"
                        ><i class="fa-solid fa-arrow-down"></i> ${getMin(foreCast.hourly, foreCast.current.time)}°</span
                      >
                    </div>
                  </div>
                </div>
              </div>

              <!-- Weather Details Grid -->
              <div class="weather-details-grid">
                <div class="weather-detail-card">
                  <div class="detail-icon humidity">
                    <i class="fa-solid fa-droplet"></i>
                  </div>
                  <div class="detail-info">
                    <span class="detail-label">Humidity</span>
                    <span class="detail-value">${foreCast.current.relative_humidity_2m}%</span>
                  </div>
                </div>
                <div class="weather-detail-card">
                  <div class="detail-icon wind">
                    <i class="fa-solid fa-wind"></i>
                  </div>
                  <div class="detail-info">
                    <span class="detail-label">Wind</span>
                    <span class="detail-value">${Math.round(foreCast.current.wind_speed_10m)} km/h</span>
                  </div>
                </div>
                <div class="weather-detail-card">
                  <div class="detail-icon uv">
                    <i class="fa-solid fa-sun"></i>
                  </div>
                  <div class="detail-info">
                    <span class="detail-label">UV Index</span>
                    <span class="detail-value">${Math.round(foreCast.current.uv_index)}</span>
                  </div>
                </div>
                <div class="weather-detail-card">
                  <div class="detail-icon precip">
                    <i class="fa-solid fa-cloud-rain"></i>
                  </div>
                  <div class="detail-info">
                    <span class="detail-label">Precipitation</span>
                    <span class="detail-value">${getPrec(foreCast.daily.precipitation_probability_max, foreCast.daily.time, foreCast.current.time)}%</span>
                  </div>
                </div>
              </div>

              <!-- Hourly Forecast -->
              <div class="weather-section">
                <h3 class="weather-section-title">
                  <i class="fa-solid fa-clock"></i> Hourly Forecast
                </h3>
                <div class="hourly-scroll">
                  ${getHours(foreCast.hourly, foreCast.current.time)}
                  
                </div>
              </div>

              <!-- 7-Day Forecast -->
              <div class="weather-section">
                <h3 class="weather-section-title">
                  <i class="fa-solid fa-calendar-week"></i> 7-Day Forecast
                </h3>
                <div class="forecast-list">
                  ${getDays(foreCast.daily)}
                  
                </div>
              </div>
    `;
    document.getElementById("weather-content").innerHTML = cartona;
    function getWeatherCondition(code) {
      if (code === 0) {
        return "Clear Sky";
      } else if (code >= 1 && code <= 3) {
        return "Partly Cloudy";
      } else if (code === 45 || code === 48) {
        return "Fog";
      } else if (code >= 51 && code <= 57) {
        return "Drizzle";
      } else if (code >= 61 && code <= 67) {
        return "Rain";
      } else if (code >= 71 && code <= 77) {
        return "Snow";
      } else if (code >= 80 && code <= 82) {
        return "Rain Showers";
      } else if (code >= 85 && code <= 86) {
        return "Snow Showers";
      } else if (code >= 95 && code <= 99) {
        return "Thunderstorm";
      } else {
        return "Unknown";
      }
    }
    function getDate(dateStr) {
      const date = new Date(dateStr);

      const formattedDate = date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
      });
      return formattedDate;
    }

    function getMax(hourlyArr, dateStr) {
      let currentTime = dateStr.split(":")[0] + ":00";

      let times = hourlyArr.time;
      let temps = hourlyArr.temperature_2m;
      let max = Math.round(parseFloat(temps[0]));
      for (let num = 0; num < times.length; num++) {
        let current = Math.round(parseFloat(temps[num]));
        if (current > max) {
          max = current;
        }
        if (currentTime === times[num]) {
          break;
        }
      }

      return max;
    }
    function getMin(hourlyArr, dateStr) {
      let currentTime = dateStr.split(":")[0] + ":00";
      let times = hourlyArr.time;
      let temps = hourlyArr.temperature_2m;
      let min = Math.round(parseFloat(temps[0]));
      for (let num = 0; num < times.length; num++) {
        let current = Math.round(parseFloat(temps[num]));
        if (current < min) {
          min = current;
        }
        if (currentTime === times[num]) {
          break;
        }
      }

      return min;
    }
    function getPrec(precs, times, dateStr) {
      let currentTime = dateStr.split("T")[0];
      console.log(currentTime);

      let prec = "";
      for (let i = 0; i < times.length; i++) {
        if (times[i] == currentTime) {
          prec = precs[i];
        }
      }
      return prec;
    }

    function getHours(hourly, currentTimeStr) {
      let cartona = ``;
      const currentTime = currentTimeStr.split(":")[0] + ":00";
      const hours = hourly.time;
      const temps = hourly.temperature_2m;
      const codes = hourly.weather_code;
      let finalHours = [];
      let finalTemps = [];
      let finalCodes = [];
      for (let i = 0; i < hours.length; i++) {
        if (hours[i] === currentTime) {
          const startHours = hours.slice(i, hours.length);
          const endHours = hours.slice(0, i);
          finalHours = [...startHours, ...endHours];

          const startTemps = temps.slice(i, temps.length);
          const endTemps = temps.slice(0, i);
          finalTemps = [...startTemps, ...endTemps];

          const startCodes = codes.slice(i, codes.length);
          const endCodes = codes.slice(0, i);
          finalCodes = [...startCodes, ...endCodes];
          break;
        }
      }

      let first = true;
      for (let i = 0; i < finalHours.length; i++) {
        if (finalHours[i].startsWith(currentTime.split("T")[0])) {
          if (first) {
            cartona += `
                  <div class="hourly-item now">
                    <span class="hourly-time">Now</span>
                    <div class="hourly-icon">
                      <i class="fa-solid ${getWeatherClass(finalCodes[i])}"></i>
                    </div>
                    <span class="hourly-temp">${Math.round(parseFloat(finalTemps[i]))}°</span>
                  </div>
          `;
            first = false;
          } else {
            cartona += `
                  <div class="hourly-item">
                    <span class="hourly-time">${getHour(finalHours[i])}</span>
                    <div class="hourly-icon">
                      <i class="fa-solid fa-sun ${getWeatherClass(finalCodes[i])}"></i>
                    </div>
                    <span class="hourly-temp">${Math.round(parseFloat(finalTemps[i]))}°</span>
                  </div>
            `;
          }
        }
      }
      return cartona;
    }
    function getWeatherClass(code) {
      console.log(code);

      if (code === 0) {
        return "fa-sun"; // Clear Sky
      } else if (code >= 1 && code <= 3) {
        return "fa-cloud-sun"; // Partly Cloudy to Overcast
      } else if (code === 45 || code === 48) {
        return "fa-smog"; // Fog
      } else if (code >= 51 && code <= 57) {
        return "fa-cloud-rain"; // Drizzle (Light, Moderate, Dense)
      } else if (code >= 61 && code <= 67) {
        // 66, 67 are Freezing Rain
        return "fa-cloud-showers-heavy"; // Rain
      } else if (code >= 71 && code <= 77) {
        return "fa-snowflake"; // Snow fall and Snow grains
      } else if (code >= 80 && code <= 82) {
        return "fa-cloud-showers-water"; // Rain showers
      } else if (code >= 85 && code <= 86) {
        return "fa-cloud-meatball"; // Snow showers (Missing in your original)
      } else if (code >= 95 && code <= 99) {
        return "fa-bolt-lightning"; // Thunderstorm
      } else {
        return "fa-cloud"; // Default fallback
      }
    }
    function getHour(time) {
      const date = new Date(time);

      const formatted = date.toLocaleTimeString("en-US", {
        hour: "numeric",
        hour12: true,
      });
      return formatted;
    }

    function getDays(daily) {
      let cartona = ``;
      let first = true;
      const times = daily.time;
      const codes = daily.weather_code;
      const maxTemps = daily.temperature_2m_max;
      const minTemps = daily.temperature_2m_min;
      const precs = daily.precipitation_probability_max;
      for (let i = 0; i < times.length; i++) {
        if (first) {
          cartona += `
                  <div class="forecast-day today">
                    <div class="forecast-day-name">
                      <span class="day-label">Today</span
                      ><span class="day-date">${getDayAndMonth(times[i])}</span>
                    </div>
                    <div class="forecast-icon">
                      <i class="fa-solid ${getWeatherClass(codes[i])}"></i>
                    </div>
                    <div class="forecast-temps">
                      <span class="temp-max">${Math.round(maxTemps[i])}°</span
                      ><span class="temp-min">${Math.round(minTemps[i])}°</span>
                    </div>
                    <div class="forecast-precip">${precs[i]}%</div>
                  </div>
          `;
          first = false;
        } else {
          cartona += `
                  <div class="forecast-day">
                    <div class="forecast-day-name">
                      <span class="day-label">${getDayName(times[i])}</span
                      ><span class="day-date">${getDayAndMonth(times[i])}</span>
                    </div>
                    <div class="forecast-icon">
                      <i class="fa-solid ${getWeatherClass(codes[i])}"></i>
                    </div>
                    <div class="forecast-temps">
                      <span class="temp-max">${Math.round(maxTemps[i])}°</span
                      ><span class="temp-min">${Math.round(minTemps[i])}°</span>
                    </div>
                    <div class="forecast-precip">${precs[i]}%</div>
                  </div>
          `;
        }
      }
      return cartona;
    }

    function getDayAndMonth(timeStr) {
      let date = new Date(timeStr);
      let formatted = date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
      });
      return formatted;
    }

    function getDayName(timeStr) {
      let date = new Date(timeStr);
      let formatted = date.toLocaleDateString("en-US", {
        weekday: "short",
      });
      return formatted.toUpperCase();
    }
  }

  showSunTimesCountry(country, city) {
    let countrySelected = document.getElementById("sun-times-selection");
    countrySelected.classList.remove("d-none");
    countrySelected.innerHTML = `
                <div class="current-selection-badge">
                  <img
                    src="${country.flags.png}"
                    alt="${country.flags.alt}"
                    class="selection-flag"
                  />
                  <span>${country.name.common}</span>
                  <span class="selection-city"> ${city}</span>
                </div>
    `;
  }

  displaySunTimes(sunTimes, dateStr, cityName) {
    let cartona = ``;
    document.getElementById("sun-times-content").classList.remove("d-none");
    const sunrise = new Date(sunTimes.results.sunrise);
    const sunset = new Date(sunTimes.results.sunset);
    const solarNoon = new Date(sunTimes.results.solar_noon);
    const dawn = new Date(sunTimes.results.civil_twilight_begin);
    const dusk = new Date(sunTimes.results.civil_twilight_end);
    cartona = `
<div class="sun-main-card">
                <div class="sun-main-header">
                  <div class="sun-location">
                    <h2><i class="fa-solid fa-location-dot"></i> ${cityName}</h2>
                    <p>Sun times for your selected location</p>
                  </div>
                  <div class="sun-date-display">
                    <div class="date">${formatTime(dateStr[1])}</div>
                    <div class="day">${getDayName(dateStr[1])}</div>
                  </div>
                </div>

                <div class="sun-times-grid">
                  <div class="sun-time-card dawn">
                    <div class="icon"><i class="fa-solid fa-moon"></i></div>
                    <div class="label">Dawn</div>
                    <div class="time">${dawn.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true })}</div>
                    <div class="sub-label">Civil Twilight</div>
                  </div>
                  <div class="sun-time-card sunrise">
                    <div class="icon"><i class="fa-solid fa-sun"></i></div>
                    <div class="label">Sunrise</div>
                    <div class="time">${sunrise.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true })}</div>
                    <div class="sub-label">Golden Hour Start</div>
                  </div>
                  <div class="sun-time-card noon">
                    <div class="icon"><i class="fa-solid fa-sun"></i></div>
                    <div class="label">Solar Noon</div>
                    <div class="time">${solarNoon.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true })}</div>
                    <div class="sub-label">Sun at Highest</div>
                  </div>
                  <div class="sun-time-card sunset">
                    <div class="icon"><i class="fa-solid fa-sun"></i></div>
                    <div class="label">Sunset</div>
                    <div class="time">${sunset.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true })}  </div>
                    <div class="sub-label">Golden Hour End</div>
                  </div>
                  <div class="sun-time-card dusk">
                    <div class="icon"><i class="fa-solid fa-moon"></i></div>
                    <div class="label">Dusk</div>
                    <div class="time">${dusk.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true })}</div>
                    <div class="sub-label">Civil Twilight</div>
                  </div>
                  <div class="sun-time-card daylight">
                    <div class="icon">
                      <i class="fa-solid fa-hourglass-half"></i>
                    </div>
                    <div class="label">Day Length</div>
                    <div class="time">${getDayLengthInHoursAndMinutes(sunTimes.results.day_length)}</div>
                    <div class="sub-label">Total Daylight</div>
                  </div>
                </div>
              </div>

              <div class="day-length-card">
                <h3>
                  <i class="fa-solid fa-chart-pie"></i> Daylight Distribution
                </h3>
                <div class="day-progress">
                  <div class="day-progress-bar">
                    <div class="day-progress-fill" style="width: ${((sunTimes.results.day_length / 86400) * 100).toFixed(1)}%"></div>
                  </div>
                </div>
                <div class="day-length-stats">
                  <div class="day-stat">
                    <div class="value">${getDayLengthInHoursAndMinutes(sunTimes.results.day_length)}</div>
                    <div class="label">Daylight</div>
                  </div>
                  <div class="day-stat">
                    <div class="value">${((sunTimes.results.day_length / 86400) * 100).toFixed(1)}%</div>
                    <div class="label">of 24 Hours</div>
                  </div>
                  <div class="day-stat">
                    <div class="value">${getDayLengthInHoursAndMinutes(86400 - sunTimes.results.day_length)}</div>
                    <div class="label">Darkness</div>
                  </div>
                </div>
              </div>

    `;
    document.getElementById("sun-times-content").innerHTML = cartona;
    function formatTime(dateStr) {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", {
        month: "long",
        day: "2-digit",
        year: "numeric",
      });
    }
    function getDayName(dateStr) {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", { weekday: "long" });
    }

    function getDayLengthInHoursAndMinutes(dayLengthInSeconds) {
      const totalMinutes = Math.round(dayLengthInSeconds / 60);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      return `${hours}H ${minutes}M`;
    }
  }
}
