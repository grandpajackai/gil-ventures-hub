(function () {
  "use strict";

  var DAYS = 30;
  var PAID_LOW = 6;
  var PAID_HIGH = 12;
  var PLATFORMS = [
    { id: "shorts", name: "YouTube Shorts" },
    { id: "tiktok", name: "TikTok" },
    { id: "reels", name: "Instagram Reels" }
  ];
  var SCENARIOS = { 2500: "Conservative", 10000: "Mid", 35000: "Breakout" };

  var volume = document.getElementById("in-volume");
  var budget = document.getElementById("in-budget");
  var platformInputs = Array.prototype.slice.call(document.querySelectorAll('input[name="platform"]'));
  var scenarioInputs = Array.prototype.slice.call(document.querySelectorAll('input[name="scenario"]'));

  var usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  var usd2 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var num = new Intl.NumberFormat("en-US");

  function fillTrack(el) {
    var min = Number(el.min), max = Number(el.max), val = Number(el.value);
    el.style.setProperty("--fill", ((val - min) / (max - min)) * 100 + "%");
  }

  function cadenceLabel(perDay) {
    var rounded = Math.round(perDay * 10) / 10;
    var txt = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
    return txt + (rounded === 1 ? " clip / day" : " clips / day");
  }

  function joinNames(names) {
    if (names.length <= 1) return names.join("");
    if (names.length === 2) return names[0] + " and " + names[1];
    return names.slice(0, -1).join(", ") + ", and " + names[names.length - 1];
  }

  function selectedPlatforms() {
    return platformInputs.filter(function (i) { return i.checked; }).map(function (i) {
      return PLATFORMS.filter(function (p) { return p.id === i.value; })[0];
    });
  }

  function selectedScenario() {
    var s = scenarioInputs.filter(function (i) { return i.checked; })[0];
    return s ? Number(s.value) : 10000;
  }

  var latestBrief = "";

  function blueprintFor(s) {
    var plats = s.platforms.length ? joinNames(s.platforms.map(function (p) { return p.name; })) : "your chosen platforms";
    var perDay = cadenceLabel(s.volume / DAYS);

    var p1 = "Review the long-form library, pick the moments with the strongest payoff, and build the open-loop hook and clip-matched headline approach for your voice. Set up tracking links to your brand, artist, or release pages" + (s.platforms.length ? " and confirm posting access for " + plats + "." : ".");
    var p2 = "Render the first batch in native 9:16 with safe-zone checks, word-synced captions, and loudness normalization, then review each clip visually before anything is scheduled. Target cadence from here is " + perDay + " on each platform.";
    var p3 = "Move to steady daily syndication" + (s.platforms.length ? " across " + plats : "") + " at " + s.volume + " clips a month, with real-clip compilations added where the footage supports them.";
    var p4 = "Review which hooks, headlines, and formats held attention longest, compare actual views per clip with the " + SCENARIOS[s.views].toLowerCase() + " scenario of " + num.format(s.views) + " used in this model, and tune the next month's selection and cadence.";

    return [
      { days: "Days 1–5", name: "Source Audit & Hook Strategy", desc: p1 },
      { days: "Days 6–12", name: "First Batch, Rendering & Visual QA", desc: p2 },
      { days: "Days 13–23", name: "Daily Multi-Platform Syndication", desc: p3 },
      { days: "Days 24–30", name: "Performance Review & Iteration", desc: p4 }
    ];
  }

  function compute() {
    var platforms = selectedPlatforms();
    var s = {
      volume: Number(volume.value),
      budget: Number(budget.value),
      views: selectedScenario(),
      platforms: platforms
    };
    fillTrack(volume);
    fillTrack(budget);

    document.getElementById("out-volume").textContent = s.volume + " clips";
    document.getElementById("out-budget").textContent = usd.format(s.budget);

    var note = document.getElementById("platform-note");
    note.textContent = platforms.length
      ? "Each clip is syndicated to every selected platform."
      : "Select at least one platform to model reach.";

    var n = platforms.length;
    var placements = s.volume * n;
    var impressions = placements * s.views;

    document.getElementById("res-impressions").textContent = n ? num.format(impressions) : "—";
    document.getElementById("res-impressions-note").textContent = n
      ? s.volume + " clips × " + num.format(s.views) + " " + SCENARIOS[s.views].toLowerCase() + " views per clip × " + n + (n === 1 ? " platform" : " platforms") + ". Illustrative, based on the scenario you selected."
      : "No platform selected.";

    var cpmEl = document.getElementById("res-cpm");
    var cpmNote = document.getElementById("res-cpm-note");
    var cpm = null;
    if (n) {
      cpm = s.budget / impressions * 1000;
      cpmEl.textContent = usd2.format(cpm);
      var cmp;
      if (cpm < PAID_LOW) cmp = "below";
      else if (cpm > PAID_HIGH) cmp = "above";
      else cmp = "within";
      cpmNote.textContent = usd.format(s.budget) + " budget ÷ " + num.format(impressions) + " impressions × 1,000. " +
        (cmp === "within" ? "Within" : (cmp === "below" ? "Below" : "Above")) +
        " the illustrative paid social benchmark range of $" + PAID_LOW + "–$" + PAID_HIGH + " CPM.";
    } else {
      cpmEl.textContent = "—";
      cpmNote.textContent = "Select at least one platform.";
    }

    document.getElementById("res-placements").textContent = n ? num.format(placements) : "—";
    document.getElementById("res-placements-note").textContent = n
      ? s.volume + " clips posted on " + n + (n === 1 ? " platform." : " platforms each.")
      : "No platform selected.";

    var rows = document.getElementById("cadence-rows");
    rows.innerHTML = "";
    var perDay = s.volume / DAYS;
    PLATFORMS.forEach(function (p) {
      var on = platforms.some(function (x) { return x.id === p.id; });
      var row = document.createElement("div");
      row.className = "cadence-row" + (on ? "" : " is-off");
      var a = document.createElement("span"); a.textContent = p.name;
      var b = document.createElement("span"); b.textContent = on ? cadenceLabel(perDay) : "Not selected";
      row.appendChild(a); row.appendChild(b);
      rows.appendChild(row);
    });

    var bp = blueprintFor(s);
    document.getElementById("blueprint-sub").textContent =
      "Tuned to " + s.volume + " clips a month" + (n ? " across " + joinNames(platforms.map(function (p) { return p.name; })) : "") +
      ", the " + SCENARIOS[s.views].toLowerCase() + " scenario of " + num.format(s.views) + " views per clip, and a " + usd.format(s.budget) + " monthly budget.";
    var bpRows = document.getElementById("blueprint-rows");
    bpRows.innerHTML = "";
    bp.forEach(function (p) {
      var row = document.createElement("div");
      row.className = "bp-row";
      var d = document.createElement("span"); d.className = "bp-days"; d.textContent = p.days;
      var nm = document.createElement("h4"); nm.className = "bp-name"; nm.textContent = p.name;
      var t = document.createElement("p"); t.className = "bp-desc"; t.textContent = p.desc;
      row.appendChild(d); row.appendChild(nm); row.appendChild(t);
      bpRows.appendChild(row);
    });

    var lines = [
      "Rebel Clips — Campaign Brief (Illustrative Distribution Model)",
      "",
      "Campaign inputs:",
      "- Target monthly clip volume: " + s.volume + " clips",
      "- Platforms: " + (n ? platforms.map(function (p) { return p.name; }).join(", ") : "None selected"),
      "- Average views per clip scenario: " + SCENARIOS[s.views] + " (" + num.format(s.views) + ")",
      "- Monthly retainer / campaign budget: " + usd.format(s.budget),
      "",
      "Model outputs (illustrative, not a guarantee):",
      "- Projected monthly organic impressions: " + (n ? num.format(impressions) : "n/a"),
      "- Monthly placements: " + (n ? num.format(placements) : "n/a"),
      "- Illustrative effective CPM: " + (cpm === null ? "n/a" : usd2.format(cpm)) + " (illustrative paid social benchmark range $" + PAID_LOW + "-$" + PAID_HIGH + ")",
      "- Recommended daily cadence per platform: " + cadenceLabel(perDay),
      "",
      "30-Day Launch Blueprint:"
    ];
    bp.forEach(function (p) { lines.push("- " + p.days + " — " + p.name + ": " + p.desc); });
    lines.push("", "Brand / show / artist name: ", "Links to long-form content: ", "Best time for a 15-minute distribution call: ");
    lines.push("", "Modeled at https://grandpajackai.github.io/gil-ventures-hub/rebel-clips/");
    latestBrief = lines.join("\n");

    var href = "mailto:brandon@gil.marketing?subject=" +
      encodeURIComponent("Rebel Clips Campaign Brief — " + s.volume + " clips/mo") +
      "&body=" + encodeURIComponent(latestBrief);
    document.getElementById("cta-mailto").setAttribute("href", href);
    document.getElementById("footer-mailto").setAttribute("href", href);
  }

  [volume, budget].concat(platformInputs, scenarioInputs).forEach(function (el) {
    el.addEventListener("input", compute);
    el.addEventListener("change", compute);
  });

  var copyBtn = document.getElementById("cta-copy");
  copyBtn.addEventListener("click", function () {
    function done(label) {
      copyBtn.textContent = label;
      setTimeout(function () { copyBtn.textContent = "Copy Brief"; }, 2200);
    }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = latestBrief;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      done(ok ? "Copied Brief" : "Use Send Campaign Brief");
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(latestBrief).then(function () { done("Copied Brief"); }, fallback);
    } else {
      fallback();
    }
  });

  compute();
})();
