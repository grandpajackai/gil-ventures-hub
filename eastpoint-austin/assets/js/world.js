(function () {
  var PLATE_RATIO = 16 / 9;

  var RESIDENCE_PLANS = {
    Studio: {
      label: "Studio",
      detail: "Open-concept East Austin studio with quartz or granite countertops, stainless steel appliances, smart entry, smart thermostat, and spacious walk-in closet."
    },
    "One-Bedroom": {
      label: "One-Bedroom",
      detail: "Sunlit one-bedroom residence featuring designer fixtures, undermounted sinks, ceiling fans, smart outlets, and deep soaking bathtub or stand-up shower."
    },
    "Two-Bedroom": {
      label: "Two-Bedroom",
      detail: "Expansive corner two-bedroom layout with double vanity sinks in select residences, walk-in closets, stainless steel kitchen suite, and East Austin skyline light."
    },
    "Live-Work": {
      label: "Live-Work",
      detail: "Flexible East Austin live-work residence built for founders and creatives, pairing private residential finishes with a dedicated studio-ready footprint."
    }
  };

  var FINISH_PALETTES = {
    quartz: {
      label: "Quartz & Walnut",
      note: "Honed white quartz counters, warm walnut cabinetry, stainless steel appliances, and brushed brass designer fixtures."
    },
    granite: {
      label: "Granite & Brass",
      note: "Architectural granite surfaces, undermounted sinks, matte black hardware, and smart thermostat & entry controls."
    }
  };

  var SCENES = {
    arrival: {
      id: "arrival",
      eyebrow: "760 Airport Boulevard · East Austin",
      title: "Eastpoint",
      copy: "Warm Austin limestone, blackened steel, and floor-to-ceiling glass moments from East Sixth Street, Govalle Park, and Lady Bird Lake.",
      poster: "assets/media/arrival.jpg",
      video: "assets/media/arrival.mp4",
      initialFocusX: 0.45,
      doors: [
        { target: "lounge", label: "Coffee Lounge", left: 4.5, top: 50, width: 15, height: 30 },
        { target: "residence", label: "Skyline Residence", left: 37, top: 40, width: 14.5, height: 41 },
        { target: "pool", label: "Courtyard Pool", left: 58, top: 52, width: 12.5, height: 29 }
      ]
    },
    pool: {
      id: "pool",
      eyebrow: "Resort Courtyard · Outdoor Living",
      title: "Two Pools & Cabana Deck",
      copy: "Two resort-style pools bordered by pale Texas limestone, shaded timber cabanas, an outdoor fire pit, grilling stations, two pavilions, and a resident pickleball court.",
      poster: "assets/media/pool.jpg",
      video: "assets/media/pool.mp4",
      initialFocusX: 0.52,
      stations: [
        { id: "pools", name: "Resort Pools", x: 0.25, y: 0.62, eyebrow: "Water & Sundeck", title: "Two Resort-Style Pools", copy: "Dual turquoise pools framed by native Texas agave, wide limestone sundecks, and uninterrupted golden-hour views toward the downtown Austin skyline." },
        { id: "cabanas", name: "Private Cabanas", x: 0.58, y: 0.44, eyebrow: "Shaded Retreats", title: "Timber Cabanas & Pavilions", copy: "Draped linen cabanas, two architectural outdoor pavilions, and chef grilling stations designed for relaxed East Austin afternoons." },
        { id: "firepit", name: "Fire Pit & Court", x: 0.76, y: 0.66, eyebrow: "Evening Gathering", title: "Fire Pits, Pickleball & Pet Park", copy: "Gather around the stone fire pit at dusk, play on the community pickleball court, or unwind with pets at the expansive onsite dog park." }
      ]
    },
    lounge: {
      id: "lounge",
      eyebrow: "Resident Club · Productivity",
      title: "Coffee Lounge & Co-Working",
      copy: "An industrial-luxury East Austin business lounge with a travertine espresso bar, communal walnut tables, private work studios, and a two-story fitness & yoga center.",
      poster: "assets/media/lounge.jpg",
      video: "assets/media/lounge.mp4",
      initialFocusX: 0.48,
      stations: [
        { id: "espresso", name: "Espresso Bar", x: 0.14, y: 0.52, eyebrow: "Morning Ritual", title: "Honed Travertine Coffee Bar", copy: "Start the morning steps from home with fresh espresso bathed in warm East Austin light through floor-to-ceiling blackened steel windows." },
        { id: "cowork", name: "Co-Working Club", x: 0.52, y: 0.54, eyebrow: "Executive Business Lounge", title: "Communal Co-Working Table", copy: "High-speed connectivity and architectural seating tailored for Austin founders, remote professionals, and students near downtown and Tesla Giga." },
        { id: "studios", name: "Work Studios & Fitness", x: 0.76, y: 0.44, eyebrow: "Focus & Wellness", title: "Private Studios & Yoga Loft", copy: "Enclosed glass work studios for quiet calls, paired with Eastpoint's state-of-the-art fitness center and second-floor private yoga studio." }
      ]
    },
    residence: {
      id: "residence",
      eyebrow: "Corner Collection · Smart Living",
      title: "Skyline Corner Residence",
      copy: "Studio, one-bedroom, two-bedroom, and live-work homes crafted with quartz or granite countertops, stainless steel appliances, and integrated smart-home controls.",
      poster: "assets/media/residence.jpg",
      video: "assets/media/residence.mp4",
      initialFocusX: 0.48,
      stations: [
        { id: "kitchen", name: "Chef's Kitchen", x: 0.22, y: 0.37, eyebrow: "Culinary Finishes", title: "Quartz Island & Stainless Suite", copy: "Quartz or granite countertops, stainless steel appliances, undermounted sinks, and warm brass designer fixtures in an open-concept layout." },
        { id: "skyline", name: "Corner Skyline View", x: 0.56, y: 0.33, eyebrow: "Smart Home Standard", title: "East Austin Sunset Glass", copy: "Floor-to-ceiling corner glass overlooking East Austin and the downtown skyline, complete with ceiling fans, smart thermostats, smart outlets, and smart entry." },
        { id: "suite", name: "Primary Suite", x: 0.80, y: 0.64, eyebrow: "Private Retreat", title: "Walk-In Closets & Spa Bath", copy: "Generous walk-in closets, deep soaking bathtubs, stand-up showers, and double vanity sinks available in select Eastpoint residences." }
      ]
    }
  };

  var stage = document.getElementById("stage");
  var frame = document.getElementById("frame");
  var screenEl = document.getElementById("screen");
  var layerEl = document.getElementById("layer");
  var captionEl = document.getElementById("caption");
  var backBtn = document.getElementById("back");
  var guideEl = document.getElementById("guide");
  var markBtn = document.getElementById("mark");
  var directoryDialog = document.getElementById("directory-dialog");
  var tourDialog = document.getElementById("tour-dialog");
  var tourForm = document.getElementById("tour-form");
  var tourConfirm = document.getElementById("tour-confirm");
  var tourConfirmDetail = document.getElementById("tour-confirm-detail");
  var tourPlanSelect = document.getElementById("tour-plan");

  var currentSceneId = "arrival";
  var activeStationId = null;
  var selectedPlan = "One-Bedroom";
  var selectedFinish = "quartz";
  var hasInteracted = false;

  var panX = 0.5;
  var targetPanX = 0.5;
  var frameWidth = 1440;
  var frameHeight = 900;
  var isDragging = false;
  var dragStartX = 0;
  var dragStartPan = 0.5;
  var dragMoved = false;

  function isMobileViewport() {
    return window.innerWidth <= 768;
  }

  function clampPan(val) {
    return Math.max(0, Math.min(1, val));
  }

  function applyCameraTransform() {
    var vw = window.innerWidth;
    var maxOffset = Math.max(0, (frameWidth - vw) / 2);
    var offsetX = (0.5 - panX) * 2 * maxOffset;
    frame.style.transform = "translate3d(calc(-50% + " + offsetX.toFixed(1) + "px), -50%, 0)";
  }

  function layoutFrame() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    if (vw / vh < PLATE_RATIO) {
      frameHeight = vh;
      frameWidth = Math.max(vw, vh * PLATE_RATIO);
    } else {
      frameWidth = vw * 1.05;
      frameHeight = frameWidth / PLATE_RATIO;
      if (frameHeight < vh) {
        frameHeight = vh;
        frameWidth = frameHeight * PLATE_RATIO;
      }
    }
    frame.style.width = Math.round(frameWidth) + "px";
    frame.style.height = Math.round(frameHeight) + "px";
    applyCameraTransform();
  }

  function tickCamera() {
    var diff = targetPanX - panX;
    if (Math.abs(diff) > 0.0008) {
      panX += diff * 0.1;
      applyCameraTransform();
    } else if (panX !== targetPanX) {
      panX = targetPanX;
      applyCameraTransform();
    }
    requestAnimationFrame(tickCamera);
  }

  function dismissGuide() {
    if (!hasInteracted) {
      hasInteracted = true;
      guideEl.classList.add("faded");
    }
  }

  function mountSceneMedia(scene) {
    var oldChildren = Array.prototype.slice.call(screenEl.children);

    var poster = document.createElement("img");
    poster.className = "plate-media";
    poster.src = scene.poster;
    poster.alt = scene.title;
    poster.style.zIndex = "1";

    var video = document.createElement("video");
    video.className = "plate-media";
    video.src = scene.video;
    video.poster = scene.poster;
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("autoplay", "");
    video.setAttribute("loop", "");
    video.preload = "auto";
    video.style.zIndex = "2";
    video.style.opacity = "0";
    video.style.transition = "opacity 0.25s ease";

    screenEl.appendChild(poster);
    screenEl.appendChild(video);

    var cleaned = false;
    function finishSwap() {
      if (cleaned) return;
      cleaned = true;
      video.style.opacity = "1";
      requestAnimationFrame(function () {
        oldChildren.forEach(function (el) {
          if (el.parentNode === screenEl) {
            if (el.tagName === "VIDEO") el.pause();
            screenEl.removeChild(el);
          }
        });
      });
    }

    if (typeof video.requestVideoFrameCallback === "function") {
      video.requestVideoFrameCallback(function () { finishSwap(); });
    }
    video.addEventListener("loadeddata", function () { requestAnimationFrame(finishSwap); }, { once: true });
    video.addEventListener("playing", function () { requestAnimationFrame(finishSwap); }, { once: true });
    setTimeout(finishSwap, 450);

    var p = video.play();
    if (p && typeof p.catch === "function") p.catch(function () { finishSwap(); });
  }

  function renderHotspots(scene) {
    layerEl.innerHTML = "";
    if (scene.doors) {
      scene.doors.forEach(function (door) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "door-target";
        btn.dataset.target = door.target;
        btn.style.left = door.left + "%";
        btn.style.top = door.top + "%";
        btn.style.width = door.width + "%";
        btn.style.height = door.height + "%";
        btn.setAttribute("aria-label", "Enter " + door.label);
        btn.innerHTML = '<span class="door-label">' + door.label + "</span>";
        btn.addEventListener("click", function () {
          if (dragMoved) return;
          dismissGuide();
          enterScene(door.target);
        });
        layerEl.appendChild(btn);
      });
    }
    if (scene.stations) {
      scene.stations.forEach(function (st) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "station-dot" + (activeStationId === st.id ? " active" : "");
        btn.dataset.station = st.id;
        btn.style.left = (st.x * 100) + "%";
        btn.style.top = (st.y * 100) + "%";
        btn.innerHTML = '<span class="station-ring" aria-hidden="true"></span><span class="station-name">' + st.name + "</span>";
        btn.addEventListener("click", function () {
          if (dragMoved) return;
          dismissGuide();
          activeStationId = st.id;
          targetPanX = clampPan(st.x);
          renderHotspots(scene);
          renderCaption(scene);
        });
        layerEl.appendChild(btn);
      });
    }
  }

  function renderCaption(scene) {
    var activeStation = null;
    if (scene.stations && activeStationId) {
      activeStation = scene.stations.find(function (s) { return s.id === activeStationId; }) || null;
    }
    var eyebrow = activeStation ? activeStation.eyebrow : scene.eyebrow;
    var title = activeStation ? activeStation.title : scene.title;
    var copy = activeStation ? activeStation.copy : scene.copy;
    var extraHtml = "";

    if (scene.id === "arrival") {
      extraHtml =
        '<div class="caption-links">' +
        '<button type="button" class="text-link" data-jump="pool">Courtyard Pool</button>' +
        '<button type="button" class="text-link" data-jump="lounge">Coffee Lounge</button>' +
        '<button type="button" class="text-link" data-jump="residence">Skyline Residence</button>' +
        "</div>";
    } else if (scene.id === "residence") {
      var planInfo = RESIDENCE_PLANS[selectedPlan];
      var finishInfo = FINISH_PALETTES[selectedFinish];
      var planTabs = Object.keys(RESIDENCE_PLANS).map(function (key) {
        return '<button type="button" class="selector-tab' + (key === selectedPlan ? " active" : "") + '" data-plan="' + key + '">' + key + "</button>";
      }).join("");
      var finishTabs = Object.keys(FINISH_PALETTES).map(function (key) {
        return '<button type="button" class="selector-tab' + (key === selectedFinish ? " active" : "") + '" data-finish="' + key + '">' + FINISH_PALETTES[key].label + "</button>";
      }).join("");
      extraHtml =
        '<div class="residence-controls">' +
        '<div class="selector-row"><span class="selector-label">Floorplan</span>' + planTabs + "</div>" +
        '<div class="selector-row"><span class="selector-label">Finish</span>' + finishTabs + "</div>" +
        '<p class="plan-note">' + planInfo.detail + " " + finishInfo.note + "</p>" +
        "</div>" +
        '<div class="caption-links">' +
        '<button type="button" class="text-link" id="caption-tour-btn">Schedule a Private Tour</button>' +
        '<a href="tel:+17373014909" class="text-link">(737) 301-4909</a>' +
        "</div>";
    } else {
      var nextScene = scene.id === "pool" ? "lounge" : "residence";
      var nextLabel = scene.id === "pool" ? "Continue to Coffee Lounge &rarr;" : "Continue to Skyline Residence &rarr;";
      extraHtml =
        '<div class="caption-links">' +
        '<button type="button" class="text-link" data-jump="' + nextScene + '">' + nextLabel + "</button>" +
        '<button type="button" class="text-link" id="caption-tour-btn">Private Tour</button>' +
        "</div>";
    }

    captionEl.style.animation = "none";
    void captionEl.offsetWidth;
    captionEl.style.animation = "";

    captionEl.innerHTML =
      '<p class="eyebrow">' + eyebrow + "</p>" +
      "<h1>" + title + "</h1>" +
      '<p class="caption-copy">' + copy + "</p>" +
      extraHtml;

    captionEl.querySelectorAll("[data-jump]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        dismissGuide();
        enterScene(btn.dataset.jump);
      });
    });

    captionEl.querySelectorAll("[data-plan]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedPlan = btn.dataset.plan;
        if (tourPlanSelect) tourPlanSelect.value = selectedPlan;
        renderCaption(scene);
      });
    });

    captionEl.querySelectorAll("[data-finish]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedFinish = btn.dataset.finish;
        stage.dataset.finish = selectedFinish;
        renderCaption(scene);
      });
    });

    var tourBtn = captionEl.querySelector("#caption-tour-btn");
    if (tourBtn) {
      tourBtn.addEventListener("click", function () { openTourModal(); });
    }
  }

  function updateDirectoryActive() {
    directoryDialog.querySelectorAll(".directory-item").forEach(function (item) {
      item.classList.toggle("current", item.dataset.goto === currentSceneId);
    });
  }

  function enterScene(sceneId) {
    var scene = SCENES[sceneId] || SCENES.arrival;
    currentSceneId = scene.id;
    activeStationId = null;
    stage.dataset.scene = scene.id;
    stage.dataset.finish = scene.id === "residence" ? selectedFinish : "quartz";
    backBtn.hidden = scene.id === "arrival";
    targetPanX = clampPan(scene.initialFocusX);

    mountSceneMedia(scene);
    renderHotspots(scene);
    renderCaption(scene);
    updateDirectoryActive();
  }

  function openTourModal() {
    if (directoryDialog.open) directoryDialog.close();
    if (tourPlanSelect) tourPlanSelect.value = selectedPlan;
    var dateInput = document.getElementById("tour-date");
    if (dateInput && !dateInput.value) {
      var d = new Date(Date.now() + 86400000 * 2);
      dateInput.value = d.toISOString().slice(0, 10);
    }
    tourForm.hidden = false;
    tourConfirm.hidden = true;
    tourDialog.showModal();
  }

  stage.addEventListener("pointerdown", function (e) {
    if (e.target.closest("dialog") || e.target.closest("#caption") || e.target.closest("#back") || e.target.closest("#top-actions") || e.target.closest("#mark")) {
      return;
    }
    isDragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    dragStartPan = targetPanX;
  });

  window.addEventListener("pointermove", function (e) {
    if (!isDragging) return;
    var dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 6) {
      dragMoved = true;
      dismissGuide();
    }
    var maxOffset = Math.max(1, frameWidth - window.innerWidth);
    targetPanX = clampPan(dragStartPan - dx / maxOffset);
  });

  window.addEventListener("pointerup", function () {
    isDragging = false;
    setTimeout(function () { dragMoved = false; }, 60);
  });

  backBtn.addEventListener("click", function () {
    dismissGuide();
    enterScene("arrival");
  });

  markBtn.addEventListener("click", function () {
    dismissGuide();
    updateDirectoryActive();
    directoryDialog.showModal();
  });

  document.getElementById("open-tour-top").addEventListener("click", function () {
    dismissGuide();
    openTourModal();
  });

  document.getElementById("open-tour-dir").addEventListener("click", function () {
    openTourModal();
  });

  directoryDialog.querySelectorAll("[data-goto]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      directoryDialog.close();
      enterScene(btn.dataset.goto);
    });
  });

  document.querySelectorAll("[data-close-dialog]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var dlg = btn.closest("dialog");
      if (dlg && dlg.open) dlg.close();
    });
  });

  [directoryDialog, tourDialog].forEach(function (dlg) {
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) dlg.close();
    });
  });

  tourForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var fd = new FormData(tourForm);
    var name = fd.get("name");
    var plan = fd.get("plan");
    var date = fd.get("date");
    tourConfirmDetail.textContent = name + " — " + plan + " private tour requested for " + date + " at 760 Airport Boulevard, Austin, TX 78702.";
    tourForm.hidden = true;
    tourConfirm.hidden = false;
  });

  document.getElementById("tour-reset").addEventListener("click", function () {
    tourForm.reset();
    tourForm.hidden = false;
    tourConfirm.hidden = true;
  });

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && currentSceneId !== "arrival" && !directoryDialog.open && !tourDialog.open) {
      enterScene("arrival");
    }
  });

  window.addEventListener("resize", layoutFrame);

  guideEl.textContent = isMobileViewport()
    ? "Drag to look around · Tap a doorway"
    : "Click a doorway to enter";
  layoutFrame();
  enterScene("arrival");
  requestAnimationFrame(tickCamera);
})();
