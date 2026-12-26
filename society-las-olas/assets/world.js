(function () {
  "use strict";

  var SCENES = {
    arrival: {
      id: "arrival",
      eyebrow: "LAS OLAS RIVERWALK · 301 SW 1ST AVE",
      title: "Society Las Olas",
      body: "Fort Lauderdale's flagship social residence tower along the New River. Arrive beneath the illuminated porte-coch\u00e8re and step into resort-level living\u2014currently offering up to 3 months free on select residences.",
      poster: "assets/media/arrival-poster.jpg",
      video: "assets/media/arrival-loop.mp4",
      defaultPanX: 0.67,
      actions: [
        { label: "Explore Pool Deck", goto: "pool" },
        { label: "Co-Working & Fitness", goto: "coworking" },
        { label: "Tour Corner Residence", goto: "residence" }
      ],
      hotspots: [
        { id: "arrival-lobby", x: 0.73, y: 0.63, label: "Grand Lobby & Residences", goto: "residence" },
        { id: "arrival-pool", x: 0.36, y: 0.45, label: "Resort Pool Deck", goto: "pool" },
        { id: "arrival-coworking", x: 0.52, y: 0.57, label: "Co-Working & Fitness", goto: "coworking" },
        {
          id: "arrival-valet", x: 0.48, y: 0.76, label: "Valet & Riverwalk",
          eyebrow: "ARRIVAL COURT · 301 SW 1ST AVE",
          title: "Porte-Coch\u00e8re & Riverwalk",
          body: "Steps from Las Olas Boulevard's dining, galleries, and the Fort Lauderdale Riverwalk. Covered valet arrival, resident garage access, and 24/7 concierge reception welcome you home.",
          actions: [{ label: "Schedule Private Tour", tour: true }, { label: "Enter Grand Lobby", goto: "residence" }]
        }
      ]
    },
    pool: {
      id: "pool",
      eyebrow: "ELEVATED AMENITY DECK · GOLDEN HOUR",
      title: "Resort Pool Deck & Social Club",
      body: "An elevated tropical sanctuary overlooking downtown Fort Lauderdale and the New River\u2014built for morning laps, shaded cabana afternoons, and sunset cocktails at the outdoor bar.",
      poster: "assets/media/pool-poster.jpg",
      video: "assets/media/pool-loop.mp4",
      defaultPanX: 0.54,
      actions: [
        { label: "Co-Working & Fitness", goto: "coworking" },
        { label: "Corner Sky Residence", goto: "residence" }
      ],
      hotspots: [
        {
          id: "pool-water", x: 0.38, y: 0.73, label: "Infinity Pool",
          eyebrow: "RESORT DECK · NEW RIVER OVERLOOK",
          title: "Infinity-Edge Pool",
          body: "Heated saltwater horizon pool framed by royal palms and uninterrupted views across downtown Fort Lauderdale's skyline and the winding New River.",
          actions: [{ label: "Visit Grill & Bar", focus: "pool-bar" }, { label: "Tour Residences", goto: "residence" }]
        },
        {
          id: "pool-cabanas", x: 0.50, y: 0.49, label: "Private Cabanas",
          eyebrow: "SUN DECK · LOUNGE",
          title: "Linen Cabanas & Yoga Lawn",
          body: "Draped poolside cabanas, sun-shelf loungers, and an adjoining yoga lawn with outdoor theater screenings and weekly resident social programming.",
          actions: [{ label: "Visit Grill & Bar", focus: "pool-bar" }, { label: "Schedule Private Tour", tour: true }]
        },
        {
          id: "pool-bar", x: 0.79, y: 0.55, label: "Outdoor Bar & Grill",
          eyebrow: "SOCIAL CLUB · GRILL TERRACE",
          title: "Grill Terrace & Outdoor Bar",
          body: "Shaded limestone bar, summer grilling stations, and curated resident evenings where neighbors actually meet over craft cocktails at golden hour.",
          actions: [{ label: "Explore Co-Working & Fitness", goto: "coworking" }, { label: "Schedule Private Tour", tour: true }]
        },
        {
          id: "pool-skyline", x: 0.18, y: 0.34, label: "Downtown Skyline",
          eyebrow: "FORT LAUDERDALE WATERFRONT",
          title: "Riverwalk & Skyline Vista",
          body: "Positioned directly along the New River corridor\u2014minutes from Brightline Fort Lauderdale, Las Olas dining, and Fort Lauderdale Beach.",
          actions: [{ label: "Tour Corner Residence", goto: "residence" }]
        }
      ]
    },
    coworking: {
      id: "coworking",
      eyebrow: "WELLNESS & WORK · DOUBLE-HEIGHT PODIUM",
      title: "Co-Working Hub & Sky Fitness",
      body: "Seamless rhythm between deep focus and peak training. Start with an espresso at the travertine bar, collaborate across sunlit oak tables, then step through steel-framed glass into the sky fitness club.",
      poster: "assets/media/coworking-poster.jpg",
      video: "assets/media/coworking-loop.mp4",
      defaultPanX: 0.48,
      actions: [
        { label: "Tour Corner Residence", goto: "residence" },
        { label: "Resort Pool Deck", goto: "pool" }
      ],
      hotspots: [
        {
          id: "cw-espresso", x: 0.22, y: 0.52, label: "Espresso Bar",
          eyebrow: "SOCIAL LOUNGE · MORNING RITUAL",
          title: "Travertine Espresso Bar",
          body: "Barista-style coffee lounge and resident social hub designed for effortless morning starts, casual meetings, and neighborhood connection.",
          actions: [{ label: "Inspect Sky Fitness", focus: "cw-cardio" }, { label: "Tour Corner Residence", goto: "residence" }]
        },
        {
          id: "cw-tables", x: 0.41, y: 0.61, label: "Co-Working Hub",
          eyebrow: "REMOTE WORK · HIGH-SPEED FIBER",
          title: "Sunlit Co-Working Lounge",
          body: "Warm white-oak communal tables, private focus booths, and building-wide pre-installed high-speed Wi-Fi tailored for founders and remote executives.",
          actions: [{ label: "Inspect Sky Fitness", focus: "cw-cardio" }, { label: "Schedule Private Tour", tour: true }]
        },
        {
          id: "cw-cardio", x: 0.68, y: 0.57, label: "Skyline Cardio",
          eyebrow: "FITNESS CLUB · GLASS STUDIO",
          title: "Skyline Run & Cardio Wall",
          body: "Commercial-grade treadmills and endurance equipment set behind floor-to-ceiling black-steel glass overlooking palm-lined downtown Fort Lauderdale.",
          actions: [{ label: "Strength Studio", focus: "cw-strength" }, { label: "Tour Corner Residence", goto: "residence" }]
        },
        {
          id: "cw-strength", x: 0.89, y: 0.64, label: "Strength Studio",
          eyebrow: "TRAINING & CLASSES",
          title: "Strength & Conditioning",
          body: "Free weights, kettlebells, functional turf, and daily instructor-led community fitness classes included with your residence.",
          actions: [{ label: "Tour Corner Residence", goto: "residence" }, { label: "Schedule Private Tour", tour: true }]
        }
      ]
    },
    residence: {
      id: "residence",
      eyebrow: "HIGH-FLOOR CORNER SUITE · NEW RIVER & ATLANTIC",
      title: "Corner Sky-View Residence",
      body: "Wraparound floor-to-ceiling glass framing downtown Fort Lauderdale, the New River, and the Atlantic horizon\u2014finished with veined quartz waterfall counters, wood-grain tile, and smart home entry.",
      poster: "assets/media/residence-poster.jpg",
      video: "assets/media/residence-loop.mp4",
      defaultPanX: 0.52,
      showResidenceControls: true,
      actions: [
        { label: "Schedule Private Tour", tour: true },
        { label: "Resort Pool Deck", goto: "pool" }
      ],
      hotspots: [
        {
          id: "res-kitchen", x: 0.18, y: 0.42, label: "Chef's Quartz Island",
          eyebrow: "RESIDENCE FINISHES · KITCHEN",
          title: "Quartz & Custom Cabinetry",
          body: "Veined quartz waterfall countertops, sleek custom millwork cabinetry, integrated stainless steel appliances, and warm under-cabinet architectural lighting.",
          actions: [{ label: "Step to Sky Balcony", focus: "res-balcony" }, { label: "Schedule Private Tour", tour: true }]
        },
        {
          id: "res-living", x: 0.55, y: 0.68, label: "Corner Living Salon",
          eyebrow: "INTERIOR ARCHITECTURE",
          title: "Sunlit Living & Smart Home",
          body: "Wood-grain tile throughout, fully built-out closets, backlit vanity mirrors with deep drawers, and smart door locks, thermostats, and Wi-Fi pre-installed.",
          actions: [{ label: "Schedule Private Tour", tour: true }]
        },
        {
          id: "res-views", x: 0.58, y: 0.44, label: "New River Panorama",
          eyebrow: "FLOOR-TO-CEILING GLASS",
          title: "City & Waterfront Views",
          body: "Impact-rated floor-to-ceiling glazing captures Fort Lauderdale's yacht-lined New River, Las Olas skyline, and golden-hour sunsets every evening.",
          actions: [{ label: "Schedule Private Tour", tour: true }]
        },
        {
          id: "res-balcony", x: 0.87, y: 0.62, label: "Private Sky Balcony",
          eyebrow: "INDOOR-OUTDOOR LIVING",
          title: "Private Glass-Railed Terrace",
          body: "Expansive private balcony opening directly from the living salon\u2014crafted for morning espresso over the Atlantic breeze and sunset gatherings.",
          actions: [{ label: "Schedule Private Tour", tour: true }, { label: "Return to Pool Deck", goto: "pool" }]
        }
      ]
    }
  };

  var FLOORPLANS = [
    { id: "jr1", label: "Jr 1 Bed", meta: "Studio · 1 Bath · Starting at $2,825/mo · Up to 3 Months Free on select 15-mo leases", selectVal: "Jr 1 Bedroom (from $2,825)" },
    { id: "1br", label: "1 Bed", meta: "1 Bed · 1 Bath · Starting at $2,850/mo · Floor-to-ceiling glass & private balcony", selectVal: "1 Bedroom (from $2,850)" },
    { id: "2br", label: "2 Bed", meta: "2 Bed · 2 Bath · Starting at $3,950/mo · Corner exposures & quartz island", selectVal: "2 Bedroom (from $3,950)" },
    { id: "2den", label: "2 Bed + Den", meta: "2 Bed · 3 Bath + Den · Starting at $4,910/mo · Dedicated executive study", selectVal: "2 Bedroom + Den (from $4,910)" },
    { id: "3br", label: "3 Bed", meta: "3 Bed · 3 Bath · Starting at $5,100/mo · Panoramic skyline & New River views", selectVal: "3 Bedroom (from $5,100)" },
    { id: "ph", label: "Penthouse Loft", meta: "2 & 3 Bed Penthouse Lofts · Private inquiry · Top-floor double-height exposures", selectVal: "Penthouse Loft" }
  ];

  var stage = document.getElementById("stage");
  var frame = document.getElementById("frame");
  var screen = document.getElementById("screen");
  var layer = document.getElementById("layer");
  var backBtn = document.getElementById("back");
  var navButtons = Array.prototype.slice.call(document.querySelectorAll("#room-nav .nav-link"));
  var caption = document.getElementById("caption");
  var capEyebrow = document.getElementById("cap-eyebrow");
  var capTitle = document.getElementById("cap-title");
  var capBody = document.getElementById("cap-body");
  var capActions = document.getElementById("cap-actions");
  var resControls = document.getElementById("residence-controls");
  var fpTabsEl = document.getElementById("fp-tabs");
  var fpMetaEl = document.getElementById("fp-meta");
  var finishButtons = Array.prototype.slice.call(document.querySelectorAll("#finish-tabs .editorial-tab"));
  var guide = document.getElementById("guide");
  var markBtn = document.getElementById("mark");
  var directory = document.getElementById("directory");
  var tourModal = document.getElementById("tour-modal");
  var tourForm = document.getElementById("tour-form");
  var tourFeedback = document.getElementById("tour-feedback");
  var tourFpSelect = document.getElementById("tour-fp-select");

  var currentSceneId = "arrival";
  var activeFloorplanId = "2br";
  var panX = 0.67;
  var targetPanX = 0.67;
  var mouseOffsetX = 0;
  var mouseOffsetY = 0;
  var isDragging = false;
  var dragStartX = 0;
  var dragStartPanX = 0.5;
  var interacted = false;

  function dismissGuide() {
    if (!interacted) {
      interacted = true;
      guide.classList.add("is-hidden");
    }
  }

  function updateFrameTransform() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var fw = frame.offsetWidth;
    var fh = frame.offsetHeight;
    var overflowX = Math.max(0, fw - vw);
    var overflowY = Math.max(0, fh - vh);

    panX += (targetPanX - panX) * 0.1;

    var tx = 0;
    var ty = 0;
    if (overflowX > 4) {
      tx = (0.5 - panX) * overflowX;
    } else {
      tx = mouseOffsetX * -14;
      ty = mouseOffsetY * -8;
    }
    if (overflowY > 4 && overflowX <= 4) {
      ty = Math.max(-overflowY * 0.35, Math.min(overflowY * 0.35, mouseOffsetY * -14));
    }

    frame.style.transform = "translate3d(calc(-50% + " + tx.toFixed(2) + "px), calc(-50% + " + ty.toFixed(2) + "px), 0)";
    requestAnimationFrame(updateFrameTransform);
  }

  function buildMediaLayer(scene) {
    var wrap = document.createElement("div");
    wrap.className = "media-layer";
    wrap.dataset.scene = scene.id;

    var img = document.createElement("img");
    img.src = scene.poster;
    img.alt = scene.title;
    img.decoding = "async";

    var vid = document.createElement("video");
    vid.src = scene.video;
    vid.poster = scene.poster;
    vid.autoplay = true;
    vid.muted = true;
    vid.defaultMuted = true;
    vid.loop = true;
    vid.playsInline = true;
    vid.setAttribute("autoplay", "");
    vid.setAttribute("muted", "");
    vid.setAttribute("loop", "");
    vid.setAttribute("playsinline", "");
    vid.setAttribute("webkit-playsinline", "");
    vid.preload = "auto";

    wrap.appendChild(img);
    wrap.appendChild(vid);
    return { wrap: wrap, vid: vid };
  }

  function waitFirstFrame(vid) {
    return new Promise(function (resolve) {
      var done = false;
      function finish() {
        if (done) return;
        done = true;
        resolve();
      }
      var timer = setTimeout(finish, 900);
      function onReady() {
        clearTimeout(timer);
        if (typeof vid.requestVideoFrameCallback === "function") {
          vid.requestVideoFrameCallback(function () { finish(); });
        } else {
          requestAnimationFrame(function () { finish(); });
        }
      }
      if (vid.readyState >= 2) {
        onReady();
      } else {
        vid.addEventListener("loadeddata", onReady, { once: true });
        vid.addEventListener("canplay", onReady, { once: true });
      }
      var p = vid.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () {});
      }
    });
  }

  function renderCaption(data, isResidence) {
    caption.classList.add("is-updating");
    setTimeout(function () {
      capEyebrow.textContent = data.eyebrow || "";
      capTitle.textContent = data.title || "";
      capBody.textContent = data.body || "";
      resControls.hidden = !isResidence;

      capActions.innerHTML = "";
      (data.actions || []).forEach(function (act) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cap-link";
        btn.textContent = act.label;
        btn.addEventListener("click", function () {
          dismissGuide();
          if (act.goto) goToScene(act.goto);
          else if (act.tour) openTourModal();
          else if (act.focus) focusHotspotById(act.focus);
        });
        capActions.appendChild(btn);
      });

      caption.classList.remove("is-updating");
    }, 150);
  }

  function focusHotspotById(hotspotId) {
    var scene = SCENES[currentSceneId];
    if (!scene) return;
    var hs = scene.hotspots.find(function (h) { return h.id === hotspotId; });
    if (!hs) return;
    targetPanX = Math.max(0.12, Math.min(0.88, hs.x));
    Array.prototype.slice.call(layer.querySelectorAll(".hotspot")).forEach(function (el) {
      el.classList.toggle("is-active", el.dataset.id === hotspotId);
    });
    if (hs.goto) {
      goToScene(hs.goto);
    } else {
      renderCaption(hs, Boolean(scene.showResidenceControls));
    }
  }

  function renderHotspots(scene) {
    layer.innerHTML = "";
    scene.hotspots.forEach(function (hs) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hotspot";
      btn.dataset.id = hs.id;
      btn.style.left = (hs.x * 100) + "%";
      btn.style.top = (hs.y * 100) + "%";
      btn.setAttribute("aria-label", hs.label);

      var pip = document.createElement("span");
      pip.className = "hotspot-pip";
      var lbl = document.createElement("span");
      lbl.className = "hotspot-label";
      lbl.textContent = hs.label;

      btn.appendChild(pip);
      btn.appendChild(lbl);

      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        dismissGuide();
        focusHotspotById(hs.id);
      });

      layer.appendChild(btn);
    });
  }

  function goToScene(sceneId, immediate) {
    var scene = SCENES[sceneId];
    if (!scene) return;
    currentSceneId = sceneId;
    stage.dataset.scene = sceneId;
    backBtn.hidden = sceneId === "arrival";
    targetPanX = scene.defaultPanX;
    if (immediate) panX = scene.defaultPanX;

    navButtons.forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.goto === sceneId);
    });

    var outgoing = Array.prototype.slice.call(screen.querySelectorAll(".media-layer"));
    var built = buildMediaLayer(scene);
    var wrap = built.wrap;
    var vid = built.vid;
    screen.appendChild(wrap);

    renderHotspots(scene);
    renderCaption(scene, Boolean(scene.showResidenceControls));

    if (immediate) {
      wrap.classList.add("is-visible");
      var playP = vid.play();
      if (playP && typeof playP.catch === "function") playP.catch(function () {});
      outgoing.forEach(function (el) { el.remove(); });
      return;
    }

    waitFirstFrame(vid).then(function () {
      requestAnimationFrame(function () {
        wrap.classList.add("is-visible");
      });
      setTimeout(function () {
        outgoing.forEach(function (el) {
          var oldVid = el.querySelector("video");
          if (oldVid) {
            oldVid.pause();
            oldVid.removeAttribute("src");
            oldVid.load();
          }
          el.remove();
        });
      }, 500);
    });
  }

  function renderFloorplanTabs() {
    fpTabsEl.innerHTML = "";
    FLOORPLANS.forEach(function (fp) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "editorial-tab" + (fp.id === activeFloorplanId ? " is-active" : "");
      btn.textContent = fp.label;
      btn.addEventListener("click", function () {
        dismissGuide();
        activeFloorplanId = fp.id;
        Array.prototype.slice.call(fpTabsEl.querySelectorAll(".editorial-tab")).forEach(function (b, idx) {
          b.classList.toggle("is-active", FLOORPLANS[idx].id === fp.id);
        });
        fpMetaEl.textContent = fp.meta;
        if (tourFpSelect) tourFpSelect.value = fp.selectVal;
      });
      fpTabsEl.appendChild(btn);
    });
    var current = FLOORPLANS.find(function (f) { return f.id === activeFloorplanId; }) || FLOORPLANS[0];
    fpMetaEl.textContent = current.meta;
  }

  function openTourModal() {
    tourFeedback.hidden = true;
    if (typeof tourModal.showModal === "function") tourModal.showModal();
  }

  backBtn.addEventListener("click", function () {
    dismissGuide();
    goToScene("arrival");
  });

  navButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      dismissGuide();
      goToScene(btn.dataset.goto);
    });
  });

  finishButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      dismissGuide();
      stage.dataset.finish = btn.dataset.finish;
      finishButtons.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
    });
  });

  document.getElementById("open-tour-top").addEventListener("click", function () {
    dismissGuide();
    openTourModal();
  });

  markBtn.addEventListener("click", function () {
    dismissGuide();
    if (typeof directory.showModal === "function") directory.showModal();
  });

  document.querySelector("[data-close-dialog]").addEventListener("click", function () { directory.close(); });
  document.querySelector("[data-close-tour]").addEventListener("click", function () { tourModal.close(); });

  Array.prototype.slice.call(directory.querySelectorAll("[data-goto]")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      directory.close();
      goToScene(btn.dataset.goto);
    });
  });

  [directory, tourModal].forEach(function (dlg) {
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) dlg.close();
    });
  });

  tourForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var fd = new FormData(tourForm);
    var name = String(fd.get("name") || "").trim();
    var email = String(fd.get("email") || "").trim();
    var fp = String(fd.get("floorplan") || "");
    var format = String(fd.get("format") || "");
    if (!name || !email) {
      tourFeedback.textContent = "Please enter your name and email so the leasing team can confirm your private tour.";
      tourFeedback.hidden = false;
      return;
    }
    tourFeedback.textContent = "Thank you, " + name + ". Your " + format.toLowerCase() + " request for a " + fp + " at Society Las Olas has been noted \u2014 our leasing gallery at 140 SW 2nd St will follow up at " + email + ", or reach us immediately at 954.280.8449.";
    tourFeedback.hidden = false;
  });

  stage.addEventListener("pointerdown", function (e) {
    if (e.target.closest("button, a, dialog, #caption, #topbar")) return;
    isDragging = true;
    dragStartX = e.clientX;
    dragStartPanX = targetPanX;
    dismissGuide();
  });

  window.addEventListener("pointermove", function (e) {
    var nx = (e.clientX / window.innerWidth) * 2 - 1;
    var ny = (e.clientY / window.innerHeight) * 2 - 1;
    mouseOffsetX = nx;
    mouseOffsetY = ny;

    if (!isDragging) return;
    var dx = e.clientX - dragStartX;
    var sensitivity = Math.max(window.innerWidth * 0.9, 320);
    targetPanX = Math.max(0.05, Math.min(0.95, dragStartPanX - dx / sensitivity));
  });

  window.addEventListener("pointerup", function () { isDragging = false; });

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && currentSceneId !== "arrival" && !directory.open && !tourModal.open) {
      goToScene("arrival");
    }
  });

  renderFloorplanTabs();
  goToScene("arrival", true);
  requestAnimationFrame(updateFrameTransform);

  setTimeout(function () {
    ["pool", "coworking", "residence"].forEach(function (id) {
      var img = new Image();
      img.src = SCENES[id].poster;
    });
  }, 1200);
})();