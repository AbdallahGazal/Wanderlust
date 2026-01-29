"use strict";

import LocalStorage from "../Storage.js";

let storage = new LocalStorage();
export default class DisplaySavedPlans {
  displayPlans(type = "all") {
    if (type === "all") {
      const plans = storage.setOrGetPlans();
      let cartona = ``;
      const holidays = plans.holidays;
      let holidaysCount = 0;
      const weekends = plans.longWeekends;
      let weekendsCount = 0;
      const events = plans.events;
      let eventsCount = 0;
      let allCount = 0;
      for (let holiday = 0; holiday < holidays.length; holiday++) {
        holidaysCount++;
        allCount++;
        cartona += `
                <div class="plan">
                  <div class="badge holidays-badge">HOLIDAYS</div>
                  <h4>${holidays[holiday].localName}</h4>
                  <div><i class="fa-regular fa-calendar"></i> ${getDate(holidays[holiday].date)}</div>
                  <div><i class="fa-solid fa-circle-info"></i> ${holidays[holiday].name}</div>
                  <button onclick="removePlan(\`${holidays[holiday].localName}\`, 'holidays')"><i class="fa-solid fa-trash"></i> Remove</button>
                </div>
            `;
      }

      for (let weekend = 0; weekend < weekends.length; weekend++) {
        weekendsCount++;
        allCount++;
        cartona += `
                <div class="plan">
                  <div class="badge weekends-badge">WEEKENDS</div>
                  <h4>${weekends[weekend].dayCount} Day Long Weekend</h4>
                  <div><i class="fa-regular fa-calendar"></i> ${getDate(weekends[weekend].startDate)} - ${getDate(weekends[weekend].endDate)}</div>
                  <div><i class="fa-solid fa-circle-info"></i> ${weekends[weekend].needBridgeDay ? "Bridge Day Needed" : "No Bridge Day Needed"}</div>
                  <button onclick="removePlan(\`${weekends[weekend].startDate}\`, 'weekends')"><i class="fa-solid fa-trash"></i> Remove</button>
                </div>
            `;
      }

      for (let event = 0; event < events.length; event++) {
        eventsCount++;
        allCount++;
        cartona += `
                <div class="plan">
                  <div class="badge events-badge">EVENTS</div>
                  <h4>${events[event].name}</h4>
                  <div><i class="fa-regular fa-calendar"></i> ${getDate(events[event].dates.start.localDate)}</div>
                  <div><i class="fa-solid fa-circle-info"></i> ${events[event]._embedded.venues[0].name}</div>
                  <button onclick="removePlan(\`${events[event].id}\`, 'events')"><i class="fa-solid fa-trash"></i> Remove</button>
                </div>
            `;
      }

      document.getElementById("filter-holiday-count").innerText = holidaysCount;
      document.getElementById("filter-lw-count").innerText = weekendsCount;
      document.getElementById("filter-event-count").innerText = eventsCount;
      document.getElementById("filter-all-count").innerText = allCount;
      document.getElementById("selected-plans-content").innerHTML = cartona;
    } else if (type === "holidays") {
      const plans = storage.setOrGetPlans();
      let cartona = ``;
      const holidays = plans.holidays;
      let holidaysCount = 0;
      for (let holiday = 0; holiday < holidays.length; holiday++) {
        holidaysCount++;
        cartona += `
                <div class="plan">
                  <div class="badge holidays-badge">HOLIDAYS</div>
                  <h4>${holidays[holiday].localName}</h4>
                  <div><i class="fa-regular fa-calendar"></i> ${getDate(holidays[holiday].date)}</div>
                  <div><i class="fa-solid fa-circle-info"></i> ${holidays[holiday].name}</div>
                  <button onclick="removePlan(\`${holidays[holiday].localName}\`, 'holidays')"><i class="fa-solid fa-trash"></i> Remove</button>
                </div>
            `;
      }
      document.getElementById("filter-holiday-count").innerText = holidaysCount;
      document.getElementById("selected-plans-content").innerHTML = cartona;
    } else if (type === "events") {
      const plans = storage.setOrGetPlans();
      let cartona = ``;
      const events = plans.events;
      let eventsCount = 0;
      for (let event = 0; event < events.length; event++) {
        eventsCount++;
        cartona += `
                <div class="plan">
                  <div class="badge events-badge">EVENTS</div>
                  <h4>${events[event].name}</h4>
                  <div><i class="fa-regular fa-calendar"></i> ${getDate(events[event].dates.start.localDate)}</div>
                  <div><i class="fa-solid fa-circle-info"></i> ${events[event]._embedded.venues[0].name}</div>
                  <button onclick="removePlan(\`${events[event].id}\`, 'events')"><i class="fa-solid fa-trash"></i> Remove</button>
                </div>
            `;
      }
      document.getElementById("filter-event-count").innerText = eventsCount;
      document.getElementById("selected-plans-content").innerHTML = cartona;
    } else if (type === "weekends") {
      const plans = storage.setOrGetPlans();
      let cartona = ``;
      const weekends = plans.longWeekends;
      let weekendsCount = 0;
      for (let weekend = 0; weekend < weekends.length; weekend++) {
        weekendsCount++;
        cartona += `
                <div class="plan">
                  <div class="badge weekends-badge">WEEKENDS</div>
                  <h4>${weekends[weekend].dayCount} Day Long Weekend</h4>
                  <div><i class="fa-regular fa-calendar"></i> ${getDate(weekends[weekend].startDate)} - ${getDate(weekends[weekend].endDate)}</div>
                  <div><i class="fa-solid fa-circle-info"></i> ${weekends[weekend].needBridgeDay ? "Bridge Day Needed" : "No Bridge Day Needed"}</div>
                  <button onclick="removePlan(\`${weekends[weekend].startDate}\`, 'weekends')"><i class="fa-solid fa-trash"></i> Remove</button>
                </div>
            `;
      }

      document.getElementById("filter-lw-count").innerText = weekendsCount;
      document.getElementById("selected-plans-content").innerHTML = cartona;
    }

    function getDate(dateString) {
      const options = { year: "numeric", month: "short", day: "numeric" };
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", options);
    }
  }
}
