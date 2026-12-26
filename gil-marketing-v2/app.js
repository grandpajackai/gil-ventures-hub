(() => {
  /* ------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------ */
  const menuBtn = document.querySelector(".menu-toggle");
  const drawer = document.getElementById("mobile-drawer");

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const isOpen = !drawer.hasAttribute("hidden");
      if (isOpen) {
        drawer.setAttribute("hidden", "");
        menuBtn.setAttribute("aria-expanded", "false");
      } else {
        drawer.removeAttribute("hidden");
        menuBtn.setAttribute("aria-expanded", "true");
      }
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.setAttribute("hidden", "");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------
     2. Homepage Paid + Post-Click Readiness Estimator
     ------------------------------------------------------------------ */
  const spendInput = document.getElementById("spend-input");
  const spendOutput = document.getElementById("spend-output");
  const ownedInput = document.getElementById("owned-input");
  const ownedOutput = document.getElementById("owned-output");
  const verticalSelect = document.getElementById("vertical-select");
  const stackSelect = document.getElementById("stack-select");

  const scoreVal = document.getElementById("score-val");
  const tierVal = document.getElementById("tier-val");
  const bottleneckVal = document.getElementById("bottleneck-val");
  const oppVal = document.getElementById("opportunity-val");
  const practiceLink = document.getElementById("recommended-practice-link");

  if (spendInput && ownedInput && verticalSelect && stackSelect && scoreVal) {
    const practiceMap = {
      dtc: {
        label: "Open DTC Food & Beverage Practice →",
        url: "https://grandpajackai.github.io/gil-ventures-hub/dtc-fb/",
        mult: 3.4,
      },
      restricted: {
        label: "Open Restricted-Category Practice →",
        url: "https://grandpajackai.github.io/gil-restricted-growth/",
        mult: 3.8,
      },
      multifamily: {
        label: "Open Multifamily Lease-Up Practice →",
        url: "https://grandpajackai.github.io/gil-ventures-hub/multifamily/",
        mult: 4.5,
      },
      marine: {
        label: "Open Luxury Marine & Yacht Practice →",
        url: "https://grandpajackai.github.io/gil-ventures-hub/marine-growth/",
        mult: 4.2,
      },
      worlds: {
        label: "Open AI Systems & 3D Worlds Practice →",
        url: "https://grandpajackai.github.io/gil-ventures-hub/ai-worlds/",
        mult: 3.6,
      },
      retention: {
        label: "Open Post-Click Retention Practice →",
        url: "https://grandpajackai.github.io/gil-ventures-hub/retention/",
        mult: 3.5,
      },
    };

    const fmtCurrency = (n) => {
      if (n >= 1000000) return "$" + (n / 1000000).toFixed(2).replace(/\.00$/, "") + "M";
      return "$" + Math.round(n / 1000) + "K";
    };

    const updateEstimator = () => {
      const spend = Number(spendInput.value);
      const owned = Number(ownedInput.value);
      const vert = verticalSelect.value;
      const stack = stackSelect.value;

      spendOutput.textContent = "$" + spend.toLocaleString("en-US") + " / mo";
      ownedOutput.textContent = owned + "%";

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
    };

    [spendInput, ownedInput, verticalSelect, stackSelect].forEach((el) => {
      el.addEventListener("input", updateEstimator);
      el.addEventListener("change", updateEstimator);
    });
    updateEstimator();
  }

  /* ------------------------------------------------------------------
     3. Work Page Category Filter Tabs
     ------------------------------------------------------------------ */
  const filterTabs = document.querySelectorAll(".filter-tab[data-filter]");
  const worldPlates = document.querySelectorAll(".world-plate[data-category]");
  const filterCount = document.getElementById("filter-count");

  if (filterTabs.length > 0 && worldPlates.length > 0) {
    const applyFilter = (category) => {
      let visible = 0;
      worldPlates.forEach((plate) => {
        const match = category === "all" || plate.getAttribute("data-category") === category;
        plate.classList.toggle("is-hidden", !match);
        if (match) visible += 1;
      });
      if (filterCount) {
        filterCount.textContent =
          visible === 1 ? "Showing 1 live build" : "Showing " + visible + " live builds";
      }
      filterTabs.forEach((tab) => {
        const isActive = tab.getAttribute("data-filter") === category;
        tab.classList.toggle("is-active", isActive);
        tab.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
    };

    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        applyFilter(tab.getAttribute("data-filter") || "all");
      });
    });

    applyFilter("all");
  }

  /* ------------------------------------------------------------------
     4. Contact Page Project Brief Builder (Pre-filled mailto)
     ------------------------------------------------------------------ */
  const briefForm = document.getElementById("brief-form");
  if (briefForm) {
    const nameEl = document.getElementById("brief-name");
    const companyEl = document.getElementById("brief-company");
    const urlEl = document.getElementById("brief-url");
    const practiceEl = document.getElementById("brief-practice");
    const spendEl = document.getElementById("brief-spend");
    const goalEl = document.getElementById("brief-goal");

    const previewSubject = document.getElementById("preview-subject");
    const previewBody = document.getElementById("preview-body");
    const mailtoLink = document.getElementById("brief-mailto-link");
    const copyBtn = document.getElementById("brief-copy-btn");
    const copyStatus = document.getElementById("brief-copy-status");

    const buildBrief = () => {
      const name = (nameEl?.value || "").trim() || "[Your Name]";
      const company = (companyEl?.value || "").trim() || "[Brand / Company]";
      const url = (urlEl?.value || "").trim() || "[Website URL]";
      const practice = practiceEl?.value || "Post-Click Retention & Klaviyo LTV";
      const spend = spendEl?.value || "$25K – $75K / mo";
      const goal =
        (goalEl?.value || "").trim() ||
        "Walk through current paid acquisition, post-click lifecycle leaks, and highest-leverage 90-day priorities.";

      const subject = "Gil Marketing Brief — " + company + " (" + practice + ")";
      const body = [
        "Hi Brandon,",
        "",
        "Sharing a brief ahead of a growth audit conversation:",
        "",
        "Name: " + name,
        "Brand / Company: " + company,
        "Website: " + url,
        "Primary Practice: " + practice,
        "Current Monthly Paid Spend: " + spend,
        "",
        "Primary Bottleneck / 90-Day Objective:",
        goal,
        "",
        "Best,",
        name,
      ].join("\n");

      if (previewSubject) previewSubject.textContent = subject;
      if (previewBody) previewBody.textContent = body;
      if (mailtoLink) {
        mailtoLink.href =
          "mailto:brandon@gil.marketing?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(body);
      }
      return { subject, body };
    };

    [nameEl, companyEl, urlEl, practiceEl, spendEl, goalEl].forEach((el) => {
      if (el) {
        el.addEventListener("input", buildBrief);
        el.addEventListener("change", buildBrief);
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const { subject, body } = buildBrief();
        const fullText = "To: brandon@gil.marketing\nSubject: " + subject + "\n\n" + body;
        try {
          await navigator.clipboard.writeText(fullText);
          if (copyStatus) copyStatus.textContent = "Brief copied to clipboard.";
        } catch {
          if (copyStatus) copyStatus.textContent = "Use the email button to open in your mail client.";
        }
      });
    }

    buildBrief();
  }
})();
