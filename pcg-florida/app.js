(() => {
  const KEYS = ["setting", "pharmacist", "room", "controls", "survey"];

  const SETTING = {
    mh: "Mental health or behavioral health facility",
    detox: "Detox or substance use facility",
    asc: "Ambulatory surgery center",
  };

  const LABELS = {
    pharmacist: {
      yes: "Consultant pharmacist on file, reviewing regularly",
      informal: "Coverage informal, shared, or occasional",
      no: "No designated consultant pharmacist",
    },
    room: {
      current: "Medication room reviewed within the last quarter, findings documented",
      occasional: "Medication room reviewed occasionally, without a consistent record",
      stale: "Medication room not reviewed recently, or unsure",
    },
    controls: {
      scheduled: "Controlled substances counted and reconciled on a set schedule",
      partial: "Counts happen, but reconciliation or records are incomplete",
      unsure: "Unsure controlled-substance process would hold up under review",
    },
    survey: {
      ready: "Policies current and staff trained",
      uneven: "Policies exist, training or updates uneven",
      reactive: "Preparation begins when a review is announced",
    },
  };

  const RISK = {
    pharmacist: { yes: 0, informal: 2, no: 3 },
    room: { current: 0, occasional: 2, stale: 3 },
    controls: { scheduled: 0, partial: 2, unsure: 3 },
    survey: { ready: 0, uneven: 2, reactive: 3 },
  };

  const SETTING_FOCUS = {
    mh: "For a mental health facility, regimen review and documentation of psychiatric medications deserve the same attention as the medication room itself.",
    detox: "For a detox or substance use facility, controlled-substance storage, counts, and records are usually the first place a reviewer looks.",
    asc: "For an ambulatory surgery center, perioperative storage, labeling, and the administration record should be traceable across the patient care journey.",
  };

  const form = document.getElementById("assess-form");
  const empty = document.getElementById("result-empty");
  const body = document.getElementById("result-body");
  const progress = document.getElementById("result-progress");
  const tierEl = document.getElementById("result-tier");
  const settingEl = document.getElementById("result-setting");
  const summaryEl = document.getElementById("result-summary");
  const checkEl = document.getElementById("result-check");
  const mailto = document.getElementById("result-mailto");
  const copyBtn = document.getElementById("copy-profile");
  const copyStatus = document.getElementById("copy-status");

  let latestText = "";

  function answers() {
    const data = {};
    for (const key of KEYS) {
      const picked = form.querySelector('input[name="' + key + '"]:checked');
      data[key] = picked ? picked.value : null;
    }
    return data;
  }

  function checklist(a) {
    const items = [];
    if (a.pharmacist === "no") {
      items.push({ w: 3, t: "Designate a consultant pharmacist of record and confirm the engagement in writing." });
    } else if (a.pharmacist === "informal") {
      items.push({ w: 2, t: "Clarify who serves as consultant pharmacist, and set a regular review cadence." });
    } else {
      items.push({ w: 0, t: "Confirm the consultant pharmacist’s most recent review is on file and that recommendations were closed." });
    }

    if (a.room === "stale") {
      items.push({ w: 3, t: "Schedule a medication room audit covering storage, labeling, expiration, and segregation of expired or discontinued medications." });
    } else if (a.room === "occasional") {
      items.push({ w: 2, t: "Put medication room reviews on a set schedule and keep a written record of findings and corrections." });
    } else {
      items.push({ w: 0, t: "Keep the quarterly medication room record current, including temperature logs and expiration checks." });
    }

    if (a.controls === "unsure") {
      items.push({ w: 3, t: "Reconcile controlled-substance counts against records, and confirm storage and access match facility policy." });
    } else if (a.controls === "partial") {
      items.push({ w: 2, t: "Close gaps between controlled-substance counts and the accountability record." });
    } else {
      items.push({ w: 0, t: "Retain controlled-substance reconciliation records so they can be produced promptly in a review." });
    }

    if (a.survey === "reactive") {
      items.push({ w: 3, t: "Review medication policies against current expectations before the next survey, and train staff on the current versions." });
    } else if (a.survey === "uneven") {
      items.push({ w: 2, t: "Update uneven policies and document staff education so practice matches what is written." });
    } else {
      items.push({ w: 0, t: "Keep policy review dates and staff training records together for survey readiness." });
    }

    if (a.setting === "mh") {
      items.push({ w: 1, t: "Include medication regimen review for duplication, interactions, and deprescribing opportunities in the clinical record." });
    } else if (a.setting === "detox") {
      items.push({ w: 1, t: "Trace controlled medications used in detox from receipt through administration and wastage." });
    } else {
      items.push({ w: 1, t: "Review perioperative medication storage and administration documentation across the ASC care journey." });
    }

    items.sort((x, y) => y.w - x.w);
    return items.slice(0, 5).map((i) => i.t);
  }

  function profile(a) {
    const score = RISK.pharmacist[a.pharmacist] + RISK.room[a.room] + RISK.controls[a.controls] + RISK.survey[a.survey];
    let tier = "Foundational attention";
    let summary = "Several medication practices are informal, undocumented, or not recently reviewed. A structured consultant pharmacist review would establish what is current, what is missing, and what leadership should address first.";
    if (score <= 2) {
      tier = "Well maintained";
      summary = "Core oversight appears to be in place. The useful next step is to confirm that records, training, and follow-through would be easy to produce if a reviewer asked for them.";
    } else if (score <= 6) {
      tier = "Moderate exposure";
      summary = "Parts of the medication system are sound, but gaps in documentation, cadence, or staff readiness could become findings. A prioritized audit would separate routine upkeep from items that need attention.";
    }
    summary += " " + SETTING_FOCUS[a.setting];
    return { tier, summary, score };
  }

  function render() {
    const a = answers();
    const done = KEYS.filter((k) => a[k]).length;
    progress.textContent = done + " of 5 answered";
    if (done < 5) {
      empty.hidden = false;
      body.hidden = true;
      latestText = "";
      return;
    }
    const p = profile(a);
    const list = checklist(a);
    empty.hidden = true;
    body.hidden = false;
    tierEl.textContent = p.tier;
    settingEl.textContent = SETTING[a.setting];
    summaryEl.textContent = p.summary;
    checkEl.innerHTML = "";
    list.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      checkEl.appendChild(li);
    });

    const lines = [
      "Facility Compliance Readiness Check",
      "Pharmacy Consulting Group of Florida",
      "",
      "Setting: " + SETTING[a.setting],
      "Consultant pharmacist: " + LABELS.pharmacist[a.pharmacist],
      "Medication room: " + LABELS.room[a.room],
      "Controlled substances: " + LABELS.controls[a.controls],
      "Survey readiness: " + LABELS.survey[a.survey],
      "",
      "Compliance risk profile: " + p.tier,
      p.summary,
      "",
      "Priority audit checklist:",
      ...list.map((item, i) => (i + 1) + ". " + item),
      "",
      "We would like to discuss a consultation for our facility.",
    ];
    latestText = lines.join("\n");
    const subject = "Facility readiness check — " + SETTING[a.setting];
    mailto.href = "mailto:info@pcgflorida.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(latestText);
    copyStatus.textContent = "";
  }

  form.addEventListener("change", render);

  copyBtn.addEventListener("click", async () => {
    if (!latestText) return;
    try {
      await navigator.clipboard.writeText(latestText);
      copyStatus.textContent = "Profile copied.";
    } catch (err) {
      copyStatus.textContent = "Copy is unavailable in this browser. Use the email link instead.";
    }
  });

  render();
})();
