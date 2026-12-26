(() => {
  "use strict";
  const PLATE_RATIO = 16 / 9;
  const SCENES = {
    arrival: {
      id: "arrival",
      poster: "assets/media/arrival.jpg",
      video: "assets/media/arrival.mp4",
      initialPanX: 0.5,
      eyebrow: "508 N ROSEMARY AVE · DOWNTOWN WEST PALM BEACH",
      title: "The Belvedere by Soleste",
      body: "Old world charm meets modern comfort. Brand-new studio to three-bedroom luxury apartments now leasing — receive one month free.",
      links: [
        { label: "Tour Corner Residence", action: "goto", target: "residence" },
        { label: "Book Private Tour", action: "tour" },
        { label: "Call (561) 861-1107", href: "tel:5618611107" }
      ],
      hotspots: [
        { id: "door-pool", x: 0.37, y: 0.51, label: "Resort Pool & Cabana Club", sub: "Enter Courtyard", action: "goto", target: "pool" },
        { id: "door-wellness", x: 0.52, y: 0.49, label: "Co-Working & Wellness Club", sub: "Enter Lobby", action: "goto", target: "wellness" },
        { id: "door-residence", x: 0.68, y: 0.51, label: "Corner Residence Suite", sub: "Tour Model Home", action: "goto", target: "residence" }
      ]
    },
    pool: {
      id: "pool",
      poster: "assets/media/pool.jpg",
      video: "assets/media/pool.mp4",
      initialPanX: 0.52,
      eyebrow: "OUTDOOR COURTYARD · THE BELVEDERE BY SOLESTE",
      title: "Resort Pool & Cabana Club",
      body: "Unwind poolside beneath striped coastal cabanas and plush daybeds, soak in the hot tub or cold plunge pool, and host evenings around the summer kitchen.",
      links: [
        { label: "Next: Wellness & Zen Suite", action: "goto", target: "wellness" },
        { label: "Schedule Private Tour", action: "tour" }
      ],
      hotspots: [
        { id: "pool-deck", x: 0.19, y: 0.46, label: "Pool, Hot Tub & Cold Plunge", sub: "Focus", action: "station", eyebrow: "RESORT SUN DECK · COURTYARD LEVEL", title: "Pool & Cold Plunge", body: "Swim laps in the turquoise resort-style pool, transition between the steaming hot tub and invigorating cold plunge pool, or stretch out on travertine sun loungers." },
        { id: "summer-kitchen", x: 0.55, y: 0.49, label: "Outdoor Summer Kitchen", sub: "Focus", action: "station", eyebrow: "ENTERTAINING · PALM PERGOLA", title: "The Summer Kitchen", body: "Cook for friends under the warm pergola lights with full outdoor grilling and coastal dining steps from the courtyard pickleball court and mini golf." },
        { id: "cabana-club", x: 0.81, y: 0.54, label: "Private Cabanas & Daybeds", sub: "Focus", action: "station", eyebrow: "SHADED LOUNGING · GOLDEN HOUR", title: "Striped Resort Cabanas", body: "Settle into curtained coastal cabanas and oversized daybeds framed by royal palms — everyday resort living in the heart of downtown West Palm Beach." }
      ]
    },
    wellness: {
      id: "wellness",
      poster: "assets/media/wellness.jpg",
      video: "assets/media/wellness.mp4",
      initialPanX: 0.48,
      eyebrow: "RESIDENT CLUBHOUSE · WORK & RESTORATION",
      title: "Co-Working Salon & Wellness Club",
      body: "Start mornings at the resident coffee bar and sunlit co-working lounge before stepping into the fitness center, yoga and spin studio, or the Zen Suite.",
      links: [
        { label: "Next: Corner Residence Suite", action: "goto", target: "residence" },
        { label: "Schedule Private Tour", action: "tour" }
      ],
      hotspots: [
        { id: "coffee-bar", x: 0.13, y: 0.54, label: "Resident Coffee Bar", sub: "Focus", action: "station", eyebrow: "MORNING RITUAL · OAK MILLWORK", title: "Espresso & Coffee Bar", body: "Fresh espresso and morning pours at the honed travertine counter — steps from quiet booths and sunlit tables designed for effortless work-from-home days." },
        { id: "coworking-lounge", x: 0.34, y: 0.66, label: "Co-Working Lounge", sub: "Focus", action: "station", eyebrow: "REMOTE WORK · DOWNTOWN WEST PALM BEACH", title: "Sunlit Co-Working Salon", body: "Natural oak millwork, limestone work tables, and high-speed connectivity built for founders, creatives, and executives minutes from Rosemary Square." },
        { id: "zen-wellness", x: 0.74, y: 0.54, label: "Zen Suite & Movement Studio", sub: "Focus", action: "station", eyebrow: "SPA, SAUNA & FITNESS · ON-DEMAND STUDIO", title: "Zen Suite & Wellness Studio", body: "Train in the fitness center and yoga, spin, and aerobics room with on-demand classes, then restore in the Zen Suite featuring a spa, steam room, sauna, rain shower, relax room, and massage room." }
      ]
    },
    residence: {
      id: "residence",
      poster: "assets/media/residence.jpg",
      video: "assets/media/residence.mp4",
      initialPanX: 0.5,
      eyebrow: "MODEL RESIDENCE · STUDIO TO 3-BEDROOM HOMES",
      title: "Sunlit Corner Residence Suite",
      body: "Quartz countertops with tile backsplash, stainless steel appliances, floor-to-ceiling impact windows, walk-in closets, frameless showers, deep soaking tubs, and in-unit laundry.",
      links: [
        { label: "Floorplans & Pricing", action: "drawer" },
        { label: "Schedule Private Tour", action: "tour" },
        { label: "Back to Courtyard Pool", action: "goto", target: "pool" }
      ],
      hotspots: [
        { id: "quartz-kitchen", x: 0.22, y: 0.45, label: "Quartz Chef Kitchen", sub: "Focus", action: "station", eyebrow: "REFINED INTERIORS · CULINARY SUITE", title: "Quartz Waterfall Island", body: "Every home pairs veined quartz countertops and tile backsplash with stainless steel appliances, undermount sinks, and generous kitchen islands in select residences." },
        { id: "impact-terrace", x: 0.66, y: 0.46, label: "Impact Glass & Terrace", sub: "Focus", action: "station", eyebrow: "FLOOR-TO-CEILING LIGHT · COASTAL VIEWS", title: "Private Terrace & Living Suite", body: "Floor-to-ceiling impact windows and sliding glass doors open to West Palm Beach breezes, paired with walk-in closets, deep soaking tubs, and in-unit washer and dryer." }
      ]
    }
  };
  const FLOORPLANS = {
    studio: [
      { code: "S1", beds: "Studio · 1 Bath", sqft: "371 sq. ft.", rent: "$2,417", avail: "Now Leasing" },
      { code: "S2", beds: "Studio · 1 Bath", sqft: "400 sq. ft.", rent: "$2,507", avail: "Only 3 left" },
      { code: "S5", beds: "Studio · 1 Bath", sqft: "492 sq. ft.", rent: "$2,703", avail: "Now Leasing" },
      { code: "S7", beds: "Studio · 1 Bath", sqft: "545 sq. ft.", rent: "$2,903", avail: "Only 1 left" }
    ],
    "1br": [
      { code: "A1", beds: "1 Bed · 1 Bath", sqft: "526 sq. ft.", rent: "$2,798", avail: "Only 1 left" },
      { code: "A3", beds: "1 Bed · 1 Bath", sqft: "586 sq. ft.", rent: "$2,793", avail: "Now Leasing" },
      { code: "A5", beds: "1 Bed · 1 Bath", sqft: "641 sq. ft.", rent: "$2,943", avail: "Now Leasing" },
      { code: "AD2", beds: "1 Bed · 1 Bath", sqft: "653 sq. ft.", rent: "$3,071", avail: "Now Leasing" }
    ],
    "2br": [
      { code: "B1", beds: "2 Bed · 2 Bath", sqft: "867 sq. ft.", rent: "$3,939", avail: "Only 3 left" },
      { code: "B3", beds: "2 Bed · 2 Bath", sqft: "879 sq. ft.", rent: "$3,884", avail: "Only 2 left" },
      { code: "B6", beds: "2 Bed · 2 Bath", sqft: "933 sq. ft.", rent: "$4,244", avail: "Only 3 left" },
      { code: "B14", beds: "2 Bed · 2 Bath", sqft: "977 sq. ft.", rent: "$4,649", avail: "Only 1 left" }
    ],
    "3br": [
      { code: "C1", beds: "3 Bed · 2 Bath", sqft: "1,243 sq. ft.", rent: "$5,687", avail: "Now Leasing" },
      { code: "C2", beds: "3 Bed · 2 Bath", sqft: "1,277 sq. ft.", rent: "$6,002", avail: "Now Leasing" }
    ]
  };
  const PALETTE_COPY = {
    coastal: "Veined white quartz countertops, fluted natural oak cabinetry, stainless steel appliance package, and floor-to-ceiling impact glass.",
    champagne: "Warm golden-hour travertine accents, brushed bronze hardware, honeyed oak millwork, and sunlit coastal linen tones.",
    twilight: "Evening Intracoastal ambiance with recessed architectural downlighting, deep soaking tubs, and quiet sunset views over downtown West Palm Beach."
  };
  const stage = document.getElementById("stage");
  const frame = document.getElementById("frame");
  const screen = document.getElementById("screen");
  const poster = document.getElementById("poster");
  const layer = document.getElementById("layer");
  const caption = document.getElementById("caption");
  const backBtn = document.getElementById("back");
  const floorplansBtn = document.getElementById("open-floorplans");
  const tourTopBtn = document.getElementById("open-tour-top");
  const guide = document.getElementById("guide");
  const markBtn = document.getElementById("mark");
  const directoryDialog = document.getElementById("directory");
  const tourModal = document.getElementById("tour-modal");
  const drawer = document.getElementById("residence-drawer");
  const closeDrawerBtn = document.getElementById("close-drawer");
  const floorplanList = document.getElementById("floorplan-list");
  const paletteDesc = document.getElementById("palette-desc");
  const tourForm = document.getElementById("tour-form");
  const tourConfirm = document.getElementById("tour-confirm");
  const tourConfirmDetail = document.getElementById("tour-confirm-detail");
  const tourPlanSelect = document.getElementById("tour-plan");
  let currentSceneId = "arrival";
  let activeVideo = null;
  let frameW = 1440;
  let frameH = 810;
  let panX = 0.5;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartPan = 0.5;
  let hasInteracted = false;
  function dismissGuide() {
    if (!hasInteracted) {
      hasInteracted = true;
      guide.classList.add("is-hidden");
    }
  }
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  function layoutFrame() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw / vh < PLATE_RATIO) {
      frameH = vh;
      frameW = Math.round(vh * PLATE_RATIO);
    } else {
      frameW = vw;
      frameH = Math.round(vw / PLATE_RATIO);
      if (frameH < vh) {
        frameH = vh;
        frameW = Math.round(vh * PLATE_RATIO);
      }
    }
    frame.style.width = frameW + "px";
    frame.style.height = frameH + "px";
    applyPan(true);
  }
  function applyPan(instant) {
    const vw = window.innerWidth;
    const maxOffset = Math.max(0, (frameW - vw) / 2);
    const offsetPx = (0.5 - panX) * 2 * maxOffset;
    frame.style.transition = instant ? "filter 0.65s ease" : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), filter 0.65s ease";
    frame.style.transform = "translate(calc(-50% + " + offsetPx.toFixed(1) + "px), -50%)";
  }
  function panToPlateX(plateXNorm) {
    panX = clamp(plateXNorm, 0.08, 0.92);
    applyPan(false);
  }
  function mountLivingVideo(scene) {
    const incoming = document.createElement("video");
    incoming.src = scene.video;
    incoming.poster = scene.poster;
    incoming.autoplay = true;
    incoming.muted = true;
    incoming.loop = true;
    incoming.playsInline = true;
    incoming.preload = "auto";
    incoming.setAttribute("muted", "");
    incoming.setAttribute("playsinline", "");
    incoming.setAttribute("autoplay", "");
    incoming.setAttribute("loop", "");
    incoming.dataset.scene = scene.id;
    screen.appendChild(incoming);
    const outgoing = activeVideo;
    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      poster.src = scene.poster;
      incoming.classList.add("is-visible");
      activeVideo = incoming;
      if (outgoing && outgoing !== incoming) {
        setTimeout(() => { if (outgoing.parentNode) outgoing.remove(); }, 520);
      }
    };
    const onFrameReady = () => {
      if (typeof incoming.requestVideoFrameCallback === "function") {
        incoming.requestVideoFrameCallback(() => reveal());
      } else {
        requestAnimationFrame(() => reveal());
      }
    };
    incoming.addEventListener("loadeddata", onFrameReady, { once: true });
    incoming.addEventListener("playing", onFrameReady, { once: true });
    const playPromise = incoming.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => reveal());
    }
    setTimeout(reveal, 900);
  }
  function renderCaption(data) {
    caption.style.animation = "none";
    void caption.offsetWidth;
    caption.style.animation = "";
    const linksHtml = (data.links || []).map((l) => {
      if (l.href) return '<a class="text-link" href="' + l.href + '">' + l.label + "</a>";
      return '<button type="button" class="text-link" data-cap-action="' + l.action + '" data-cap-target="' + (l.target || "") + '">' + l.label + "</button>";
    }).join("");
    caption.innerHTML = '<p class="cap-eyebrow">' + data.eyebrow + '</p><h1 class="cap-title">' + data.title + '</h1><p class="cap-body">' + data.body + '</p><div class="cap-links">' + linksHtml + "</div>";
    caption.querySelectorAll("[data-cap-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dismissGuide();
        const act = btn.dataset.capAction;
        if (act === "goto") goToScene(btn.dataset.capTarget);
        if (act === "tour") openTourModal();
        if (act === "drawer") openDrawer();
      });
    });
  }
  function renderHotspots(scene) {
    layer.innerHTML = "";
    scene.hotspots.forEach((h) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hotspot";
      btn.style.left = (h.x * 100) + "%";
      btn.style.top = (h.y * 100) + "%";
      btn.dataset.hotspotId = h.id;
      btn.innerHTML = '<span class="hotspot-dot" aria-hidden="true"></span><span class="hotspot-label">' + h.label + "</span>" + (h.sub ? '<span class="hotspot-sub">' + h.sub + "</span>" : "");
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        dismissGuide();
        if (h.action === "goto") {
          panToPlateX(h.x);
          setTimeout(() => goToScene(h.target), 160);
        } else if (h.action === "station") {
          layer.querySelectorAll(".hotspot").forEach((el) => el.classList.remove("is-active"));
          btn.classList.add("is-active");
          panToPlateX(h.x);
          renderCaption({ eyebrow: h.eyebrow, title: h.title, body: h.body, links: scene.links });
        }
      });
      layer.appendChild(btn);
    });
  }
  function goToScene(sceneId) {
    const scene = SCENES[sceneId] || SCENES.arrival;
    currentSceneId = scene.id;
    stage.dataset.scene = scene.id;
    closeDrawer();
    if (scene.id !== "residence") frame.removeAttribute("data-palette");
    backBtn.hidden = scene.id === "arrival";
    floorplansBtn.hidden = scene.id !== "residence";
    panX = scene.initialPanX;
    applyPan(false);
    mountLivingVideo(scene);
    renderHotspots(scene);
    renderCaption(scene);
    directoryDialog.querySelectorAll(".dir-item").forEach((item) => {
      item.classList.toggle("is-current", item.dataset.goto === scene.id);
    });
  }
  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a, dialog, aside, input, select")) return;
    const maxOffset = Math.max(0, (frameW - window.innerWidth) / 2);
    if (maxOffset <= 2) return;
    isDragging = true;
    dragStartX = e.clientX;
    dragStartPan = panX;
    frame.style.transition = "filter 0.65s ease";
    dismissGuide();
  });
  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const maxOffset = Math.max(1, (frameW - window.innerWidth) / 2);
    const dx = e.clientX - dragStartX;
    panX = clamp(dragStartPan - dx / (2 * maxOffset), 0, 1);
    const offsetPx = (0.5 - panX) * 2 * maxOffset;
    frame.style.transform = "translate(calc(-50% + " + offsetPx.toFixed(1) + "px), -50%)";
  });
  window.addEventListener("pointerup", () => { isDragging = false; });
  function renderFloorplans(tier) {
    const plans = FLOORPLANS[tier] || FLOORPLANS.studio;
    floorplanList.innerHTML = plans.map((p) => {
      return '<div class="fp-row"><div><div class="fp-name">Residence ' + p.code + '</div><div class="fp-specs">' + p.beds + " · " + p.sqft + '</div><div class="fp-avail">' + p.avail + '</div></div><div class="fp-right"><div class="fp-price">From ' + p.rent + '/mo</div><button type="button" class="text-link" data-inquire-plan="' + p.code + " (" + p.beds + " · " + p.rent + ')">Tour ' + p.code + "</button></div></div>";
    }).join("");
    floorplanList.querySelectorAll("[data-inquire-plan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeDrawer();
        openTourModal(btn.dataset.inquirePlan);
      });
    });
  }
  function openDrawer() {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
  }
  function closeDrawer() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  }
  function openTourModal(planLabel) {
    tourForm.hidden = false;
    tourConfirm.hidden = true;
    if (planLabel) {
      const opt = Array.from(tourPlanSelect.options).find((o) => planLabel.toLowerCase().includes(o.value.split(" ")[0].toLowerCase()));
      if (opt) tourPlanSelect.value = opt.value;
    }
    if (!tourModal.open) tourModal.showModal();
  }
  backBtn.addEventListener("click", () => { dismissGuide(); goToScene("arrival"); });
  floorplansBtn.addEventListener("click", () => { dismissGuide(); openDrawer(); });
  closeDrawerBtn.addEventListener("click", closeDrawer);
  tourTopBtn.addEventListener("click", () => { dismissGuide(); openTourModal(); });
  markBtn.addEventListener("click", () => { dismissGuide(); if (!directoryDialog.open) directoryDialog.showModal(); });
  document.getElementById("dir-book-tour").addEventListener("click", () => { directoryDialog.close(); openTourModal(); });
  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dlg = document.getElementById(btn.dataset.closeDialog);
      if (dlg && dlg.open) dlg.close();
    });
  });
  directoryDialog.querySelectorAll(".dir-item").forEach((btn) => {
    btn.addEventListener("click", () => { directoryDialog.close(); goToScene(btn.dataset.goto); });
  });
  document.querySelectorAll(".tier-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tier-tab").forEach((t) => { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderFloorplans(tab.dataset.tier);
    });
  });
  document.querySelectorAll(".palette-opt").forEach((opt) => {
    opt.addEventListener("click", () => {
      document.querySelectorAll(".palette-opt").forEach((o) => { o.classList.remove("active"); o.setAttribute("aria-checked", "false"); });
      opt.classList.add("active");
      opt.setAttribute("aria-checked", "true");
      const pal = opt.dataset.palette;
      frame.setAttribute("data-palette", pal);
      paletteDesc.textContent = PALETTE_COPY[pal] || PALETTE_COPY.coastal;
    });
  });
  tourForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(tourForm);
    const name = (fd.get("name") || "").toString().trim();
    const plan = (fd.get("plan") || "").toString();
    const win = (fd.get("window") || "").toString();
    tourConfirmDetail.textContent = "Thank you, " + name + ". Your private tour inquiry for " + plan + " (" + win + ") at 508 N Rosemary Ave is ready. For immediate same-day confirmation, call the leasing gallery at (561) 861-1107.";
    tourForm.hidden = true;
    tourConfirm.hidden = false;
  });
  document.getElementById("tour-reset").addEventListener("click", () => { tourForm.hidden = false; tourConfirm.hidden = true; });
  window.addEventListener("resize", layoutFrame);
  renderFloorplans("studio");
  layoutFrame();
  goToScene("arrival");
  window.__BELVEDERE_WORLD__ = { goToScene, openDrawer, closeDrawer, openTourModal, getScene: () => currentSceneId };
})();
