(function () {
  "use strict";

  var inputs = {
    revenue: document.getElementById("in-revenue"),
    share: document.getElementById("in-share"),
    repeat: document.getElementById("in-repeat"),
    aov: document.getElementById("in-aov"),
    spend: document.getElementById("in-spend"),
  };

  var usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  var num = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

  function money(n) { return usd.format(Math.round(n)); }
  function pct(x, digits) {
    var v = x * 100;
    return (digits ? v.toFixed(digits) : Math.round(v).toString()) + "%";
  }
  function range(a, b, fmt) { return fmt(a) === fmt(b) ? fmt(a) : fmt(a) + " – " + fmt(b); }

  function fillTrack(el) {
    var min = Number(el.min), max = Number(el.max), val = Number(el.value);
    el.style.setProperty("--fill", ((val - min) / (max - min)) * 100 + "%");
  }

  var latestSummary = "";
  var REPEAT_WEIGHT = 0.5;
  var RAMP_MONTHS = 6; // even ramp from 0 to full over 12 months

  function roadmapFor(s) {
    var sharePct = Math.round(s.share * 100);
    var repeatPct = Math.round(s.repeat * 100);

    var p1 = "Audit the Klaviyo account, flows, segments, and deliverability, and map every live Meta, Google, and TikTok ad angle to the welcome and recovery messages a new subscriber receives. ";
    if (s.share < 0.25) {
      p1 += "Owned channels bring in " + sharePct + "% of revenue today, so launch the acquisition-matched welcome series and the browse and checkout recovery flows first, where the gap to a 25–35% owned-channel share is widest.";
    } else if (s.share < 0.35) {
      p1 += "Owned channels already bring in " + sharePct + "% of revenue, so rebuild welcome and recovery around each ad angle and tighten segmentation rather than adding volume.";
    } else {
      p1 += "Owned channels already bring in " + sharePct + "% of revenue, above the modeled band, so protect that base: refresh welcome and recovery creative by ad angle and confirm tracking attributes email and SMS revenue correctly.";
    }
    if (s.spend >= 60000) {
      p1 += " At " + money(s.spend) + " a month in paid spend, confirm sending domains, authentication, and list hygiene before acquisition volume climbs further.";
    }

    var p2 = "Build post-purchase onboarding timed to how the product is used, then predictive replenishment and cross-sell keyed to each customer's consumption window. ";
    if (s.repeat < 0.25) {
      p2 += "With a " + repeatPct + "% repeat customer rate, the second order is the priority: make the path from first delivery to second purchase short, clear, and well timed.";
    } else {
      p2 += "With a " + repeatPct + "% repeat customer rate, focus on reorder timing and relevant cross-sells that lift order frequency among customers who already come back.";
    }
    if (s.aov >= 150) {
      p2 += " At a " + money(s.aov) + " average order value, give post-purchase messages more education and service, since considered purchases reward reassurance over urgency.";
    }

    var p3 = "Introduce VIP tiering with early access and drop exclusives for top-decile customers, launch win-back for lapsing buyers, and add a sunset flow that protects inbox placement. ";
    if (s.spend >= 60000) {
      p3 += "As paid scale continues, review engagement-based sending and suppression monthly so deliverability keeps pace with list growth.";
    } else {
      p3 += "Review flow revenue, repeat rate, and owned-channel share against the starting point, and shift campaign sends toward the segments that respond.";
    }

    return [
      { days: "Days 1–30", name: "Audit, Tracking & Acquisition-Matched Welcome + Recovery", desc: p1 },
      { days: "Days 31–60", name: "Post-Purchase Onboarding + Predictive Replenishment", desc: p2 },
      { days: "Days 61–90", name: "VIP Tiering, Win-Back & Deliverability Protection", desc: p3 },
    ];
  }

  function compute() {
    var s = {
      revenue: Number(inputs.revenue.value),
      share: Number(inputs.share.value) / 100,
      repeat: Number(inputs.repeat.value) / 100,
      aov: Number(inputs.aov.value),
      spend: Number(inputs.spend.value),
    };
    Object.keys(inputs).forEach(function (k) { fillTrack(inputs[k]); });

    document.getElementById("out-revenue").textContent = money(s.revenue);
    document.getElementById("out-share").textContent = pct(s.share);
    document.getElementById("out-repeat").textContent = pct(s.repeat);
    document.getElementById("out-aov").textContent = money(s.aov);
    document.getElementById("out-spend").textContent = money(s.spend);

    var owned = s.revenue * s.share;
    var orders = s.revenue / s.aov;

    var targetShareLow = Math.max(s.share, 0.25);
    var targetShareHigh = Math.max(s.share, 0.35);
    var targetRepeatLow = Math.min(1, s.repeat + 0.05);
    var targetRepeatHigh = Math.min(1, s.repeat + 0.10);

    function monthlyGain(ts, tr) {
      var shareGain = s.revenue * Math.max(0, ts - s.share);
      var repeatGain = s.revenue * Math.max(0, tr - s.repeat) * REPEAT_WEIGHT;
      return shareGain + repeatGain;
    }
    var mLow = monthlyGain(targetShareLow, targetRepeatLow);
    var mHigh = monthlyGain(targetShareHigh, targetRepeatHigh);
    var yLow = mLow * RAMP_MONTHS;
    var yHigh = mHigh * RAMP_MONTHS;

    var cacLow = mLow / (s.revenue + mLow);
    var cacHigh = mHigh / (s.revenue + mHigh);

    document.getElementById("res-uplift").textContent = range(yLow, yHigh, money);
    document.getElementById("res-uplift-note").textContent =
      "Illustrative additional revenue over 12 months if owned-channel share moves to " +
      range(targetShareLow, targetShareHigh, pct) + " and repeat customer rate rises to " +
      range(targetRepeatLow, targetRepeatHigh, pct) + ", ramping in across the year. Not a guarantee.";

    document.getElementById("res-owned").textContent = money(owned);
    document.getElementById("res-owned-note").textContent =
      money(s.revenue) + " monthly revenue × " + pct(s.share) + " email/SMS share.";

    document.getElementById("res-cac").textContent = range(cacLow, cacHigh, function (x) { return pct(x, 1); });
    document.getElementById("res-cac-note").textContent =
      "Modeled drop in paid spend per dollar of monthly revenue at full run-rate, with " + money(s.spend) + " monthly spend held constant.";

    document.getElementById("res-target-share").textContent = range(targetShareLow, targetShareHigh, pct);
    document.getElementById("res-target-repeat").textContent = range(targetRepeatLow, targetRepeatHigh, pct);
    document.getElementById("res-orders").textContent = num.format(orders);
    document.getElementById("res-spend-ratio").textContent = pct(s.spend / s.revenue, 1);

    var bp = roadmapFor(s);
    document.getElementById("blueprint-sub").textContent =
      "Tuned to " + money(s.revenue) + " monthly revenue, " + pct(s.share) + " email/SMS revenue share, " +
      pct(s.repeat) + " repeat customer rate, " + money(s.aov) + " average order value, and " + money(s.spend) + " monthly paid spend.";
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
      "Gil Marketing — Illustrative Retention Model (Post-Click LTV & Email/SMS Revenue)",
      "",
      "Store inputs:",
      "- Monthly store revenue: " + money(s.revenue),
      "- Current email/SMS revenue share: " + pct(s.share),
      "- Current repeat customer rate: " + pct(s.repeat),
      "- Average order value: " + money(s.aov),
      "- Monthly paid ad spend: " + money(s.spend),
      "",
      "Model outputs (illustrative, not a guarantee):",
      "- Current monthly owned-channel revenue: " + money(owned),
      "- Illustrative 12-month compounding uplift: " + range(yLow, yHigh, money).replace(" – ", " to "),
      "- Modeled owned-channel share, month 12: " + range(targetShareLow, targetShareHigh, pct).replace(" – ", " to "),
      "- Modeled repeat customer rate, month 12: " + range(targetRepeatLow, targetRepeatHigh, pct).replace(" – ", " to "),
      "- Effective blended CAC reduction: " + range(cacLow, cacHigh, function (x) { return pct(x, 1); }).replace(" – ", " to "),
      "",
      "30/60/90-Day Lifecycle Build Roadmap:",
    ];
    bp.forEach(function (p) { lines.push("- " + p.days + " — " + p.name + ": " + p.desc); });
    lines.push("", "Store name / website: ", "Best time for a 15-minute retention and LTV audit: ");
    lines.push("", "Modeled at https://grandpajackai.github.io/gil-ventures-hub/retention/");
    latestSummary = lines.join("\n");

    var href = "mailto:brandon@gil.marketing?subject=" +
      encodeURIComponent("Retention & LTV Model — " + money(s.revenue) + " monthly revenue") +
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
      done(ok ? "Copied Summary" : "Use Send Retention Model");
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
