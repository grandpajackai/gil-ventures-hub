(() => {
  "use strict";

  const SCENES = {
    arrival: {
      id: "arrival",
      eyebrow: "1072 W PEACHTREE ST NW · MIDTOWN ATLANTA",
      title: "ALINA Atlanta",
      copy: "Rising 60 stories above Midtown — Atlanta's tallest new residential tower in over 30 years. Step through the travertine porte-cochère into 357 residences and an acre of elevated amenities.",
      poster: "./assets/media/arrival.jpg",
      video: "./assets/media/arrival.mp4",
      mobileFocusX: 0.57,
      links: [
        { label: "Sky Terrace & Pool", action: "room", target: "pool", primary: true },
        { label: "Lounge & Wellness", action: "room", target: "lounge" },
        { label: "Skyline Suite", action: "room", target: "residence" },
        { label: "Private Tour", action: "tour" },
      ],
      hotspots: [
        {
          id: "lobby-doors",
          x: 0.61,
          y: 0.57,
          label: "Enter Lobby",
          eyebrow: "24/7 ATTENDED RESIDENTIAL LOBBY",
          title: "Grand Bronze Arrival",
          copy: "Around-the-clock lobby attendants welcome residents day and night, paired with Hello Package parcel service, dedicated bike storage, and private resident access to floors 2 through 60.",
          links: [
            { label: "Ascend to Skyline Suite", action: "room", target: "residence", primary: true },
            { label: "Visit Sky Terrace", action: "room", target: "pool" },
          ],
        },
        {
          id: "motor-court",
          x: 0.50,
          y: 0.72,
          label: "Valet & EV Court",
          eyebrow: "PRIVATE MOTOR COURT · 30+ EV CHARGERS",
          title: "Effortless Midtown Arrival",
          copy: "Direct resident garage access with over 30 electric vehicle charging stations, dedicated bicycle storage, and immediate access to Midtown arts, dining, and Piedmont Park.",
          links: [
            { label: "Schedule Private Tour", action: "tour", primary: true },
            { label: "Explore Tower Directory", action: "directory" },
          ],
        },
        {
          id: "concierge",
          x: 0.73,
          y: 0.66,
          label: "On-Site Concierge",
          eyebrow: "PERSONALIZED RESIDENT SERVICES",
          title: "Leasing & Concierge",
          copy: "Our leasing gallery at 30 12th Street NW is open daily for private appointments and model residence viewings. Reach the leasing desk directly at 470-260-2774.",
          links: [
            { label: "Reserve Viewing", action: "tour", primary: true },
            { label: "Explore Lounge & Wellness", action: "room", target: "lounge" },
          ],
        },
      ],
    },

    pool: {
      id: "pool",
      eyebrow: "ELEVATED AMENITY DECK · SUNRISE TO SUNSET",
      title: "Rooftop Pool & Sky Terrace",
      copy: "Midtown's only high-rise resort-style outdoor pool, framed by manicured palms, travertine daybeds, BBQ stations, and a sunken sunset firepit overlooking the city treeline.",
      poster: "./assets/media/pool.jpg",
      video: "./assets/media/pool.mp4",
      mobileFocusX: 0.56,
      links: [
        { label: "Lounge & Wellness Club", action: "room", target: "lounge", primary: true },
        { label: "Tour Skyline Suite", action: "room", target: "residence" },
        { label: "Book Private Tour", action: "tour" },
      ],
      hotspots: [
        {
          id: "lap-pool",
          x: 0.44,
          y: 0.58,
          label: "Resort Lap Pool",
          eyebrow: "RESORT POOL · DEDICATED LAP LANE",
          title: "Morning Laps Above Midtown",
          copy: "Start the day with a sunrise swim under palm trees in Midtown's only high-rise resort-style pool, complete with a dedicated lap-swimming lane and linen daybeds.",
          links: [
            { label: "Next: Lounge & Wellness", action: "room", target: "lounge", primary: true },
            { label: "Reserve Private Viewing", action: "tour" },
          ],
        },
        {
          id: "firepit",
          x: 0.77,
          y: 0.73,
          label: "Sunken Firepit",
          eyebrow: "SUNKEN SUNSET LOUNGE",
          title: "Golden Hour Fireside",
          copy: "Gather with friends around the sunken firepit lounge, al fresco BBQ stations, and indoor-outdoor porch terrace where the Atlanta skyline puts on a nightly show.",
          links: [
            { label: "Tour Skyline Suite", action: "room", target: "residence", primary: true },
            { label: "Return to Arrival", action: "room", target: "arrival" },
          ],
        },
        {
          id: "overlook",
          x: 0.72,
          y: 0.44,
          label: "Skyline Overlook",
          eyebrow: "PANORAMIC MIDTOWN & TREELINE VIEWS",
          title: "An Acre of Open-Air Living",
          copy: "Walk the landscaped terrace overlooking Midtown's cultural corridor, plus a dedicated outdoor rooftop dog run and state-of-the-art pet wash spa.",
          links: [
            { label: "Explore Floorplans", action: "drawer", primary: true },
            { label: "Lounge & Wellness", action: "room", target: "lounge" },
          ],
        },
      ],
    },

    lounge: {
      id: "lounge",
      eyebrow: "CLUB ROOM & 5,200 SQ FT WELLNESS SANCTUARY",
      title: "Co-Working Lounge & Wellness Club",
      copy: "Move seamlessly from morning espresso by the travertine fireplace to strength training, Pilates, steam saunas, frost lockers, and evening billiards or golf simulator play.",
      poster: "./assets/media/lounge.jpg",
      video: "./assets/media/lounge.mp4",
      mobileFocusX: 0.48,
      links: [
        { label: "Tour Skyline Suite", action: "room", target: "residence", primary: true },
        { label: "View Floorplans", action: "drawer" },
        { label: "Book Private Tour", action: "tour" },
      ],
      hotspots: [
        {
          id: "espresso-bar",
          x: 0.13,
          y: 0.59,
          label: "Espresso Bar",
          eyebrow: "COMPLIMENTARY COFFEE & ESPRESSO",
          title: "Morning Rituals in the Club Room",
          copy: "Complimentary artisan espresso beside the double-height walnut hearth, paired with two resident fireplaces and a reservable private dining salon with chef's kitchen.",
          links: [
            { label: "Tour Skyline Suite", action: "room", target: "residence", primary: true },
            { label: "Sky Terrace & Pool", action: "room", target: "pool" },
          ],
        },
        {
          id: "coworking",
          x: 0.41,
          y: 0.62,
          label: "Skyline Co-Working",
          eyebrow: "PROPERTY-MANAGED ANYWAIR WIFI",
          title: "Work Elevated Above Atlanta",
          copy: "Sculptural travertine worktables framed by two-story Midtown skyline glass, plus resident billiards, shuffleboard, and an indoor golf simulator steps away.",
          links: [
            { label: "Explore Residence Layouts", action: "drawer", primary: true },
            { label: "Book Private Tour", action: "tour" },
          ],
        },
        {
          id: "fitness-studio",
          x: 0.74,
          y: 0.58,
          label: "Fitness Center",
          eyebrow: "5,200 SQ FT PERFORMANCE STUDIO",
          title: "Dedicated Cardio & Strength",
          copy: "State-of-the-art fitness center with separate cardio and free-weight zones, private training rooms, guided fitness class programming, and an outdoor pickleball court.",
          links: [
            { label: "Tour Skyline Suite", action: "room", target: "residence", primary: true },
            { label: "Reserve Viewing", action: "tour" },
          ],
        },
        {
          id: "pilates-recovery",
          x: 0.88,
          y: 0.68,
          label: "Pilates & Recovery",
          eyebrow: "SAUNAS · FROST LOCKERS · SPA ROOMS",
          title: "Dedicated Recovery Zone",
          copy: "Dedicated yoga and Pilates studio connected to men's and women's steam saunas, frost lockers, recovery suites, and private spa treatment rooms.",
          links: [
            { label: "Tour Skyline Suite", action: "room", target: "residence", primary: true },
            { label: "Sky Terrace & Pool", action: "room", target: "pool" },
          ],
        },
      ],
    },

    residence: {
      id: "residence",
      eyebrow: "FLOORS 2–60 · STUDIOS TO PENTHOUSES",
      title: "Corner Skyline Residence Suite",
      copy: "Floor-to-ceiling wraparound glazing, ceilings up to 10 feet, two cardinal Atlanta skyline views, and Arabescato quartz kitchens crafted across Signature, Collection, and 60th-floor Penthouse tiers.",
      poster: "./assets/media/residence.jpg",
      video: "./assets/media/residence.mp4",
      mobileFocusX: 0.52,
      links: [
        { label: "Floorplans & Finishes", action: "drawer", primary: true },
        { label: "Schedule Private Tour", action: "tour" },
        { label: "Sky Terrace & Pool", action: "room", target: "pool" },
      ],
      hotspots: [
        {
          id: "skyline-glass",
          x: 0.28,
          y: 0.46,
          label: "Two-Cardinal Views",
          eyebrow: "UP TO 10-FOOT CEILINGS",
          title: "Framed in Midtown Light",
          copy: "Most residences enjoy two cardinal exposures across Atlanta's treetops and skyline. Apartments on floors 2–39 are available now, with floors 40–60 upper residences and penthouses releasing.",
          links: [
            { label: "Browse Floorplans", action: "drawer", primary: true },
            { label: "Schedule Private Tour", action: "tour" },
          ],
        },
        {
          id: "living-salon",
          x: 0.53,
          y: 0.58,
          label: "Finish Palette",
          eyebrow: "SIGNATURE · COLLECTION · PENTHOUSE",
          title: "Sculptural Warmth & Proportion",
          copy: "Compare ALINA's three interior finish tiers and live Studio through Three-Bedroom & Penthouse availability.",
          links: [
            { label: "Open Floorplan & Finish Selector", action: "drawer", primary: true },
            { label: "Schedule Private Tour", action: "tour" },
          ],
        },
        {
          id: "kitchen",
          x: 0.76,
          y: 0.56,
          label: "Arabescato Kitchen",
          eyebrow: "DESIGNER QUARTZ & KITCHENAID",
          title: "Kitchens of Distinction",
          copy: "Pristine White Ice and Arabescato marble-look quartz counters, handcrafted-inspired mosaic tile backsplashes, soft-close cabinetry, under-cabinet lighting, and KitchenAid appliances.",
          links: [
            { label: "Compare Finish Tiers", action: "drawer", primary: true },
            { label: "Book Private Viewing", action: "tour" },
          ],
        },
      ],
    },
  };

  const FINISH_TIERS = {
    signature: {
      summary: "Warm contemporary residences on floors 2–39 designed for luminous everyday living.",
      bullets: [
        "White Ice & Arabescato marble-look designer quartz countertops",
        "Soft-close cabinetry with architectural under-cabinet lighting",
        "KitchenAid stainless steel appliance suite",
        "Kohler Collection bath fixtures & frameless glass shower enclosures",
      ],
    },
    collection: {
      summary: "Elevated upper-tower homes with expanded entertaining islands and enhanced material detail.",
      bullets: [
        "Handcrafted-inspired mosaic tile & glazed ceramic kitchen backsplashes",
        "Wall-mount architectural range exhaust hoods in select layouts",
        "Freestanding soaking tubs & custom linen storage in select suites",
        "Two cardinal skyline and Piedmont treeline exposures",
      ],
    },
    penthouse: {
      summary: "Ultra-exclusive 60th-floor penthouses crowning Atlanta's tallest new residential tower.",
      bullets: [
        "Sweeping 60th-floor panoramic views above the Midtown skyline",
        "Upgraded custom millwork, premium appliance packages & soaring ceilings",
        "Two-bedroom plus den and three-bedroom grand entertaining layouts",
        "Private concierge appointment via 30 12th Street NW Leasing Gallery",
      ],
    },
  };

  const FLOORPLANS = [
    { code: "SA.2", name: "Studio · 1 Bath", sqft: "464 sq ft", base: "From $1,973 base", total: "$2,145/mo*", value: "SA.2 · Studio (464 sq ft · From $1,973 base)" },
    { code: "1A", name: "1 Bed · 1 Bath", sqft: "750 sq ft", base: "From $2,724 base", total: "$2,896/mo*", value: "1A · 1 Bed / 1 Bath (750 sq ft · From $2,724 base)" },
    { code: "1C", name: "1 Bed · 1 Bath", sqft: "994 sq ft", base: "From $3,645 base", total: "$3,817/mo*", value: "1C · 1 Bed / 1 Bath (994 sq ft · From $3,645 base)" },
    { code: "2B", name: "2 Bed · 2 Bath", sqft: "1,077 sq ft", base: "From $3,929 base", total: "$4,101/mo*", value: "2B · 2 Bed / 2 Bath (1,077 sq ft · From $3,929 base)" },
    { code: "2A-ALT", name: "2 Bed · 2 Bath Corner", sqft: "1,125 sq ft", base: "From $4,338 base", total: "$4,510/mo*", value: "2A-ALT · 2 Bed / 2 Bath (1,125 sq ft · From $4,338 base)" },
    { code: "PH · 60F", name: "3-Bed, Lofts & Penthouses", sqft: "Floors 40–60", base: "Private Inquiry", total: "By Appointment", value: "Penthouse & 3-Bedroom Collection (Floors 40–60)" },
  ];

  const stage = document.getElementById("stage");
  const camera = document.getElementById("camera");
  const frame = document.getElementById("frame");
  const screenEl = document.getElementById("screen");
  const layerEl = document.getElementById("layer");
  const captionEl = document.getElementById("caption");
  const backBtn = document.getElementById("back");
  const guideEl = document.getElementById("guide");
  const markBtn = document.getElementById("mark");
  const roomTabs = Array.from(document.querySelectorAll(".room-tab"));
  const directoryDialog = document.getElementById("directory-dialog");
  const residenceDrawer = document.getElementById("residence-drawer");
  const tourModal = document.getElementById("tour-modal");
  const finishDetailEl = document.getElementById("finish-detail");
  const planListEl = document.getElementById("plan-list");
  const tourForm = document.getElementById("tour-form");
  const tourConfirm = document.getElementById("tour-confirmation");
  const tourConfirmSummary = document.getElementById("tour-confirm-summary");
  const tourPlanSelect = document.getElementById("tour-plan");

  const ASPECT = 16 / 9;
  let currentSceneId = "arrival";
  let frameW = 1440;
  let frameH = 900;
  let panX = 0;
  let targetPanX = 0;
  let minPanX = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartPan = 0;
  let hasInteracted = false;
  let selectedPlanValue = FLOORPLANS[3].value;

  function dismissGuide() {
    if (!hasInteracted) {
      hasInteracted = true;
      guideEl.classList.add("is-hidden");
    }
  }

  function layoutFrame(focusNormX) {
    const vpW = window.innerWidth;
    const vpH = window.innerHeight;
    if (vpW / vpH < ASPECT) {
      // Portrait / narrow mobile: wideOnMobile horizontal pan across full 16:9 living video
      frameH = vpH;
      frameW = Math.ceil(vpH * ASPECT);
    } else {
      frameW = vpW;
      frameH = Math.ceil(vpW / ASPECT);
    }
    frame.style.width = frameW + "px";
    frame.style.height = frameH + "px";
    const offsetY = Math.round((vpH - frameH) / 2);
    frame.style.top = offsetY + "px";

    minPanX = Math.min(0, vpW - frameW);
    if (typeof focusNormX === "number") {
      panToNormX(focusNormX, true);
    } else {
      panX = clamp(panX, minPanX, 0);
      targetPanX = clamp(targetPanX, minPanX, 0);
      applyCamera();
    }
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function panToNormX(normX, instant) {
    const vpW = window.innerWidth;
    const desired = vpW / 2 - normX * frameW;
    targetPanX = clamp(desired, minPanX, 0);
    if (instant) {
      panX = targetPanX;
      applyCamera();
    }
  }

  function applyCamera() {
    camera.style.transform = "translate3d(" + panX.toFixed(1) + "px, 0, 0)";
  }

  function tickCamera() {
    if (!isDragging && Math.abs(targetPanX - panX) > 0.25) {
      panX += (targetPanX - panX) * 0.14;
      applyCamera();
    }
    requestAnimationFrame(tickCamera);
  }

  // Zero-black-frame video swap: keep outgoing video mounted until incoming paints a real frame
  function mountLivingPlate(scene) {
    const oldNodes = Array.from(screenEl.children);

    const poster = document.createElement("img");
    poster.className = "plate-poster";
    poster.src = scene.poster;
    poster.alt = "";
    poster.style.opacity = oldNodes.length ? "0" : "1";

    const video = document.createElement("video");
    video.className = "plate-video";
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.preload = "auto";
    video.poster = scene.poster;
    video.src = scene.video;
    video.style.opacity = oldNodes.length ? "0" : "1";

    screenEl.appendChild(poster);
    screenEl.appendChild(video);

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      poster.style.opacity = "1";
      video.style.opacity = "1";
      window.setTimeout(() => {
        for (const n of oldNodes) {
          if (n.tagName === "VIDEO") {
            n.pause();
            n.removeAttribute("src");
            n.load();
          }
          n.remove();
        }
      }, 450);
    };

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }

    if (typeof video.requestVideoFrameCallback === "function") {
      video.requestVideoFrameCallback(() => reveal());
    } else {
      video.addEventListener("loadeddata", () => requestAnimationFrame(reveal), { once: true });
    }
    // Safety reveal so poster/video never stalls even on slow connections
    window.setTimeout(reveal, 650);
  }

  function renderCaption(data) {
    captionEl.classList.add("is-entering");
    const linksHtml = (data.links || [])
      .map((l) => {
        const cls = "caption-link" + (l.primary ? " is-primary" : "");
        return '<button type="button" class="' + cls + '" data-action="' + l.action + '" data-target="' + (l.target || "") + '">' + l.label + "</button>";
      })
      .join("");

    captionEl.innerHTML =
      '<p class="eyebrow">' + data.eyebrow + "</p>" +
      "<h1>" + data.title + "</h1>" +
      '<p class="caption-copy">' + data.copy + "</p>" +
      '<div class="caption-links">' + linksHtml + "</div>";

    requestAnimationFrame(() => {
      captionEl.classList.remove("is-entering");
    });
  }

  function renderHotspots(scene) {
    layerEl.innerHTML = "";
    for (const hs of scene.hotspots) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hotspot";
      btn.dataset.hotspot = hs.id;
      btn.style.left = (hs.x * 100).toFixed(2) + "%";
      btn.style.top = (hs.y * 100).toFixed(2) + "%";
      btn.innerHTML = '<span class="hotspot-dot"></span><span class="hotspot-label">' + hs.label + "</span>";
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        dismissGuide();
        for (const el of layerEl.querySelectorAll(".hotspot")) el.classList.remove("is-active");
        btn.classList.add("is-active");
        panToNormX(hs.x, false);
        renderCaption(hs);
      });
      layerEl.appendChild(btn);
    }
  }

  function goToScene(sceneId, skipHash) {
    const scene = SCENES[sceneId] || SCENES.arrival;
    currentSceneId = scene.id;
    stage.dataset.scene = scene.id;
    backBtn.hidden = scene.id === "arrival";

    for (const tab of roomTabs) {
      if (tab.dataset.room === scene.id) {
        tab.setAttribute("aria-current", "page");
      } else {
        tab.removeAttribute("aria-current");
      }
    }

    mountLivingPlate(scene);
    renderHotspots(scene);
    renderCaption(scene);
    layoutFrame(scene.mobileFocusX);

    if (!skipHash && window.location.hash !== "#" + scene.id) {
      history.replaceState(null, "", "#" + scene.id);
    }
  }

  // Finish palette & floorplan drawer
  function renderFinish(tierKey) {
    const tier = FINISH_TIERS[tierKey] || FINISH_TIERS.signature;
    finishDetailEl.innerHTML =
      "<p>" + tier.summary + "</p>" +
      "<ul>" + tier.bullets.map((b) => "<li>" + b + "</li>").join("") + "</ul>";
    for (const tab of document.querySelectorAll(".finish-tab")) {
      const active = tab.dataset.finish === tierKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    }
  }

  function renderFloorplans() {
    planListEl.innerHTML = "";
    for (const plan of FLOORPLANS) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "plan-row" + (plan.value === selectedPlanValue ? " is-selected" : "");
      row.innerHTML =
        '<span class="plan-main"><strong>' + plan.code + " · " + plan.name + "</strong><span>" + plan.sqft + "</span></span>" +
        '<span class="plan-price"><strong>' + plan.base + "</strong><span>" + plan.total + "</span></span>";
      row.addEventListener("click", () => {
        selectedPlanValue = plan.value;
        for (const r of planListEl.querySelectorAll(".plan-row")) r.classList.remove("is-selected");
        row.classList.add("is-selected");
        tourPlanSelect.value = selectedPlanValue;
      });
      planListEl.appendChild(row);
    }
  }

  function openTourModal() {
    tourPlanSelect.value = selectedPlanValue;
    tourForm.hidden = false;
    tourConfirm.hidden = true;
    tourModal.showModal();
  }

  // Global action delegation for caption links
  captionEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    dismissGuide();
    const action = btn.dataset.action;
    if (action === "room") goToScene(btn.dataset.target);
    else if (action === "drawer") residenceDrawer.showModal();
    else if (action === "tour") openTourModal();
    else if (action === "directory") directoryDialog.showModal();
  });

  backBtn.addEventListener("click", () => {
    dismissGuide();
    goToScene("arrival");
  });

  for (const tab of roomTabs) {
    tab.addEventListener("click", () => {
      dismissGuide();
      goToScene(tab.dataset.room);
    });
  }

  markBtn.addEventListener("click", () => {
    dismissGuide();
    directoryDialog.showModal();
  });

  for (const row of directoryDialog.querySelectorAll("[data-goto]")) {
    row.addEventListener("click", () => {
      directoryDialog.close();
      goToScene(row.dataset.goto);
    });
  }

  for (const closeBtn of document.querySelectorAll("[data-close]")) {
    closeBtn.addEventListener("click", () => {
      const dlg = closeBtn.closest("dialog");
      if (dlg) dlg.close();
    });
  }

  for (const dlg of [directoryDialog, residenceDrawer, tourModal]) {
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
  }

  for (const tab of document.querySelectorAll(".finish-tab")) {
    tab.addEventListener("click", () => renderFinish(tab.dataset.finish));
  }

  document.getElementById("drawer-book-btn").addEventListener("click", () => {
    residenceDrawer.close();
    openTourModal();
  });

  tourForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(tourForm);
    tourConfirmSummary.textContent =
      "Requested " + fd.get("format") + " for " + fd.get("plan") +
      " (target move-in: " + fd.get("movein") + ") under " + fd.get("name") + " (" + fd.get("email") + ").";
    tourForm.hidden = true;
    tourConfirm.hidden = false;
  });

  document.getElementById("tour-reset-btn").addEventListener("click", () => {
    tourForm.hidden = false;
    tourConfirm.hidden = true;
  });

  // Pointer drag-to-pan across wideOnMobile / wide frames
  camera.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".hotspot")) return;
    isDragging = true;
    dragStartX = e.clientX;
    dragStartPan = panX;
    camera.classList.add("is-dragging");
    camera.setPointerCapture(e.pointerId);
  });

  camera.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 6) dismissGuide();
    panX = clamp(dragStartPan + dx, minPanX, 0);
    targetPanX = panX;
    applyCamera();
  });

  const endDrag = () => {
    isDragging = false;
    camera.classList.remove("is-dragging");
  };
  camera.addEventListener("pointerup", endDrag);
  camera.addEventListener("pointercancel", endDrag);

  window.addEventListener("resize", () => layoutFrame());
  window.addEventListener("hashchange", () => {
    const h = window.location.hash.replace(/^#/, "");
    if (SCENES[h] && h !== currentSceneId) goToScene(h, true);
  });

  // Boot
  renderFinish("signature");
  renderFloorplans();
  const initialHash = window.location.hash.replace(/^#/, "");
  goToScene(SCENES[initialHash] ? initialHash : "arrival", true);
  requestAnimationFrame(tickCamera);
})();
