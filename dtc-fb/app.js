(function () {
  "use strict";

  var inputs = {
    revenue: document.getElementById("in-revenue"),
    aov: document.getElementById("in-aov"),
    repeat: document.getElementById("in-repeat"),
    share: document.getElementById("in-share"),
    spend: document.getElementById("in-spend"),
  };

  var usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  var num = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

  var TARGET_LOW = 0.30;
  var TARGET_HIGH = 0.35;
  var REPL_LOW = 0.03;
  var REPL_HIGH = 0.06;
  var RAMP = 0.25 + 0.60 + 1.00;

  function money(n) { return usd.format(Math.round(n)); }
  function range(a, b) { return Math.round(a) === Math.round(b) ? money(a) : money(a) + " – " + money(b); }
  function pct(x) { return Math.round(x * 100) + "%"; }
  function pctRange(a, b) { return Math.round(a * 100) === Math.round(b * 100) ? pct(a) : pct(a) + " – " + pct(b); }

  function fillTrack(el) {
    var min = Number(el.min), max = Number(el.max), val = Number(el.value);
    el.style.setProperty("--fill", ((val - min) / (max - min)) * 100 + "%");
  }

  function headroom(repeat) {
    // 1.0 at 10% repeat, 0.4 at 50% repeat
    return 1 - 0.6 * ((repeat - 0.10) / 0.40);
  }

  function model(s) {
    var owned = s.revenue * s.share;
    var tLow = Math.max(TARGET_LOW, s.share);
    var tHigh = Math.max(TARGET_HIGH, s.share);
    var h = headroom(s.repeat);
    var shareLow = s.revenue * (tLow - s.share);
    var shareHigh = s.revenue * (tHigh - s.share);
    var replLow = s.revenue * REPL_LOW * h;
    var replHigh = s.revenue * REPL_HIGH * h;
    var mLow = shareLow + replLow;
    var mHigh = shareHigh + replHigh;
    return {
      owned: owned,
      tLow: tLow,
      tHigh: tHigh,
      headroom: h,
      shareLow: shareLow,
      shareHigh: shareHigh,
      replLow: replLow,
      replHigh: replHigh,
      mLow: mLow,
      mHigh: mHigh,
      lift90Low: mLow * RAMP,
      lift90High: mHigh * RAMP,
      annualLow: mLow * 12,
      annualHigh: mHigh * 12,
      orders: s.revenue / s.aov,
      paidRatio: s.spend / s.revenue,
    };
  }

  function setText(id, text) { document.getElementById(id).textContent = text; }

  function blueprintFor(s, m) {
    var cadence = s.aov <= 45 ? "21 and 30-day" : s.aov >= 85 ? "30 and 45-day" : "21, 30, and 45-day";

    var p1 = "Audit Shopify, email, and SMS attribution, and map the path from ad click to first order and first reorder. ";
    if (s.share < 0.15) {
      p1 += "Owned email and SMS carry " + pct(s.share) + " of revenue today, so the priority is building welcome education, first-order follow-up, and browse and cart recovery before adding spend. ";
    } else if (s.share < 0.30) {
      p1 += "Owned email and SMS carry " + pct(s.share) + " of revenue, so tighten welcome education and post-purchase flows and close the gaps that let first-time buyers lapse. ";
    } else {
      p1 += "Owned email and SMS already carry " + pct(s.share) + " of revenue, so the first month focuses on segmentation and flow quality rather than rebuilding the basics. ";
    }
    if (m.paidRatio >= 0.30) {
      p1 += "Paid media spend equals about " + pct(m.paidRatio) + " of store revenue, so review creative angles and first-order offers, including flavor bundles, before scaling budget.";
    } else {
      p1 += "Set up creator sampling briefs and seed the first wave of flavor-led content alongside current Meta and TikTok campaigns.";
    }

    var p2 = "Launch flavor discovery and cross-sell sequences, then turn on " + cadence + " replenishment triggers matched to consumption speed and pack size. ";
    if (s.repeat < 0.25) {
      p2 += "With a " + pct(s.repeat) + " repeat rate, most buyers have not placed a second order, so the timed reorder reminder and a second-order flavor bundle carry the most weight.";
    } else if (s.repeat < 0.40) {
      p2 += "With a " + pct(s.repeat) + " repeat rate, split flows between bringing first-time buyers back and introducing repeat buyers to flavors they have not tried.";
    } else {
      p2 += "With a " + pct(s.repeat) + " repeat rate, the base already reorders well, so focus on flavor cross-sell and larger replenishment bundles to grow order value.";
    }
    if (s.aov <= 45) {
      p2 += " At a " + money(s.aov) + " average order, test variety packs and multi-bag bundles as the replenishment offer.";
    }

    var p3 = "Introduce subscription migration to customers who have reordered and found a favorite, and launch VIP drop flows with early access to new flavors. ";
    p3 += "Scale creator sampling around the flavors and angles with the strongest repeat behavior, and review owned revenue share against the modeled " + pctRange(m.tLow, m.tHigh) + " before reallocating paid budget toward cohorts that reorder.";

    return [
      { days: "Days 1–30", name: "Tracking, Flow Audit & Creator Sampling Setup", desc: p1 },
      { days: "Days 31–60", name: "Flavor Discovery & Timed Replenishment", desc: p2 },
      { days: "Days 61–90", name: "Subscription Migration, VIP Drops & Scaled Sampling", desc: p3 },
    ];
  }

  var latestSummary = "";
  var latest = null;

  function compute() {
    var s = {
      revenue: Number(inputs.revenue.value),
      aov: Number(inputs.aov.value),
      repeat: Number(inputs.repeat.value) / 100,
      share: Number(inputs.share.value) / 100,
      spend: Number(inputs.spend.value),
    };
    Object.keys(inputs).forEach(function (k) { fillTrack(inputs[k]); });

    setText("out-revenue", money(s.revenue));
    setText("out-aov", money(s.aov));
    setText("out-repeat", pct(s.repeat));
    setText("out-share", pct(s.share));
    setText("out-spend", money(s.spend));

    var m = model(s);
    latest = { s: s, m: m };

    setText("res-lift90", range(m.lift90Low, m.lift90High));
    setText("res-lift90-note", "Cumulative incremental owned email/SMS revenue across the first 90 days as flows phase in, from moving owned share toward " + pctRange(m.tLow, m.tHigh) + " plus a replenishment cadence.");
    setText("res-owned", money(m.owned));
    setText("res-owned-note", pct(s.share) + " of " + money(s.revenue) + " monthly store revenue.");
    setText("res-annual", range(m.annualLow, m.annualHigh));
    setText("res-annual-note", "Steady-state monthly owned lift sustained across twelve months.");

    setText("res-target-share", pctRange(m.tLow, m.tHigh));
    setText("res-monthly-lift", range(m.mLow, m.mHigh));
    setText("res-day90-owned", range(m.owned + m.mLow, m.owned + m.mHigh));
    setText("res-orders", num.format(Math.round(m.orders)));
    setText("res-paid-ratio", pct(m.paidRatio));

    var bp = blueprintFor(s, m);
    setText("blueprint-sub", "Tailored to " + money(s.revenue) + " monthly revenue, a " + money(s.aov) + " average order, a " + pct(s.repeat) + " repeat rate, " + pct(s.share) + " owned revenue share, and " + money(s.spend) + " monthly paid spend.");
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
      "Gil Marketing — DTC F&B Paid-to-Owned LTV & Replenishment Model",
      "Illustrative CPG Economics Model (planning illustration, not a forecast or guarantee)",
      "",
      "Inputs:",
      "- Monthly store revenue: " + money(s.revenue),
      "- Average order value: " + money(s.aov),
      "- Current repeat purchase rate: " + pct(s.repeat),
      "- Current owned email/SMS revenue share: " + pct(s.share),
      "- Monthly paid media spend: " + money(s.spend) + " (" + pct(m.paidRatio) + " of store revenue)",
      "",
      "Outputs:",
      "- Current owned monthly revenue: " + money(m.owned),
      "- Illustrative 90-day owned revenue lift: " + range(m.lift90Low, m.lift90High),
      "- Steady-state monthly owned lift by day 90: " + range(m.mLow, m.mHigh),
      "- Owned share modeled toward: " + pctRange(m.tLow, m.tHigh),
      "- Day-90 owned monthly revenue: " + range(m.owned + m.mLow, m.owned + m.mHigh),
      "- Estimated annualized compounding LTV opportunity: " + range(m.annualLow, m.annualHigh),
      "- Approximate monthly orders: " + num.format(Math.round(m.orders)),
      "",
      "30/60/90-Day Execution Blueprint:",
    ];
    bp.forEach(function (p) { lines.push("- " + p.days + " — " + p.name + ": " + p.desc); });
    lines.push("", "Brand name / store URL: ", "Best time for a 15-minute F&B growth audit: ");
    lines.push("", "Modeled at https://grandpajackai.github.io/gil-ventures-hub/dtc-fb/");
    latestSummary = lines.join("\n");

    var href = "mailto:brandon@gil.marketing?subject=" +
      encodeURIComponent("DTC F&B Brand Model — " + money(s.revenue) + "/mo") +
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
      done(ok ? "Copied Summary" : "Use Send Brand Model");
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(latestSummary).then(function () { done("Copied Summary"); }, fallback);
    } else {
      fallback();
    }
  });

  window.__dtcFbModel = function () { return { latest: latest, summary: latestSummary }; };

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
