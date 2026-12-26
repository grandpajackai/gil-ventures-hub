(() => {
  "use strict";
  const unitsEl = document.getElementById("calc-units");
  const rentEl = document.getElementById("calc-rent");
  const weeksEl = document.getElementById("calc-weeks");
  const valUnits = document.getElementById("val-units");
  const valRent = document.getElementById("val-rent");
  const valWeeks = document.getElementById("val-weeks");
  const outPerLease = document.getElementById("out-per-lease");
  const outTotal = document.getElementById("out-total");
  const outVelocity = document.getElementById("out-velocity");

  const fmt = (n) => "$" + Math.round(n).toLocaleString("en-US");

  function update() {
    const units = Number(unitsEl.value);
    const rent = Number(rentEl.value);
    const weeks = Number(weeksEl.value);

    valUnits.textContent = units + " units";
    valRent.textContent = fmt(rent) + " / mo";
    valWeeks.textContent = weeks.toFixed(1) + " weeks";

    const perLease = rent * (weeks / 4.333);
    const totalProtected = perLease * units;
    const oneMonthAbsorption = rent * units;

    outPerLease.textContent = fmt(perLease);
    outTotal.textContent = fmt(totalProtected);
    outVelocity.textContent = fmt(oneMonthAbsorption);
  }

  unitsEl.addEventListener("input", update);
  rentEl.addEventListener("input", update);
  weeksEl.addEventListener("input", update);
  update();
})();
