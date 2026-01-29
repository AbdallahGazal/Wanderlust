"use strict";
export default class LocalStorage {
  setOrGetPlans(item, type) {
    const plans = JSON.parse(localStorage.getItem("myPlans")) || {
      holidays: [],
      events: [],
      longWeekends: [],
    };

    if (item) {
      if (type === "holidays") {
        plans.holidays.push(item);
      } else if (type === "events") {
        plans.events.push(item);
      } else if (type === "weekends") {
        plans.longWeekends.push(item);
      }
      localStorage.setItem("myPlans", JSON.stringify(plans));
    } else {
    }
    return plans;
  }

  deleteAllPlans() {
    localStorage.removeItem("myPlans");
  }
}
