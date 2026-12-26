(() => {
  const MANGOMINT_URL = "https://booking.mangomint.com/222913";

  const ROOMS = {
    arrival: {
      id: "arrival",
      eyebrow: "SLS LUX HOTEL · 9TH FLOOR · BRICKELL",
      title: "The Experience Before the Experience",
      body: "Step off South Miami Avenue into a sunlit travertine sanctuary. Voted 2026 Best Day Spa in Florida and backed by over 2,200 five-star Google reviews—open to Miami residents, visitors, and hotel guests.",
      video: "./assets/room-01-arrival.mp4",
      poster: "./assets/room-01-arrival.jpg",
      focusX: 0.30,
      drawerLabel: null,
      actions: [
        { label: "Enter Aesthetic Suite", room: "suite" },
        { label: "Visit Glow Lounge", room: "glow" },
        { label: "VIP Skyline Bar", room: "vip" },
      ],
      hotspots: [
        { id: "door-suite", x: 8.8, y: 44, label: "Aesthetic Suite", sub: "01 · Clinical Care", isDoor: true, room: "suite" },
        { id: "door-glow", x: 16.6, y: 46, label: "Glow Lounge", sub: "02 · Facial & LED", isDoor: true, room: "glow" },
        { id: "door-vip", x: 22.8, y: 48, label: "VIP Bar", sub: "03 · Memberships", isDoor: true, room: "vip" },
        {
          id: "welcome-bar", x: 80.5, y: 62, label: "Welcome Hospitality",
          caption: {
            eyebrow: "ARRIVAL HOSPITALITY · 805 S MIAMI AVE",
            title: "Espresso, Champagne & Unhurried Arrival",
            body: "Every appointment begins before the treatment room—with chilled sparkling water, espresso, and a personal conversation about how your skin and body feel today. Open Mon–Fri 11–7, Sat 9–8, Sun 11–7.",
            actions: [{ label: "Reserve on Mangomint", href: MANGOMINT_URL }, { label: "Explore VIP Bar", room: "vip" }],
          },
        },
      ],
    },
    suite: {
      id: "suite",
      eyebrow: "ROOM 02 · AESTHETIC TREATMENT & INJECTABLE SUITE",
      title: "Barrier-First Clinical Precision",
      body: "Developed by founder and Florida facial specialist Alan Araujo, every clinical session begins with AI-assisted skin analysis and barrier-conscious protocols calibrated to how your skin responds that day.",
      video: "./assets/room-02-suite.mp4",
      poster: "./assets/room-02-suite.jpg",
      focusX: 0.42,
      drawerLabel: "Treatment Menu",
      drawerMode: "suite",
      actions: [{ label: "Open Treatment Menu", drawer: "suite" }, { label: "Book Consultation", href: MANGOMINT_URL }],
      hotspots: [
        {
          id: "specialist", x: 45.5, y: 49, label: "Lead Specialist",
          caption: {
            eyebrow: "INDIVIDUALIZED ASSESSMENT",
            title: "Tailored Around Your Skin Barrier",
            body: "You can book the same treatment twice and need different care each time. Our aesthetic specialists adapt exfoliation depth, serum ampoules, and clinical modalities in real time.",
            actions: [{ label: "View Clinical Menu", drawer: "suite" }, { label: "Book on Mangomint", href: MANGOMINT_URL }],
          },
        },
        {
          id: "ampoules", x: 31.5, y: 58, label: "Clinical Serums",
          caption: {
            eyebrow: "ACTIVE FORMULATIONS",
            title: "Bespoke Barrier & Corrective Ampoules",
            body: "Medical-grade hydrating peptides, calming botanicals, and targeted acne-corrective actives compounded per visit for luminous, calm post-treatment recovery.",
            actions: [{ label: "Explore Facials & Peels", drawer: "suite" }],
          },
        },
        {
          id: "tablet", x: 55, y: 69, label: "AI Skin Analysis",
          caption: {
            eyebrow: "DIAGNOSTIC MAPPING",
            title: "AI-Assisted Skin Consultation",
            body: "High-resolution diagnostic imaging maps hydration, congestion, and sensitivity beneath the surface—guiding both your in-suite protocol and practical home-care guidance.",
            actions: [{ label: "Open Treatment Menu", drawer: "suite" }, { label: "Reserve Skin Assessment", href: MANGOMINT_URL }],
          },
        },
        {
          id: "chair", x: 84.5, y: 67, label: "HydraFacial & Aesthetics",
          caption: {
            eyebrow: "SIGNATURE SUITE PROTOCOLS",
            title: "HydraFacial, Corrective & Aesthetic Care",
            body: "Experience zero-downtime deep extraction, lymphatic sculpting, and clinical aesthetics inside our sunlit limestone and fluted-glass treatment suite.",
            actions: [{ label: "View Full Suite Menu", drawer: "suite" }, { label: "Continue to Glow Lounge", room: "glow" }],
          },
        },
      ],
    },
    glow: {
      id: "glow",
      eyebrow: "ROOM 03 · SKIN, LASER & GLOW LOUNGE",
      title: "Candlelit Restoration & LED Glow",
      body: "An intimate amber-lit sanctuary dedicated to deep cellular renewal—pairing warm botanical steam, soothing barrier-first facials, red-amber LED phototherapy, and targeted lymphatic drainage.",
      video: "./assets/room-03-glow.mp4",
      poster: "./assets/room-03-glow.jpg",
      focusX: 0.48,
      drawerLabel: "Glow Rituals",
      drawerMode: "glow",
      actions: [{ label: "Explore Glow Rituals", drawer: "glow" }, { label: "Reserve a Spa Day", href: MANGOMINT_URL }],
      hotspots: [
        {
          id: "esthetician", x: 39.5, y: 41, label: "Esthetician Ritual",
          caption: {
            eyebrow: "BARRIER-FIRST TOUCH",
            title: "Restorative Custom Facial Therapy",
            body: "Unhurried, hands-on facial sculpting and hydration tailored to post-travel fatigue, Miami sun exposure, or pre-event radiance.",
            actions: [{ label: "Open Ritual Menu", drawer: "glow" }, { label: "Book on Mangomint", href: MANGOMINT_URL }],
          },
        },
        {
          id: "led-arch", x: 64.5, y: 52, label: "LED Light Therapy",
          caption: {
            eyebrow: "PHOTOTHERAPY SANCTUARY",
            title: "Red & Amber LED Cellular Renewal",
            body: "Warm therapeutic wavelengths calm inflammation, stimulate collagen synthesis, and lock in post-facial luminosity while you rest beneath crisp alabaster linens.",
            actions: [{ label: "View LED & Glow Rituals", drawer: "glow" }],
          },
        },
        {
          id: "steamer", x: 15.5, y: 71, label: "Botanical Steam & Massage",
          caption: {
            eyebrow: "MIAMI HERALD GOLD · MASSAGE",
            title: "Lymphatic Drainage & Couples Sanctuaries",
            body: "Complement your glow ritual with Brickell’s Gold-awarded Lymphatic Drainage, Deep Tissue Relief, or a private dual-suite Couples Spa Experience.",
            actions: [{ label: "View Massage & Couples Menu", drawer: "glow" }, { label: "Step Into VIP Skyline Bar", room: "vip" }],
          },
        },
      ],
    },
    vip: {
      id: "vip",
      eyebrow: "ROOM 04 · PRIVATE VIP MEMBERSHIP & BOOKING BAR",
      title: "Skyline Concierge & Sanctuary Access",
      body: "Unwind overlooking the Brickell twilight skyline with chilled botanical elixir. Select your treatment cadence, build a shared spa day, or reserve directly into our private Mangomint calendar.",
      video: "./assets/room-04-vip-bar.mp4",
      poster: "./assets/room-04-vip-bar.jpg",
      focusX: 0.44,
      drawerLabel: "Booking Concierge",
      drawerMode: "vip",
      actions: [{ label: "Configure Treatment & VIP Pass", drawer: "vip" }, { label: "Reserve Directly", href: MANGOMINT_URL }],
      hotspots: [
        {
          id: "concierge", x: 36.5, y: 46, label: "Private Concierge",
          caption: {
            eyebrow: "PRIVATE BOOKING & GROUPS",
            title: "Curated Spa Days & Bachelorette Suites",
            body: "Planning an anniversary couples retreat, celebratory group spa day, or recurring wellness cadence? Our concierge coordinates multi-therapist suites and SLS LUX hospitality seamlessly.",
            actions: [
              { label: "Open Booking Concierge", drawer: "vip" },
              { label: "Email Concierge", href: "mailto:info@luxmedspabrickell.com?subject=VIP%20Sanctuary%20Inquiry%20%E2%80%94%20LUX%20MedSpa%20Brickell" },
            ],
          },
        },
        {
          id: "apothecary", x: 13.8, y: 44, label: "Home-Care Apothecary",
          caption: {
            eyebrow: "CONTINUITY BEYOND THE SUITE",
            title: "Practical Home-Care Guidance",
            body: "Every facial concludes with clear, no-clutter recommendations tailored to your exact products—protecting your skin barrier between Brickell visits.",
            actions: [{ label: "Open Booking Concierge", drawer: "vip" }],
          },
        },
        {
          id: "skyline-bar", x: 70, y: 69, label: "Membership Selector",
          caption: {
            eyebrow: "MONTHLY SANCTUARY RITUALS",
            title: "Select Your Treatment or VIP Cadence",
            body: "Choose your preferred Brickell ritual and appointment window, then confirm live availability in seconds on Mangomint.",
            actions: [{ label: "Launch Interactive Selector", drawer: "vip" }, { label: "Return to Arrival", room: "arrival" }],
          },
        },
      ],
    },
  };

  const DRAWER_MENUS = {
    suite: {
      eyebrow: "AESTHETIC TREATMENT SUITE",
      title: "Clinical Facials & Diagnostics",
      groups: [
        {
          name: "Barrier-First Facial Care",
          items: [
            { title: "LUX Signature Custom Facial", duration: "60 – 90 Min", desc: "Begins with a skin conversation and barrier assessment. Custom cleansing, gentle calibrated exfoliation, hydration infusion, and tailored home-care guidance." },
            { title: "AI Skin Analysis & HydraFacial Protocol", duration: "60 Min", desc: "Diagnostic skin mapping paired with deep vortex cleansing, painless extraction, and medical-grade antioxidant infusion for immediate Brickell luminosity." },
            { title: "Personalized Acne & Corrective Facial", duration: "60 Min", desc: "Developed by founder Alan Araujo to calm congestion and support barrier recovery without aggressive stripping." },
          ],
        },
        {
          name: "Aesthetic Consultations",
          items: [
            { title: "Private Aesthetic & Longevity Consultation", duration: "30 Min", desc: "One-on-one roadmap covering clinical facial cadence, LED recovery, and tailored aesthetic treatments." },
          ],
        },
      ],
    },
    glow: {
      eyebrow: "SKIN, LASER & GLOW LOUNGE",
      title: "LED, Massage & Shared Rituals",
      groups: [
        {
          name: "Glow & Phototherapy",
          items: [
            { title: "Candlelit Barrier Repair & Red-Amber LED", duration: "75 Min", desc: "Warm botanical steam, hydrating barrier mask, facial sculpting, and therapeutic red-amber LED light arch." },
          ],
        },
        {
          name: "Miami Herald Gold Massage Therapy",
          items: [
            { title: "Lymphatic Drainage Massage", duration: "60 – 90 Min", desc: "Rhythmic, restorative Brickell lymphatic protocol designed to reduce water retention, revitalize circulation, and relieve post-travel swelling." },
            { title: "LUX Deep Tissue & Sports Recovery", duration: "60 – 90 Min", desc: "Targeted neuromuscular relief calibrated to your exact tension areas and recovery goals." },
            { title: "Couples / Dual Sanctuary Spa Experience", duration: "60 – 120 Min", desc: "Private shared suite inside SLS LUX for anniversaries, celebrations, or an unhurried Brickell spa day for two." },
          ],
        },
      ],
    },
  };

  const VIP_RITUALS = [
    { id: "facial", name: "Barrier-First Custom Facial + AI Analysis", meta: "60–90 Min · Clinical" },
    { id: "lymphatic", name: "Lymphatic Drainage & Glow Reset", meta: "60–90 Min · Recovery" },
    { id: "couples", name: "Couples / Shared SLS LUX Spa Day", meta: "For Two · Private Suite" },
    { id: "vip-cadence", name: "Monthly VIP Sanctuary Membership", meta: "Recurring · Priority Access" },
  ];

  const VIP_WINDOWS = [
    { id: "weekday", name: "Weekday Escape", meta: "Mon–Fri · 11 AM – 7 PM" },
    { id: "saturday", name: "Saturday Sanctuary", meta: "Sat · 9 AM – 8 PM" },
    { id: "sunday", name: "Sunday Reset", meta: "Sun · 11 AM – 7 PM" },
  ];

  const stage = document.getElementById("stage");
  const camera = document.getElementById("camera");
  const frame = document.getElementById("frame");
  const screenEl = document.getElementById("screen");
  const posterEl = document.getElementById("poster");
  const layerEl = document.getElementById("layer");
  const backBtn = document.getElementById("back");
  const brandStamp = document.getElementById("brand-stamp");
  const drawerTrigger = document.getElementById("drawer-trigger");
  const captionEl = document.getElementById("caption");
  const capEyebrow = document.getElementById("cap-eyebrow");
  const capTitle = document.getElementById("cap-title");
  const capBody = document.getElementById("cap-body");
  const capLinks = document.getElementById("cap-links");
  const guideEl = document.getElementById("guide");
  const railButtons = Array.from(document.querySelectorAll(".rail-item"));
  const drawer = document.getElementById("drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");
  const drawerEyebrow = document.getElementById("drawer-eyebrow");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerBody = document.getElementById("drawer-body");
  const markBtn = document.getElementById("mark");
  const dirDialog = document.getElementById("directory-dialog");
  const dirClose = document.getElementById("dir-close");

  let currentRoomId = "arrival";
  let activeVideo = null;
  let hasInteracted = false;
  let panX = 0.34;
  let targetPanX = 0.34;
  let tiltX = 0;
  let tiltY = 0;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let frameW = 1920;
  let frameH = 1080;
  let maxPanPx = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartPanX = 0;
  let chosenVipRitual = VIP_RITUALS[0];
  let chosenVipWindow = VIP_WINDOWS[0];

  function hideGuide() {
    if (!hasInteracted) {
      hasInteracted = true;
      guideEl.classList.add("is-hidden");
    }
  }

  function layoutFrame() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const aspect = 16 / 9;
    if (vw / vh < aspect) {
      frameH = vh * 1.04;
      frameW = frameH * aspect;
    } else {
      frameW = vw * 1.06;
      frameH = frameW / aspect;
      if (frameH < vh * 1.04) {
        frameH = vh * 1.04;
        frameW = frameH * aspect;
      }
    }
    frame.style.width = Math.round(frameW) + "px";
    frame.style.height = Math.round(frameH) + "px";
    maxPanPx = Math.max(0, (frameW - vw) / 2);
  }

  function tickCamera() {
    panX += (targetPanX - panX) * 0.085;
    tiltX += (targetTiltX - tiltX) * 0.07;
    tiltY += (targetTiltY - tiltY) * 0.07;
    const shiftPx = (0.5 - panX) * (maxPanPx * 2);
    const tx = shiftPx + tiltX;
    const ty = tiltY;
    frame.style.transform = "translate3d(calc(-50% + " + tx.toFixed(2) + "px), calc(-50% + " + ty.toFixed(2) + "px), 0)";
    requestAnimationFrame(tickCamera);
  }

  function centerPlate(normX) {
    targetPanX = Math.max(0, Math.min(1, normX));
  }

  function setCaption(eyebrow, title, body, actions) {
    captionEl.classList.add("is-updating");
    window.setTimeout(() => {
      capEyebrow.textContent = eyebrow;
      capTitle.textContent = title;
      capBody.textContent = body;
      capLinks.innerHTML = "";
      (actions || []).forEach((act) => {
        if (act.href) {
          const a = document.createElement("a");
          a.className = "cap-action";
          a.href = act.href;
          if (act.href.startsWith("http")) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
          }
          a.textContent = act.label;
          capLinks.appendChild(a);
        } else {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "cap-action";
          btn.textContent = act.label;
          btn.addEventListener("click", () => {
            hideGuide();
            if (act.room) enterRoom(act.room);
            if (act.drawer) openDrawer(act.drawer);
          });
          capLinks.appendChild(btn);
        }
      });
      captionEl.classList.remove("is-updating");
    }, 150);
  }

  function mountRoomVideo(room) {
    const incoming = document.createElement("video");
    incoming.className = "room-video is-incoming";
    incoming.src = room.video;
    incoming.poster = room.poster;
    incoming.muted = true;
    incoming.defaultMuted = true;
    incoming.loop = true;
    incoming.autoplay = true;
    incoming.playsInline = true;
    incoming.setAttribute("muted", "");
    incoming.setAttribute("playsinline", "");
    incoming.setAttribute("webkit-playsinline", "");
    incoming.preload = "auto";

    const outgoing = activeVideo;
    if (outgoing) {
      outgoing.classList.remove("is-incoming");
      outgoing.classList.add("is-outgoing");
    }

    screenEl.appendChild(incoming);

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      posterEl.src = room.poster;
      requestAnimationFrame(() => {
        incoming.classList.add("is-live");
        window.setTimeout(() => {
          incoming.classList.remove("is-incoming");
          if (outgoing && outgoing.parentNode) {
            outgoing.pause();
            outgoing.remove();
          }
        }, 560);
      });
    };

    if (typeof incoming.requestVideoFrameCallback === "function") {
      incoming.requestVideoFrameCallback(() => reveal());
    }
    incoming.addEventListener("loadeddata", () => reveal(), { once: true });
    incoming.addEventListener("canplay", () => reveal(), { once: true });
    window.setTimeout(reveal, 900);

    const playPromise = incoming.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }

    activeVideo = incoming;
  }

  function renderHotspots(room) {
    layerEl.innerHTML = "";
    room.hotspots.forEach((spot) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hotspot" + (spot.isDoor ? " is-door" : "");
      btn.style.left = spot.x + "%";
      btn.style.top = spot.y + "%";
      btn.setAttribute("aria-label", spot.label);
      btn.innerHTML =
        '<span class="hotspot-ring" aria-hidden="true"></span>' +
        '<span class="hotspot-label">' + spot.label + "</span>" +
        (spot.sub ? '<span class="hotspot-sub">' + spot.sub + "</span>" : "");
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        hideGuide();
        if (spot.room) {
          enterRoom(spot.room);
          return;
        }
        layerEl.querySelectorAll(".hotspot").forEach((el) => el.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        centerPlate(spot.x / 100);
        if (spot.caption) {
          setCaption(spot.caption.eyebrow, spot.caption.title, spot.caption.body, spot.caption.actions);
        }
      });
      layerEl.appendChild(btn);
    });
  }

  function enterRoom(roomId) {
    const room = ROOMS[roomId];
    if (!room) return;
    currentRoomId = roomId;
    stage.dataset.scene = roomId;
    backBtn.hidden = roomId === "arrival";
    brandStamp.hidden = roomId !== "arrival";
    if (room.drawerLabel) {
      drawerTrigger.hidden = false;
      drawerTrigger.textContent = room.drawerLabel;
      drawerTrigger.dataset.mode = room.drawerMode;
    } else {
      drawerTrigger.hidden = true;
    }
    railButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.room === roomId);
    });
    centerPlate(room.focusX);
    mountRoomVideo(room);
    renderHotspots(room);
    setCaption(room.eyebrow, room.title, room.body, room.actions);
  }

  function renderVipDrawer() {
    drawerEyebrow.textContent = "PRIVATE VIP BOOKING CONCIERGE";
    drawerTitle.textContent = "Curate Your Brickell Visit";
    const ritualHtml = VIP_RITUALS.map((r) =>
      '<button type="button" class="vip-opt ' + (r.id === chosenVipRitual.id ? "is-chosen" : "") + '" data-ritual="' + r.id + '">' +
      "<strong>" + r.name + "</strong><span>" + r.meta + "</span></button>"
    ).join("");
    const windowHtml = VIP_WINDOWS.map((w) =>
      '<button type="button" class="vip-opt ' + (w.id === chosenVipWindow.id ? "is-chosen" : "") + '" data-window="' + w.id + '">' +
      "<strong>" + w.name + "</strong><span>" + w.meta + "</span></button>"
    ).join("");
    drawerBody.innerHTML =
      '<div class="vip-selector">' +
      '<div class="vip-field"><label>01 · Select Ritual or Membership</label><div class="vip-options" id="vip-ritual-list">' + ritualHtml + "</div></div>" +
      '<div class="vip-field"><label>02 · Preferred Window (SLS LUX 9th Floor)</label><div class="vip-options" id="vip-window-list">' + windowHtml + "</div></div>" +
      '<div class="vip-summary"><p id="vip-summary-text"></p><div class="vip-cta-row">' +
      '<a class="cap-action" href="' + MANGOMINT_URL + '" target="_blank" rel="noopener noreferrer">Reserve Live on Mangomint</a>' +
      '<a class="cap-action" id="vip-mailto" href="#">Request Concierge Callback</a>' +
      "</div></div></div>";

    const updateSummary = () => {
      const summary = document.getElementById("vip-summary-text");
      const mailto = document.getElementById("vip-mailto");
      summary.textContent = "Selected: " + chosenVipRitual.name + " · " + chosenVipWindow.name + " (" + chosenVipWindow.meta + "). No SLS LUX hotel stay required—instant confirmation available on Mangomint.";
      const subject = encodeURIComponent("LUX MedSpa Brickell — " + chosenVipRitual.name);
      const body = encodeURIComponent("Hello LUX MedSpa Brickell Concierge,\n\nI would like to arrange:\n• Experience: " + chosenVipRitual.name + "\n• Preferred Window: " + chosenVipWindow.name + " (" + chosenVipWindow.meta + ")\n\nPlease share available times.\n");
      mailto.href = "mailto:info@luxmedspabrickell.com?subject=" + subject + "&body=" + body;
    };

    drawerBody.querySelectorAll("[data-ritual]").forEach((btn) => {
      btn.addEventListener("click", () => {
        chosenVipRitual = VIP_RITUALS.find((r) => r.id === btn.dataset.ritual) || VIP_RITUALS[0];
        drawerBody.querySelectorAll("[data-ritual]").forEach((b) => b.classList.remove("is-chosen"));
        btn.classList.add("is-chosen");
        updateSummary();
      });
    });
    drawerBody.querySelectorAll("[data-window]").forEach((btn) => {
      btn.addEventListener("click", () => {
        chosenVipWindow = VIP_WINDOWS.find((w) => w.id === btn.dataset.window) || VIP_WINDOWS[0];
        drawerBody.querySelectorAll("[data-window]").forEach((b) => b.classList.remove("is-chosen"));
        btn.classList.add("is-chosen");
        updateSummary();
      });
    });
    updateSummary();
  }

  function openDrawer(mode) {
    if (mode === "vip") {
      renderVipDrawer();
    } else {
      const menu = DRAWER_MENUS[mode] || DRAWER_MENUS.suite;
      drawerEyebrow.textContent = menu.eyebrow;
      drawerTitle.textContent = menu.title;
      drawerBody.innerHTML = menu.groups.map((g) => {
        const itemsHtml = g.items.map((item) =>
          '<article class="menu-row"><div class="menu-row-top"><h4>' + item.title + '</h4><span class="menu-duration">' + item.duration + "</span></div>" +
          "<p>" + item.desc + "</p>" +
          '<a class="menu-book" href="' + MANGOMINT_URL + '" target="_blank" rel="noopener noreferrer">Reserve on Mangomint</a></article>'
        ).join("");
        return '<div class="menu-group"><h3 class="menu-group-title">' + g.name + "</h3>" + itemsHtml + "</div>";
      }).join("");
    }
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  }

  camera.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a, dialog, #drawer")) return;
    isDragging = true;
    dragStartX = e.clientX;
    dragStartPanX = targetPanX;
    camera.classList.add("is-dragging");
    hideGuide();
  });

  window.addEventListener("pointermove", (e) => {
    if (isDragging) {
      const dx = e.clientX - dragStartX;
      const sensitivity = Math.max(window.innerWidth * 0.85, 360);
      targetPanX = Math.max(0, Math.min(1, dragStartPanX - dx / sensitivity));
      return;
    }
    if (window.innerWidth > 900) {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetTiltX = -nx * 14;
      targetTiltY = -ny * 8;
    }
  });

  const endDrag = () => {
    isDragging = false;
    camera.classList.remove("is-dragging");
  };
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  backBtn.addEventListener("click", () => { hideGuide(); enterRoom("arrival"); });
  drawerTrigger.addEventListener("click", () => { hideGuide(); openDrawer(drawerTrigger.dataset.mode || "suite"); });
  drawerBackdrop.addEventListener("click", closeDrawer);
  drawerClose.addEventListener("click", closeDrawer);
  railButtons.forEach((btn) => btn.addEventListener("click", () => { hideGuide(); enterRoom(btn.dataset.room); }));
  markBtn.addEventListener("click", () => { hideGuide(); dirDialog.showModal(); });
  dirClose.addEventListener("click", () => dirDialog.close());
  dirDialog.addEventListener("click", (e) => { if (e.target === dirDialog) dirDialog.close(); });
  dirDialog.querySelectorAll("[data-room]").forEach((btn) => {
    btn.addEventListener("click", () => { dirDialog.close(); enterRoom(btn.dataset.room); });
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeDrawer(); if (dirDialog.open) dirDialog.close(); }
  });
  window.addEventListener("resize", layoutFrame);

  layoutFrame();
  enterRoom("arrival");
  requestAnimationFrame(tickCamera);
})();