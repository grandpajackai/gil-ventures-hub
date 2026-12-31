(function () {
  "use strict";

  var WEEKS_PER_MONTH = 52 / 12;

  var inputs = {
    units: document.getElementById("in-units"),
    rent: document.getElementById("in-rent"),
    concession: document.getElementById("in-concession"),
    ils: document.getElementById("in-ils"),
    timeline: document.getElementById("in-timeline"),
  };

  var usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  var num = new Intl.NumberFormat("en-US");

  function money(n) { return usd.format(Math.round(n)); }
  function weeksLabel(w) { return w === 0 ? "No concession" : w === 1 ? "1 week free" : w + " weeks free"; }
  function art(n) { return (n === 8 || n === 11 || n === 18) ? "an " : "a "; }
  function plural(n, word) { return n + " " + word + (n === 1 ? "" : "s"); }

  function fillTrack(el) {
    var min = Number(el.min), max = Number(el.max), val = Number(el.value);
    el.style.setProperty("--fill", ((val - min) / (max - min)) * 100 + "%");
  }

  var latestSummary = "";

  function blueprintFor(s) {
    var units = s.units, rent = s.rent, conc = s.concession, ils = s.ils, timeline = s.timeline;
    var pace = units / timeline;

    var p1 = "Build the filmed 3D building world for all " + num.format(units) + " units, install tracking from ad click through tour request and the leasing CRM, and launch hyper-local Meta, Google Search, and TikTok campaigns by floorplan and rent tier around the " + money(rent) + " average rent.";
    if (ils >= 12000) {
      p1 += " With " + money(ils) + " a month going to listing sites, run the paid bridge alongside ILS at first and compare cost per signed lease by source before shifting budget.";
    } else {
      p1 += " Keep current listing spend steady during launch so direct and ILS lead sources can be compared on equal footing.";
    }
    if (units >= 250) {
      p1 += " At this unit count, phase creative by stack and floorplan so the campaign does not collapse into one generic message.";
    }

    var p2 = "Turn on instant email and SMS tour confirmation, nurture for renters 30 to 60 days from moving, automated no-show recovery, and post-tour follow-up through the signed lease.";
    if (timeline <= 9) {
      p2 += " " + (art(timeline) === "an " ? "An " : "A ") + timeline + "-month target means roughly " + Math.round(pace) + " leases a month, so same-day response and no-show recovery carry the most weight.";
    } else {
      p2 += " With " + art(timeline) + timeline + "-month runway, the longer nurture track keeps prospects warm until their move-in window opens.";
    }

    var p3;
    if (conc === 0) {
      p3 = "No free-week concession is modeled, so the focus is holding the " + money(rent) + " average rate, launching resident referral flows, and moving budget toward the direct channels producing signed leases.";
    } else if (conc <= 2) {
      p3 = "The current " + weeksLabel(conc) + " offer is already modest; protect rate rather than discounting further, and compound resident referrals as occupancy builds.";
    } else if (conc >= 6) {
      p3 = "The current " + weeksLabel(conc) + " offer is heavy. Step it down floorplan by floorplan as direct tour volume holds, and launch resident referral flows so occupancy no longer depends on the concession.";
    } else {
      p3 = "Begin pulling the " + weeksLabel(conc) + " offer back on the floorplans with the strongest direct demand, and launch resident referral flows to keep leasing velocity without deeper discounts.";
    }

    return [
      { days: "Days 1–30", name: "3D Building World + Tracking + Hyper-Local Paid Bridge", desc: p1 },
      { days: "Days 31–60", name: "Tour-to-Signed-Lease Email/SMS Nurture + No-Show Recovery", desc: p2 },
      { days: "Days 61–90", name: "Concession Pullback + Resident Referral Compounding", desc: p3 },
    ];
  }

  function compute() {
    var s = {
      units: Number(inputs.units.value),
      rent: Number(inputs.rent.value),
      concession: Number(inputs.concession.value),
      ils: Number(inputs.ils.value),
      timeline: Number(inputs.timeline.value),
    };

    Object.keys(inputs).forEach(function (k) { fillTrack(inputs[k]); });

    document.getElementById("out-units").textContent = num.format(s.units);
    document.getElementById("out-rent").textContent = money(s.rent);
    document.getElementById("out-concession").textContent = weeksLabel(s.concession);
    document.getElementById("out-ils").textContent = money(s.ils);
    document.getElementById("out-timeline").textContent = plural(s.timeline, "month");

    var burn = s.units * s.rent * (s.concession / WEEKS_PER_MONTH);
    var ilsAnnual = s.ils * 12;

    var shaveLow = Math.min(2, s.concession);
    var shaveHigh = Math.min(4, s.concession);
    var concLow = s.units * s.rent * (shaveLow / WEEKS_PER_MONTH);
    var concHigh = s.units * s.rent * (shaveHigh / WEEKS_PER_MONTH);

    var accelLow = Math.min(1, s.timeline);
    var accelHigh = Math.min(2, s.timeline);
    var vacLow = 0.5 * s.units * s.rent * accelLow;
    var vacHigh = 0.5 * s.units * s.rent * accelHigh;

    var totalLow = concLow + vacLow;
    var totalHigh = concHigh + vacHigh;

    document.getElementById("res-recovery").textContent = money(totalLow) + " – " + money(totalHigh);
    document.getElementById("res-recovery-note").textContent =
      "Illustrative range across " + num.format(s.units) + " units if concessions are reduced by " +
      (shaveLow === shaveHigh ? plural(shaveLow, "week") : shaveLow + "–" + shaveHigh + " weeks") +
      " and stabilization arrives 1–2 months sooner. Not a guarantee.";
    document.getElementById("res-burn").textContent = money(burn);
    document.getElementById("res-burn-note").textContent =
      s.concession === 0
        ? "No concession currently offered."
        : "Value of " + weeksLabel(s.concession) + " across " + num.format(s.units) + " units on 12-month leases.";
    document.getElementById("res-ils").textContent = money(ilsAnnual);
    document.getElementById("res-ils-note").textContent = money(s.ils) + " per month × 12.";
    document.getElementById("res-conc-recovery").textContent = money(concLow) + " – " + money(concHigh);
    document.getElementById("res-vac-recovery").textContent = money(vacLow) + " – " + money(vacHigh);

    var bp = blueprintFor(s);
    document.getElementById("blueprint-sub").textContent =
      "Tuned to " + num.format(s.units) + " units at " + money(s.rent) + " average rent, " + weeksLabel(s.concession).toLowerCase() +
      ", " + money(s.ils) + " monthly ILS spend, and " + art(s.timeline) + s.timeline + "-month target.";
    var rows = document.getElementById("blueprint-rows");
    rows.innerHTML = "";
    bp.forEach(function (p) {
      var row = document.createElement("div");
      row.className = "bp-row";
      var d = document.createElement("span"); d.className = "bp-days"; d.textContent = p.days;
      var n = document.createElement("h4"); n.className = "bp-name"; n.textContent = p.name;
      var t = document.createElement("p"); t.className = "bp-desc"; t.textContent = p.desc;
      row.appendChild(d); row.appendChild(n); row.appendChild(t);
      rows.appendChild(row);
    });

    var lines = [
      "Gil Marketing — Illustrative Lease-Up Economics Model",
      "",
      "Property inputs:",
      "- Total units: " + num.format(s.units),
      "- Average monthly rent: " + money(s.rent),
      "- Current concession offer: " + weeksLabel(s.concession),
      "- Current monthly ILS spend: " + money(s.ils),
      "- Target lease-up timeline: " + plural(s.timeline, "month"),
      "",
      "Model outputs (illustrative, not a guarantee):",
      "- Estimated concession burn exposed: " + money(burn),
      "- Annualized ILS spend: " + money(ilsAnnual),
      "- Illustrative concession and vacancy recovery: " + money(totalLow) + " to " + money(totalHigh),
      "  - Concession recovery (2-4 weeks shaved): " + money(concLow) + " to " + money(concHigh),
      "  - Vacancy recovery (stabilization 1-2 months sooner): " + money(vacLow) + " to " + money(vacHigh),
      "",
      "30/60/90-Day Lease-Up Architecture Blueprint:",
    ];
    bp.forEach(function (p) { lines.push("- " + p.days + " — " + p.name + ": " + p.desc); });
    lines.push("", "Property name / location: ", "Best time for a 15-minute lease-up audit: ");
    lines.push("", "Modeled at https://grandpajackai.github.io/gil-ventures-hub/multifamily/");
    latestSummary = lines.join("\n");

    var href = "mailto:brandon@gil.marketing?subject=" +
      encodeURIComponent("Lease-Up Economics Model — " + num.format(s.units) + " units") +
      "&body=" + encodeURIComponent(latestSummary);
    document.getElementById("cta-mailto").setAttribute("href", href);
    document.getElementById("footer-mailto").setAttribute("href", href);
  }

  Object.keys(inputs).forEach(function (k) {
    inputs[k].addEventListener("input", compute);
    inputs[k].addEventListener("change", compute);
  });

  var copyBtn = document.getElementById("cta-copy");
  copyBtn.addEventListener("click", function () {
    function done(label) {
      copyBtn.textContent = label;
      setTimeout(function () { copyBtn.textContent = "Copy Summary"; }, 2200);
    }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = latestSummary;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      done(ok ? "Copied Summary" : "Use Send Property Model");
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(latestSummary).then(function () { done("Copied Summary"); }, fallback);
    } else {
      fallback();
    }
  });

  compute();
})();

/* Gil Marketing v2 mobile navigation drawer */
(function () {
  var menuBtn = document.querySelector(".menu-toggle");
  var drawer = document.getElementById("mobile-drawer");
  if (!menuBtn || !drawer) return;
  menuBtn.addEventListener("click", function () {
    var isOpen = !drawer.hasAttribute("hidden");
    if (isOpen) {
      drawer.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
    } else {
      drawer.removeAttribute("hidden");
      menuBtn.setAttribute("aria-expanded", "true");
    }
  });
  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      drawer.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
})();
