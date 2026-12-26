/* Evolve Longevity — Photoreal 3D Clinic World Engine */
(() => {
  const ROOMS = {
    arrival: {
      id: "arrival",
      num: "01",
      name: "Coastal Sanctuary Arrival",
      eyebrow: "SOFI DISTRICT · MIAMI BEACH",
      title: "Evolve Longevity",
      body: "555 Washington Avenue, Suite 260. A physician-led longevity and biohacking clinic built for cellular repair, precision diagnostics, and peak athletic recovery.",
      meta: "Mon–Sat 9AM–7PM · Sun by Appointment · (645) 220-0575",
      video: "assets/video/arrival.mp4",
      poster: "assets/plates/arrival.jpg",
      defaultPanX: 0,
      actions: [
        { label: "Diagnostics Wing", room: "diagnostics" },
        { label: "Recovery Sanctuary", room: "lounge" },
        { label: "Concierge Atelier", room: "atelier" }
      ],
      hotspots: [
        {
          id: "door-diagnostics",
          label: "Diagnostics Wing",
          x: 23, y: 36, w: 17, h: 32,
          focusX: 31.5,
          enterRoom: "diagnostics"
        },
        {
          id: "door-lounge",
          label: "Recovery Sanctuary",
          x: 46, y: 36, w: 14.5, h: 32,
          focusX: 53.2,
          enterRoom: "lounge"
        },
        {
          id: "door-atelier",
          label: "Concierge Atelier",
          x: 66, y: 38, w: 11.5, h: 30,
          focusX: 71.8,
          enterRoom: "atelier"
        }
      ]
    },

    diagnostics: {
      id: "diagnostics",
      num: "02",
      name: "Biomarker & Diagnostics Suite",
      eyebrow: "DIAGNOSTICS WING · SUITE 260",
      title: "Finding Your Story",
      body: "Physician-led root-cause diagnostics uncover hormonal, metabolic, inflammatory, and toxic stressors before a single protocol is prescribed.",
      meta: "Dr. Sam Zand, M.D. · Dr. Gavin Ajami, M.D., MPH",
      video: "assets/video/diagnostics.mp4",
      poster: "assets/plates/diagnostics.jpg",
      defaultPanX: -0.44,
      actions: [
        { label: "Explore Protocols", openDrawer: "Diagnostics" },
        { label: "Book Complimentary Consult", openModal: "Advanced Longevity Testing" }
      ],
      hotspots: [
        {
          id: "station-physician",
          label: "Physician Consult",
          x: 11, y: 30, w: 38, h: 42,
          focusX: 30,
          caption: {
            eyebrow: "PHYSICIAN-LED LONGEVITY MEDICINE",
            title: "Complimentary Physician Consultation",
            body: "Led by Dr. Sam Zand, M.D. (Double Board-Certified in Family & Obesity Medicine, Columbia Cornell) and Dr. Gavin Ajami, M.D., MPH (Director of Regenerative Medicine). Every member begins with a personalized clinical roadmap.",
            meta: "1,000+ Athletes & High Performers Served",
            actions: [
              { label: "Book Physician Consult", openModal: "Complimentary Physician Consultation" },
              { label: "Enter Recovery Sanctuary", room: "lounge" }
            ]
          }
        },
        {
          id: "station-neuroscan",
          label: "NeuroScan",
          x: 62, y: 18, w: 18, h: 60,
          focusX: 71,
          caption: {
            eyebrow: "NON-INVASIVE BIOMETRIC ASSESSMENT",
            title: "Bio Resonant NeuroScan",
            body: "German-precision full-body biometric scan with 97% accuracy revealing hidden stressors across cardiovascular, nervous, immune, lymphatic, GI, endocrine, and toxin-burden systems.",
            meta: "From $300 · Non-Invasive Full-Body Scan",
            actions: [
              { label: "Reserve NeuroScan", openModal: "Bio Resonant NeuroScan (From $300)" },
              { label: "View All Diagnostics", openDrawer: "Diagnostics" }
            ]
          }
        },
        {
          id: "station-bloodpanel",
          label: "100+ Biomarkers",
          x: 82, y: 14, w: 16, h: 55,
          focusX: 90,
          caption: {
            eyebrow: "COMPREHENSIVE LAB & PERFORMANCE TESTING",
            title: "Full Blood Panel, DEXA & VO2 Max",
            body: "A 15-page lab analysis spanning 100+ biomarkers—hematology, vital organ function, 3-page comprehensive hormone panel, heavy metals, molds, allergies, and inflammatory markers—paired with DEXA and VO2 Max testing.",
            meta: "Full & Targeted Partial Panels Available",
            actions: [
              { label: "Schedule Lab Panel", openModal: "Full Blood Panel (100+ Biomarkers)" },
              { label: "View VIP Memberships", openDrawer: "Memberships" }
            ]
          }
        }
      ]
    },

    lounge: {
      id: "lounge",
      num: "03",
      name: "IV Therapy & Cellular Recovery Lounge",
      eyebrow: "RECOVERY SANCTUARY · MIAMI BEACH",
      title: "The Advanced Recovery Suite",
      body: "Hospital-grade cellular repair in a calm coastal sanctuary—combining customized IV infusions, pressurized OXYPRO ULTRA 6500 oxygen therapy, EBOO blood purification, and acoustic regeneration.",
      meta: "Physician-Supervised Protocols · SoFi District",
      video: "assets/video/lounge.mp4",
      poster: "assets/plates/lounge.jpg",
      defaultPanX: 0,
      actions: [
        { label: "Explore Recovery Menu", openDrawer: "Recovery" },
        { label: "Book Session", openModal: "Advanced Recovery Session" }
      ],
      hotspots: [
        {
          id: "station-iv",
          label: "Custom IV Therapy",
          x: 10, y: 24, w: 30, h: 58,
          focusX: 25,
          caption: {
            eyebrow: "CORE MODALITY · DIRECT ABSORPTION",
            title: "Custom IV Vitamin Infusions",
            body: "Physician-supervised nutrient infusions tailored to your unique biochemistry, bypassing digestion for maximum cellular absorption, immune resilience, and rapid athletic recovery.",
            meta: "Included Monthly in All VIP Memberships",
            actions: [
              { label: "Book IV Consultation", openModal: "Custom IV Vitamin Therapy" },
              { label: "Compare Memberships", openDrawer: "Memberships" }
            ]
          }
        },
        {
          id: "station-hbot",
          label: "OXYPRO ULTRA 6500",
          x: 57, y: 23, w: 25, h: 42,
          focusX: 69.5,
          caption: {
            eyebrow: "HYPERBARIC OXYGEN THERAPY",
            title: "OXYPRO ULTRA 6500 Chamber",
            body: "Breathe pure oxygen inside our pressurized starlight-ceiling chamber, dissolving oxygen directly into blood plasma to accelerate tissue repair, reduce systemic inflammation, and stimulate stem-cell release.",
            meta: "$200 / Session · 3–10 Sessions/Mo in VIP Plans",
            actions: [
              { label: "Reserve HBOT Session", openModal: "OXYPRO ULTRA 6500 Hyperbaric Chamber ($200)" },
              { label: "Explore All Recovery", openDrawer: "Recovery" }
            ]
          }
        },
        {
          id: "station-alcove",
          label: "EBOO & Red Light",
          x: 83, y: 18, w: 14, h: 48,
          focusX: 93,
          caption: {
            eyebrow: "CELLULAR PURIFICATION & REGENERATION",
            title: "EBOO, Shockwave & Red Light",
            body: "Extracorporeal Blood Oxygenation & Ozonation ($1,600/session) processes your entire blood volume for deep detoxification, paired with Acoustic Shockwave ($300), BallancerPro Lymphatic Drainage, PEMF, Shiftwave, and Red Light Therapy.",
            meta: "EBOO $1,600 · Shockwave $300",
            actions: [
              { label: "Inquire About EBOO", openModal: "EBOO Therapy ($1,600/session)" },
              { label: "Enter Concierge Atelier", room: "atelier" }
            ]
          }
        }
      ]
    },

    atelier: {
      id: "atelier",
      num: "04",
      name: "Protocol & Private Concierge Atelier",
      eyebrow: "CONCIERGE ATELIER · PRIVATE ACCESS",
      title: "Regenerative Protocols & VIP Care",
      body: "From targeted peptides, stem cells, and exosomes to annual VIP longevity memberships with monthly physician access and exclusive Miami Beach wellness showcases.",
      meta: "Essential $6,000/yr · Premium $10,000/yr · Elite $25,000/yr",
      video: "assets/video/atelier.mp4",
      poster: "assets/plates/atelier.jpg",
      defaultPanX: 0.14,
      actions: [
        { label: "Open Protocol Explorer", openDrawer: "All" },
        { label: "Book Private Consultation", openModal: "VIP Longevity Membership" }
      ],
      hotspots: [
        {
          id: "station-peptides",
          label: "Regenerative Toolkit",
          x: 39, y: 48, w: 14, h: 22,
          focusX: 46,
          caption: {
            eyebrow: "CELLULAR COMMUNICATION",
            title: "Peptides, Stem Cells & Exosomes",
            body: "Targeted amino acid chains, undifferentiated stem cells, and cell-derived exosomes deliver precise biological instructions to rebuild tissue and restore internal harmony, paired with clinical detoxes and vitamin protocols.",
            meta: "Physician-Prescribed Regenerative Medicine",
            actions: [
              { label: "Explore Regenerative Toolkit", openDrawer: "Regenerative" },
              { label: "Request Physician Review", openModal: "Regenerative Medicine & Peptides" }
            ]
          }
        },
        {
          id: "station-memberships",
          label: "VIP Memberships",
          x: 53, y: 53, w: 10, h: 14,
          focusX: 58,
          caption: {
            eyebrow: "LONG-TERM LONGEVITY PARTNERSHIP",
            title: "Essential, Premium & Evolve Elite",
            body: "Annual memberships built around your baseline: Essential ($6,000/yr, $20K value), Premium ($10,000/yr, $50K value), and Evolve Elite ($25,000/yr, $100K value). Freeze anytime, with unused sessions rolling over up to 3 months.",
            meta: "10%–20% Off Services · Monthly Member Events",
            actions: [
              { label: "Compare All 3 Tiers", openDrawer: "Memberships" },
              { label: "Apply for VIP Access", openModal: "VIP Longevity Membership" }
            ]
          }
        },
        {
          id: "station-concierge",
          label: "Private Concierge",
          x: 63, y: 31, w: 18, h: 38,
          focusX: 72,
          caption: {
            eyebrow: "MIAMI BEACH SOFI CONCIERGE",
            title: "Complimentary Physician Consultation",
            body: "Meet our clinical team at 555 Washington Avenue, Suite 260, Miami Beach. Receive a personalized longevity roadmap tailored to your athletic performance, recovery, or executive healthspan goals.",
            meta: "(645) 220-0575 · support@evolvelongevity.co",
            actions: [
              { label: "Book Private Consultation", openModal: "Complimentary Physician Consultation" },
              { label: "Open Protocol Explorer", openDrawer: "All" }
            ]
          }
        }
      ]
    }
  };

  /* 100% Verified Public Services & VIP Tiers from evolvelongevity.co */
  const PROTOCOLS = [
    {
      category: "Diagnostics",
      name: "Full Blood Panel (100+ Biomarkers)",
      price: "Lab Analysis",
      desc: "15-page comprehensive analysis covering hematology, vital organ function, 3-page comprehensive hormone panel, internal allergies, heavy metals, molds, fungus, and GI/inflammatory markers."
    },
    {
      category: "Diagnostics",
      name: "Bio Resonant NeuroScan",
      price: "From $300",
      desc: "German-precision non-invasive full-body biometric scan with 97% accuracy evaluating cardiovascular, nervous, immune/lymphatic, GI, hormonal/endocrine, and heavy-metal burden."
    },
    {
      category: "Diagnostics",
      name: "DEXA Scan & VO2 Max Testing",
      price: "Performance Metrics",
      desc: "Precision body-composition imaging and cardiopulmonary oxygen-utilization testing—included semi-annually, quarterly, or monthly across VIP Membership tiers."
    },
    {
      category: "Recovery",
      name: "OXYPRO ULTRA 6500 Hyperbaric Chamber",
      price: "$200 / session",
      desc: "Pressurized pure-oxygen chamber featuring a starlight ceiling interior to saturate blood plasma with oxygen, accelerate wound & tissue repair, reduce inflammation, and mobilize stem cells."
    },
    {
      category: "Recovery",
      name: "EBOO Therapy",
      price: "$1,600 / session",
      desc: "Extracorporeal Blood Oxygenation and Ozonation—filters and oxygenates your entire blood volume with medical-grade ozone to clear toxins, heavy metals, and metabolic waste."
    },
    {
      category: "Recovery",
      name: "Shockwave Therapy",
      price: "$300 / session",
      desc: "Non-invasive acoustic wave therapy that breaks down scar tissue, relieves chronic pain without medication, and stimulates natural cellular regeneration."
    },
    {
      category: "Recovery",
      name: "Custom IV Therapy & Recovery Suite",
      price: "Custom Protocol",
      desc: "Biochemistry-tailored IV vitamin infusions paired with BallancerPro Lymphatic Drainage, PEMF, Shiftwave, Red Light Therapy, and Targeted Ultrasound."
    },
    {
      category: "Regenerative",
      name: "Peptides, Stem Cells & Exosomes",
      price: "Physician-Led",
      desc: "Targeted amino acid chains, undifferentiated stem cells, and cell-derived biological messengers engineered to restore intercellular signaling, paired with clinical detoxes and vitamin protocols."
    },
    {
      category: "Memberships",
      name: "Essential VIP Membership",
      price: "$6,000 / year",
      desc: "$20,000 value · 10% off services · Freeze anytime. Includes monthly HBOT (3), PEMF (3), Shockwave (3), Shiftwave (4), IV Therapy (1), Lymphatic (3), Red Light (3), VO2 Max (1), 1 EBOO/yr, semi-annual DEXA, and quarterly physician consult."
    },
    {
      category: "Memberships",
      name: "Premium VIP Membership",
      price: "$10,000 / year",
      desc: "$50,000 value · 15% off services · Freeze anytime. Includes monthly HBOT (6), PEMF (6), Shockwave (6), Shiftwave (8), IV Therapy (2), Lymphatic (6), Red Light (6), VO2 Max (1), 2 EBOO/yr, 2 health scans/yr, quarterly DEXA, and quarterly physician consult."
    },
    {
      category: "Memberships",
      name: "Evolve Elite Membership",
      price: "$25,000 / year",
      desc: "$100,000 value · 20% off services · Founding Member Perks. Includes 10 HBOT/mo, 10 Shockwave/mo, 4 IV/mo, unlimited PEMF/Shiftwave/Lymphatic/Red Light, 3 EBOO/yr, 4 health scans/yr, monthly DEXA & VO2 Max, and monthly physician consultation."
    }
  ];

  // DOM References
  const cameraEl = document.getElementById("camera");
  const frameEl = document.getElementById("frame");
  const videoStage = document.getElementById("video-stage");
  const hotspotsEl = document.getElementById("hotspots");
  const backBtn = document.getElementById("back-btn");
  const captionEl = document.getElementById("caption");
  const hintEl = document.getElementById("gesture-hint");
  const monogramBtn = document.getElementById("monogram-btn");
  const backdropEl = document.getElementById("overlay-backdrop");
  const dirDialog = document.getElementById("directory-dialog");
  const dirList = document.getElementById("directory-list");
  const protocolDrawer = document.getElementById("protocol-drawer");
  const drawerTabsEl = document.getElementById("drawer-tabs");
  const drawerBodyEl = document.getElementById("drawer-body");
  const consultModal = document.getElementById("consult-modal");
  const consultForm = document.getElementById("consult-form");
  const consultInterest = document.getElementById("consult-interest");
  const consultConfirm = document.getElementById("consult-confirm");

  let currentRoomId = "arrival";
  let activeVideoEl = null;
  let panX = 0; // pixels
  let isDragging = false;
  let dragStartX = 0;
  let dragStartPan = 0;
  let dragMoved = 0;
  let hintDismissed = false;
  let currentFilter = "All";

  function maxPanPx() {
    const frameW = frameEl.getBoundingClientRect().width;
    const vw = window.innerWidth;
    return Math.max(0, (frameW - vw) / 2);
  }

  function clampPan(px) {
    const limit = maxPanPx();
    return Math.max(-limit, Math.min(limit, px));
  }

  function applyPan(px, instant = false) {
    panX = clampPan(px);
    if (instant) cameraEl.classList.add("dragging");
    cameraEl.style.transform = `translate3d(${panX.toFixed(1)}px, 0, 0)`;
    if (instant) {
      void cameraEl.offsetWidth;
      cameraEl.classList.remove("dragging");
    }
  }

  function centerOnPercentX(percentX) {
    const limit = maxPanPx();
    if (limit <= 2) {
      applyPan(0);
      return;
    }
    const frameW = frameEl.getBoundingClientRect().width;
    const targetOffsetFromCenter = (0.5 - percentX / 100) * frameW;
    applyPan(targetOffsetFromCenter);
  }

  function dismissHint() {
    if (!hintDismissed) {
      hintDismissed = true;
      hintEl.classList.add("is-gone");
    }
  }

  function renderCaption(data) {
    captionEl.classList.add("is-fading");
    window.setTimeout(() => {
      const actionsHtml = (data.actions || []).map((a, idx) => {
        if (a.room) {
          return `<button type="button" class="editorial-link" data-nav-room="${a.room}">${a.label}</button>`;
        }
        if (a.openDrawer) {
          return `<button type="button" class="editorial-link" data-open-drawer="${a.openDrawer}">${a.label}</button>`;
        }
        if (a.openModal) {
          return `<button type="button" class="editorial-link" data-open-modal="${a.openModal}">${a.label}</button>`;
        }
        return "";
      }).join("");

      captionEl.innerHTML = `
        <div class="caption-eyebrow">${data.eyebrow}</div>
        <h1 class="caption-title">${data.title}</h1>
        <p class="caption-body">${data.body}</p>
        ${data.meta ? `<div class="caption-meta">${data.meta}</div>` : ""}
        ${actionsHtml ? `<div class="caption-actions">${actionsHtml}</div>` : ""}
      `;
      captionEl.classList.remove("is-fading");
    }, 150);
  }

  /* Zero Black-Frame Video Swap via requestVideoFrameCallback */
  function mountRoomVideo(room) {
    const incoming = document.createElement("video");
    incoming.className = "room-video";
    incoming.src = room.video;
    incoming.poster = room.poster;
    incoming.autoplay = true;
    incoming.muted = true;
    incoming.loop = true;
    incoming.playsInline = true;
    incoming.setAttribute("muted", "");
    incoming.setAttribute("playsinline", "");
    incoming.setAttribute("autoplay", "");
    incoming.setAttribute("loop", "");
    incoming.preload = "auto";
    videoStage.appendChild(incoming);

    const outgoing = activeVideoEl;
    let revealed = false;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      incoming.classList.add("is-visible");
      activeVideoEl = incoming;
      if (outgoing && outgoing !== incoming) {
        window.setTimeout(() => {
          if (outgoing.parentNode) outgoing.parentNode.removeChild(outgoing);
        }, 520);
      }
    };

    if (typeof incoming.requestVideoFrameCallback === "function") {
      incoming.requestVideoFrameCallback(() => reveal());
    }
    incoming.addEventListener("loadeddata", () => {
      requestAnimationFrame(() => reveal());
    }, { once: true });
    // Safety net if already cached
    window.setTimeout(() => reveal(), 450);

    const playPromise = incoming.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Retry on first pointer gesture
      });
    }
  }

  function renderHotspots(room) {
    hotspotsEl.innerHTML = "";
    room.hotspots.forEach((h) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hotspot";
      btn.style.left = `${h.x}%`;
      btn.style.top = `${h.y}%`;
      btn.style.width = `${h.w}%`;
      btn.style.height = `${h.h}%`;
      btn.setAttribute("aria-label", h.label);
      btn.innerHTML = `<span class="hotspot-dot"></span><span class="hotspot-label">${h.label}</span>`;

      btn.addEventListener("click", (e) => {
        if (dragMoved > 8) return;
        e.stopPropagation();
        dismissHint();
        if (h.enterRoom) {
          goToRoom(h.enterRoom);
        } else if (h.caption) {
          hotspotsEl.querySelectorAll(".hotspot").forEach(el => el.classList.remove("is-active"));
          btn.classList.add("is-active");
          if (typeof h.focusX === "number") centerOnPercentX(h.focusX);
          renderCaption(h.caption);
        }
      });

      hotspotsEl.appendChild(btn);
    });
  }

  function updateDirectoryActive() {
    dirList.querySelectorAll(".directory-link[data-room]").forEach(btn => {
      btn.classList.toggle("is-current", btn.dataset.room === currentRoomId);
    });
  }

  function goToRoom(roomId, pushHash = true) {
    const room = ROOMS[roomId] || ROOMS.arrival;
    currentRoomId = room.id;
    closeOverlays();

    backBtn.classList.toggle("is-hidden", room.id === "arrival");
    mountRoomVideo(room);
    renderHotspots(room);
    renderCaption(room);
    updateDirectoryActive();

    const limit = maxPanPx();
    applyPan((room.defaultPanX || 0) * limit * -1);

    if (pushHash) {
      try {
        history.replaceState(null, "", `#${room.id}`);
      } catch (_) {}
    }

    if (!hintDismissed) {
      const isMobile = window.innerWidth <= 768;
      hintEl.textContent = room.id === "arrival"
        ? (isMobile ? "Drag to pan · Tap a doorway" : "Select a doorway to enter")
        : (isMobile ? "Drag to pan · Tap a station" : "Select any station to inspect");
    }
  }

  /* Overlays */
  function closeOverlays() {
    backdropEl.classList.remove("is-open");
    dirDialog.classList.remove("is-open");
    protocolDrawer.classList.remove("is-open");
    consultModal.classList.remove("is-open");
  }

  function openDirectory() {
    closeOverlays();
    backdropEl.classList.add("is-open");
    dirDialog.classList.add("is-open");
  }

  function openProtocolDrawer(filter = "All") {
    closeOverlays();
    currentFilter = filter;
    renderProtocolTabs();
    renderProtocolList();
    backdropEl.classList.add("is-open");
    protocolDrawer.classList.add("is-open");
  }

  function openConsultModal(interest = "Complimentary Physician Consultation") {
    closeOverlays();
    consultConfirm.classList.remove("is-shown");
    if (interest) {
      let matched = false;
      Array.from(consultInterest.options).forEach(opt => {
        if (opt.value === interest) {
          consultInterest.value = interest;
          matched = true;
        }
      });
      if (!matched) {
        const opt = document.createElement("option");
        opt.value = interest;
        opt.textContent = interest;
        consultInterest.appendChild(opt);
        consultInterest.value = interest;
      }
    }
    backdropEl.classList.add("is-open");
    consultModal.classList.add("is-open");
  }

  function renderProtocolTabs() {
    const cats = ["All", "Diagnostics", "Recovery", "Regenerative", "Memberships"];
    drawerTabsEl.innerHTML = cats.map(c => `
      <button type="button" class="drawer-tab ${c === currentFilter ? "is-active" : ""}" data-cat="${c}">${c}</button>
    `).join("");
  }

  function renderProtocolList() {
    const items = currentFilter === "All"
      ? PROTOCOLS
      : PROTOCOLS.filter(p => p.category === currentFilter);

    drawerBodyEl.innerHTML = items.map(p => `
      <article class="protocol-row">
        <div class="protocol-cat">${p.category}</div>
        <div class="protocol-top">
          <h3 class="protocol-name">${p.name}</h3>
          <span class="protocol-price">${p.price}</span>
        </div>
        <p class="protocol-desc">${p.desc}</p>
        <div class="protocol-cta">
          <button type="button" class="editorial-link" data-open-modal="${p.name}">Inquire with Physician →</button>
        </div>
      </article>
    `).join("");
  }

  /* Event Delegation */
  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-nav-room]");
    if (navBtn) {
      dismissHint();
      goToRoom(navBtn.dataset.navRoom);
      return;
    }
    const drawerBtn = e.target.closest("[data-open-drawer]");
    if (drawerBtn) {
      dismissHint();
      openProtocolDrawer(drawerBtn.dataset.openDrawer);
      return;
    }
    const modalBtn = e.target.closest("[data-open-modal]");
    if (modalBtn) {
      dismissHint();
      openConsultModal(modalBtn.dataset.openModal);
      return;
    }
    const tabBtn = e.target.closest(".drawer-tab[data-cat]");
    if (tabBtn) {
      currentFilter = tabBtn.dataset.cat;
      renderProtocolTabs();
      renderProtocolList();
      return;
    }
    const dirBtn = e.target.closest(".directory-link[data-room]");
    if (dirBtn) {
      dismissHint();
      goToRoom(dirBtn.dataset.room);
      return;
    }
  });

  backBtn.addEventListener("click", () => {
    dismissHint();
    goToRoom("arrival");
  });

  monogramBtn.addEventListener("click", () => {
    dismissHint();
    if (dirDialog.classList.contains("is-open")) {
      closeOverlays();
    } else {
      openDirectory();
    }
  });

  backdropEl.addEventListener("click", closeOverlays);
  document.querySelectorAll("[data-close-overlay]").forEach(btn => {
    btn.addEventListener("click", closeOverlays);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeOverlays();
  });

  /* Horizontal Drag-to-Pan for wideOnMobile & Ultrawide Pan */
  const viewportEl = document.getElementById("viewport");
  viewportEl.addEventListener("pointerdown", (e) => {
    if (e.target.closest("#caption, #back-btn, #monogram-btn, #directory-dialog, #protocol-drawer, #consult-modal")) return;
    // Ensure living video plays if browser waited for gesture
    if (activeVideoEl && activeVideoEl.paused) {
      activeVideoEl.play().catch(() => {});
    }
    isDragging = true;
    dragMoved = 0;
    dragStartX = e.clientX;
    dragStartPan = panX;
    cameraEl.classList.add("dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    dragMoved = Math.max(dragMoved, Math.abs(dx));
    if (dragMoved > 12) dismissHint();
    applyPan(dragStartPan + dx);
  });

  window.addEventListener("pointerup", () => {
    if (!isDragging) return;
    isDragging = false;
    cameraEl.classList.remove("dragging");
  });

  window.addEventListener("resize", () => {
    applyPan(panX, true);
  });

  /* Consultation Form Handler (Pure Consumer Confirmation — Zero External Send) */
  consultForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("consult-name").value.trim() || "Guest";
    const interest = consultInterest.value;
    consultConfirm.textContent = `Thank you, ${name}. Your private inquiry for ${interest} is ready—continue directly to Evolve Longevity's clinical booking desk or call (645) 220-0575 to confirm your Miami Beach appointment.`;
    consultConfirm.classList.add("is-shown");
  });

  /* Populate Room Directory */
  dirList.innerHTML = Object.values(ROOMS).map(r => `
    <li class="directory-item">
      <button type="button" class="directory-link" data-room="${r.id}">
        <span class="dir-name">${r.name}</span>
        <span class="dir-num">${r.num}</span>
      </button>
    </li>
  `).join("");

  /* Boot from URL hash if provided */
  const initialHash = (window.location.hash || "").replace("#", "");
  goToRoom(ROOMS[initialHash] ? initialHash : "arrival", false);
})();
