(function () {
  "use strict";

  var inputs = {
    fleet: document.getElementById("in-fleet"),
    rate: document.getElementById("in-rate"),
    retention: document.getElementById("in-retention"),
    shoulder: document.getElementById("in-shoulder"),
  };
  var basisInputs = Array.prototype.slice.call(document.querySelectorAll('input[name="basis"]'));

  var usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  var num = new Intl.NumberFormat("en-US");

  function money(n) { return usd.format(Math.round(n)); }
  function plural(n, word) { return n + " " + word + (n === 1 ? "" : "s"); }
  function basis() {
    for (var i = 0; i < basisInputs.length; i++) if (basisInputs[i].checked) return basisInputs[i].value;
    return "management";
  }

  function fillTrack(el) {
    var min = Number(el.min), max = Number(el.max), val = Number(el.value);
    el.style.setProperty("--fill", ((val - min) / (max - min)) * 100 + "%");
  }

  var latestSummary = "";

  function blueprintFor(s) {
    var charter = s.basis === "charter";
    var fleet = plural(s.fleet, "vessel");

    var p1 = "Build the filmed 3D vessel and marina world for your " + fleet + ", install tracking from ad click through inquiry and your CRM, and launch high-net-worth Meta, Google Search, and YouTube campaigns aimed at ";
    p1 += charter
      ? "charter guests and repeat clients around the " + money(s.rate) + " average weekly charter rate."
      : "yacht owners around the " + money(s.rate) + " average monthly management retainer.";
    if (s.fleet >= 25) {
      p1 += " At " + fleet + ", segment creative by vessel size and home port so each audience sees the fleet that fits them.";
    } else {
      p1 += " With a fleet of " + fleet + ", keep creative specific to individual vessels and the waters you serve.";
    }

    var p2 = "Turn on instant inquiry response and consultation booking, then schedule hurricane readiness briefings, Bahamas winter crossing preparation, annual haul-out and refit reminders, and ";
    p2 += charter ? "VIP charter rebooking invitations" : "owner check-ins and service updates";
    p2 += " by email and SMS.";
    if (s.shoulder >= 10) {
      p2 += " With " + plural(s.shoulder, "unbooked shoulder-season week") + " per vessel, open shoulder-season outreach early and send it first to past guests and current owners.";
    } else {
      p2 += " With " + plural(s.shoulder, "unbooked shoulder-season week") + " per vessel, use shoulder-season notes to fill specific open dates rather than discounting broadly.";
    }

    var p3;
    if (s.retention >= 90) {
      p3 = "Retention is already " + s.retention + "%, so protect it with owner anniversary and renewal flows, add referral invitations for current owners, and focus growth on filling shoulder-season weeks.";
    } else if (s.retention <= 75) {
      p3 = "At " + s.retention + "% retention, roughly " + (100 - s.retention) + "% of " + (charter ? "repeat charter relationships" : "managed vessels") + " turn over each year. Prioritize renewal, win-back, and post-service follow-up flows before adding acquisition spend, then layer in shoulder-season offers.";
    } else {
      p3 = "At " + s.retention + "% retention, add renewal reminders ahead of each agreement or season, post-service follow-up, and owner referral flows, and send shoulder-season offers to past guests and current owners first.";
    }

    return [
      { days: "Days 1–30", name: "3D Vessel & Marina World + Tracking + High-Net-Worth Paid Acquisition", desc: p1 },
      { days: "Days 31–60", name: "Seasonal Owner & Charter Email/SMS Flows + Inquiry Follow-Up", desc: p2 },
      { days: "Days 61–90", name: "Retention Compounding + Shoulder-Season Fill", desc: p3 },
    ];
  }

  function compute() {
    var b = basis();
    var charter = b === "charter";
    var s = {
      basis: b,
      fleet: Number(inputs.fleet.value),
      rate: Number(inputs.rate.value),
      retention: Number(inputs.retention.value),
      shoulder: Number(inputs.shoulder.value),
    };

    Object.keys(inputs).forEach(function (k) { fillTrack(inputs[k]); });

    document.getElementById("label-rate").textContent = charter ? "Average Weekly Charter Rate" : "Average Monthly Management Retainer";
    document.getElementById("out-fleet").textContent = num.format(s.fleet);
    document.getElementById("out-rate").textContent = money(s.rate);
    document.getElementById("out-retention").textContent = s.retention + "%";
    document.getElementById("out-shoulder").textContent = plural(s.shoulder, "week");

    var bookedWeeks = 52 - s.shoulder;
    var perVesselAnnual = charter ? s.rate * bookedWeeks : s.rate * 12;
    var weeklyValue = charter ? s.rate : (s.rate * 12) / 52;

    var base = s.fleet * perVesselAnnual;
    var attrition = base * (1 - s.retention / 100);
    var retLow = attrition * 0.25;
    var retHigh = attrition * 0.5;

    var shoulderExposed = s.fleet * s.shoulder * weeklyValue;
    var shLow = shoulderExposed * 0.25;
    var shHigh = shoulderExposed * 0.5;

    var totalLow = retLow + shLow;
    var totalHigh = retHigh + shHigh;

    document.getElementById("res-recovery").textContent = money(totalLow) + " – " + money(totalHigh);
    document.getElementById("res-recovery-note").textContent =
      "Illustrative 12-month range across " + plural(s.fleet, "vessel") + " if 25–50% of revenue exposed to attrition is won back and 25–50% of unbooked shoulder-season weeks are filled. Not a guarantee.";
    document.getElementById("res-base").textContent = money(base);
    document.getElementById("res-base-note").textContent = charter
      ? num.format(s.fleet) + " vessels × " + money(s.rate) + " per week × " + bookedWeeks + " weeks outside the unbooked shoulder season."
      : num.format(s.fleet) + " vessels × " + money(s.rate) + " per month × 12.";
    document.getElementById("res-attrition").textContent = money(attrition);
    document.getElementById("res-attrition-note").textContent =
      (100 - s.retention) + "% annual turnover applied to annualized base fleet revenue.";
    document.getElementById("res-ret-recovery").textContent = money(retLow) + " – " + money(retHigh);
    document.getElementById("res-shoulder-recovery").textContent = money(shLow) + " – " + money(shHigh);

    var bp = blueprintFor(s);
    var basisLabel = charter ? "charter fleet" : "yacht management";
    document.getElementById("blueprint-sub").textContent =
      "Tuned to " + basisLabel + " with " + plural(s.fleet, "vessel") + " at " + money(s.rate) + (charter ? " average weekly charter rate" : " average monthly retainer") +
      ", " + s.retention + "% annual retention, and " + plural(s.shoulder, "unbooked shoulder-season week") + " per vessel.";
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
      "Gil Marketing — Illustrative Marine Economics Model",
      "",
      "Fleet inputs:",
      "- Revenue basis: " + (charter ? "Charter fleet (weekly charter rate)" : "Yacht management (monthly retainer)"),
      "- Managed vessels or charter fleet size: " + num.format(s.fleet),
      "- " + (charter ? "Average weekly charter rate: " : "Average monthly management retainer: ") + money(s.rate),
      "- Current annual client/owner retention: " + s.retention + "%",
      "- Unbooked shoulder-season weeks per vessel: " + s.shoulder,
      "",
      "Model outputs (illustrative, not a guarantee):",
      "- Annualized base fleet revenue: " + money(base),
      "- Annual revenue exposed to attrition: " + money(attrition),
      "- Illustrative 12-month retention and shoulder-season recovery opportunity: " + money(totalLow) + " to " + money(totalHigh),
      "  - Retention recovery (25-50% of attrition won back): " + money(retLow) + " to " + money(retHigh),
      "  - Shoulder-season recovery (25-50% of unbooked weeks filled): " + money(shLow) + " to " + money(shHigh),
      "",
      "30/60/90-Day Marine Growth Architecture Blueprint:",
    ];
    bp.forEach(function (p) { lines.push("- " + p.days + " — " + p.name + ": " + p.desc); });
    lines.push("", "Company name / home port: ", "Best time for a 15-minute marine growth audit: ");
    lines.push("", "Modeled at https://grandpajackai.github.io/gil-ventures-hub/marine-growth/");
    latestSummary = lines.join("\n");

    var href = "mailto:brandon@gil.marketing?subject=" +
      encodeURIComponent("Marine Economics Model — " + plural(s.fleet, "vessel") + (charter ? " (charter)" : " (management)")) +
      "&body=" + encodeURIComponent(latestSummary);
    document.getElementById("cta-mailto").setAttribute("href", href);
    document.getElementById("footer-mailto").setAttribute("href", href);
  }

  Object.keys(inputs).forEach(function (k) {
    inputs[k].addEventListener("input", compute);
    inputs[k].addEventListener("change", compute);
  });
  basisInputs.forEach(function (el) { el.addEventListener("change", compute); });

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
      done(ok ? "Copied Summary" : "Use Send Fleet Model");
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
