(function () {
  // Mobile drawer toggle
  const toggle = document.querySelector(".menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (toggle && drawer) {
    toggle.addEventListener("click", () => {
      const open = !drawer.hidden;
      drawer.hidden = open;
      toggle.setAttribute("aria-expanded", String(!open));
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Paid + Post-Click Readiness Estimator
  const spendInput = document.getElementById("spend-range");
  const ownedInput = document.getElementById("owned-range");
  const verticalSelect = document.getElementById("vertical-select");
  const stackSelect = document.getElementById("stack-select");

  const spendOut = document.getElementById("spend-output");
  const ownedOut = document.getElementById("owned-output");
  const scoreVal = document.getElementById("score-val");
  const tierVal = document.getElementById("tier-val");
  const bottleneckVal = document.getElementById("bottleneck-val");
  const oppVal = document.getElementById("opportunity-val");
  const practiceLink = document.getElementById("recommended-practice-link");

  const practiceMap = {
    dtc: {
      label: "Open DTC F&B Practice →",
      url: "https://grandpajackai.github.io/gil-ventures-hub/dtc-fb/",
      mult: 3.1,
    },
    restricted: {
      label: "Open Restricted-Category Practice →",
      url: "https://grandpajackai.github.io/gil-restricted-growth/",
      mult: 3.4,
    },
    multifamily: {
      label: "Open Multifamily Lease-Up Practice →",
      url: "https://grandpajackai.github.io/gil-ventures-hub/multifamily/",
      mult: 3.6,
    },
    marine: {
      label: "Open Luxury Marine Practice →",
      url: "https://grandpajackai.github.io/gil-ventures-hub/marine-growth/",
      mult: 3.2,
    },
    retention: {
      label: "Open Retention & LTV Practice →",
      url: "https://grandpajackai.github.io/gil-ventures-hub/retention/",
      mult: 3.0,
    },
  };

  function fmtCurrency(n) {
    if (n >= 1000000) return "$" + (n / 1000000).toFixed(2).replace(/\.00$/, "") + "M";
    return "$" + Math.round(n / 1000) + "K";
  }

  function updateEstimator() {
    if (!spendInput || !ownedInput || !verticalSelect || !stackSelect) return;

    const spend = Number(spendInput.value);
    const owned = Number(ownedInput.value);
    const vert = verticalSelect.value;
    const stack = stackSelect.value;

    spendOut.textContent = "$" + spend.toLocaleString("en-US") + " / mo";
    ownedOut.textContent = owned + "%";

    const stackBonus = stack === "segmented" ? 30 : stack === "basic" ? 15 : 0;
    const ownedScore = Math.min(55, Math.round((owned / 35) * 55));
    const scaleScore = spend >= 50000 ? 15 : spend >= 25000 ? 12 : 10;
    const score = Math.max(18, Math.min(96, ownedScore + stackBonus + scaleScore));

    scoreVal.textContent = String(score);

    if (score < 45) {
      tierVal.textContent = "High Post-Click Leakage";
      bottleneckVal.textContent =
        "Paid acquisition is funding first-order traffic with minimal owned follow-up. Installing message-matched welcome, cart, and replenishment flows is the fastest path to lowering blended CAC.";
    } else if (score < 72) {
      tierVal.textContent = "Margin Leaking After Click";
      bottleneckVal.textContent =
        "Paid media is carrying too much of first-order economics while post-click email/SMS capture, replenishment cadence, and flagship brand differentiation remain under-built.";
    } else {
      tierVal.textContent = "Ready to Compound & Scale";
      bottleneckVal.textContent =
        "Owned lifecycle foundations are healthy. Highest leverage now comes from scaling creative velocity, creator sampling, and cinema-grade 3D brand experiences that lift conversion rate.";
    }

    const meta = practiceMap[vert] || practiceMap.retention;
    const annualPaidRev = spend * 12 * meta.mult;
    const targetOwnedGap = Math.max(0.06, (30 - owned) / 100);
    const low = Math.max(60000, annualPaidRev * targetOwnedGap * 0.55);
    const high = Math.max(115000, annualPaidRev * targetOwnedGap * 0.95);

    oppVal.textContent = fmtCurrency(low) + " – " + fmtCurrency(high);
    practiceLink.textContent = meta.label;
    practiceLink.href = meta.url;
  }

  [spendInput, ownedInput, verticalSelect, stackSelect].forEach((el) => {
    if (el) el.addEventListener("input", updateEstimator);
    if (el) el.addEventListener("change", updateEstimator);
  });
  updateEstimator();
})();
