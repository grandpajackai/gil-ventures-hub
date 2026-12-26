(function () {
  var stage = document.getElementById("stage");
  var frame = document.getElementById("frame");
  var screen = document.getElementById("screen");
  var layer = document.getElementById("layer");
  var titles = document.getElementById("titles");
  var caption = document.getElementById("caption");
  var backBtn = document.getElementById("back");
  var viewAllBtn = document.getElementById("view-all");
  var skipBtn = document.getElementById("skip");
  var guide = document.getElementById("guide");
  var markBtn = document.getElementById("mark");
  var directory = document.getElementById("directory");
  var drawer = document.getElementById("drawer");
  var drawerGrid = document.getElementById("drawer-grid");
  var bookingModal = document.getElementById("booking-modal");
  var bookingForm = document.getElementById("booking-form");
  var bookingConfirm = document.getElementById("booking-confirm");
  var bookingConfirmCopy = document.getElementById("booking-confirm-copy");
  var bookingProgram = document.getElementById("booking-program");

  function isMobile() {
    return window.innerWidth <= 760 && window.innerHeight > window.innerWidth;
  }

  var PROGRAMS = [
    {
      id: "maintenance",
      code: "Program 01",
      name: "Signature Maintenance Detail",
      meta: "pH-Neutral Decon Wash · Cabin Reset · SiO2 Gloss Topper",
      img: "./assets/plates/maintenance.jpg",
      desc: "Two-bucket deionized foam bath, iron & fallout decontamination, wheel-barrel refinement, conditioned leather reset, and hydrophobic spray sealant.",
      selectVal: "Signature Maintenance Detail"
    },
    {
      id: "correction",
      code: "Program 02",
      name: "Multi-Stage Paint Correction",
      meta: "Micron Paint Readings · Dual-Stage Compound & Jewel Polish",
      img: "./assets/plates/correction.jpg",
      desc: "Panel-by-panel clearcoat depth mapping followed by precision rotary and dual-action machine polishing under color-matched inspection lights to remove swirls and haze.",
      selectVal: "Multi-Stage Paint Correction"
    },
    {
      id: "ceramic",
      code: "Program 03",
      name: "9H Ceramic Shield",
      meta: "Multi-Layer SiO2 Bonding · Paint, Glass, Calipers & Trim",
      img: "./assets/plates/ceramic.jpg",
      desc: "Crystalline nano-ceramic coating cured in a dust-controlled bay for deep liquid gloss, UV & South Florida salt-air resistance, and effortless washing.",
      selectVal: "9H Ceramic Shield"
    },
    {
      id: "ppf",
      code: "Program 04",
      name: "Full-Body Stealth PPF",
      meta: "Self-Healing Urethane · Wrapped Edges · Satin or Gloss",
      img: "./assets/plates/ppf.jpg",
      desc: "Optical-grade self-healing paint protection film custom-fitted across high-impact bodywork or full exotic exteriors with seamless tucked edges.",
      selectVal: "Full-Body Stealth PPF"
    },
    {
      id: "fleet",
      code: "Program 05",
      name: "Concierge Fleet Care",
      meta: "Private Garage & Mobile Cadence · Hialeah, Doral & Miami-Dade",
      img: "./assets/plates/fleet.jpg",
      desc: "Dedicated recurring studio or mobile detailing calendar for multi-vehicle residences and executive collections, including annual ceramic inspections.",
      selectVal: "Concierge Fleet Care"
    }
  ];

  var BAY_STATIONS = {
    desktop: [
      {
        id: "correction-bay",
        label: "Paint Correction Bay",
        eyebrow: "Detailing Bay · Station 01",
        title: "Paint Correction Bay",
        meta: "Color-Matched Inspection Lighting · Multi-Stage Machine Refinement",
        desc: "Every exotic clearcoat is measured panel by panel and machine-refined under overhead hexagonal arrays until reflections read like liquid obsidian.",
        program: "Multi-Stage Paint Correction",
        x: 0.16,
        y: 0.50
      },
      {
        id: "ceramic-suite",
        label: "Ceramic & PPF Suite",
        eyebrow: "Detailing Bay · Station 02",
        title: "Ceramic & PPF Suite",
        meta: "9H Nano-Ceramic Bonding · Self-Healing Stealth & Gloss PPF",
        desc: "Climate-stabilized protection bay engineered for multi-layer ceramic curing and seamless wrapped-edge paint protection film installations.",
        program: "9H Ceramic Shield",
        x: 0.57,
        y: 0.50
      },
      {
        id: "delivery-lounge",
        label: "Concierge Delivery Lounge",
        eyebrow: "Detailing Bay · Station 03",
        title: "Concierge Delivery Lounge",
        meta: "Bespoke Leather Care · Private Handover & Espresso Bar",
        desc: "Final cabin conditioning, natural matte leather preservation, and private vehicle reveal under travertine gallery lighting.",
        program: "Concierge Fleet Care",
        x: 0.87,
        y: 0.56
      }
    ],
    mobile: [
      {
        id: "correction-bay",
        label: "Paint Correction Bay",
        eyebrow: "Detailing Bay · Station 01",
        title: "Paint Correction Bay",
        meta: "Multi-Stage Machine Polishing · Inspection Arrays",
        desc: "Panel-by-panel clearcoat refinement removing micro-marring, oxidation, and wash swirls under calibrated studio lighting.",
        program: "Multi-Stage Paint Correction",
        x: 0.28,
        y: 0.48
      },
      {
        id: "ceramic-suite",
        label: "Ceramic & PPF Suite",
        eyebrow: "Detailing Bay · Station 02",
        title: "Ceramic & PPF Suite",
        meta: "9H Ceramic Shield · Wrapped-Edge Stealth PPF",
        desc: "Dust-controlled ceramic bonding and optical-grade self-healing film protection built for South Florida sun and coastal roads.",
        program: "9H Ceramic Shield",
        x: 0.74,
        y: 0.46
      },
      {
        id: "delivery-lounge",
        label: "Concierge Delivery Lounge",
        eyebrow: "Detailing Bay · Station 03",
        title: "Concierge Delivery Lounge",
        meta: "Cabin Leather Reset · Studio & Mobile Handover",
        desc: "Final interior detailing, matte leather conditioning, and white-glove delivery across Hialeah, Doral, and Greater Miami-Dade.",
        program: "Concierge Fleet Care",
        x: 0.50,
        y: 0.68
      }
    ]
  };

  /* Perspective quads measured directly from assets/desktop/folio.jpg (1280x720) & assets/mobile/folio.jpg (720x1280) */
  /* Each quad: [tlx, tly, trx, try, brx, bry, blx, bly] */
  var DESKTOP_QUADS = [
    [246, 368, 404, 344, 418, 578, 262, 602],
    [412, 350, 558, 329, 570, 552, 426, 574],
    [564, 336, 698, 317, 710, 528, 576, 549],
    [706, 324, 832, 307, 842, 506, 716, 526],
    [840, 314, 956, 299, 964, 486, 848, 504]
  ];

  var MOBILE_QUADS = [
    [164, 650, 332, 620, 344, 846, 178, 876],
    [342, 620, 502, 592, 512, 814, 352, 842],
    [512, 592, 666, 566, 676, 784, 522, 810]
  ];

  var currentScene = "exterior";
  var plateW = 1280;
  var plateH = 720;
  var scale = 1;
  var camX = 0;
  var camY = 0;
  var targetCamX = 0;
  var targetCamY = 0;
  var maxPanX = 0;
  var maxPanY = 0;
  var transitionAbort = null;
  var activeStationId = null;
  var seenGuides = {};
  var bayFolioBtn = null;
  var folioCleanup = null;

  function smootherstep(t) {
    var x = Math.max(0, Math.min(1, t));
    return x * x * x * (x * (x * 6 - 15) + 10);
  }

  function computeFrameSize() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var mob = isMobile();
    plateW = mob ? 720 : 1280;
    plateH = mob ? 1280 : 720;
    scale = Math.max(vw / plateW, vh / plateH);
    var fw = plateW * scale;
    var fh = plateH * scale;
    frame.style.width = plateW + "px";
    frame.style.height = plateH + "px";
    maxPanX = Math.max(0, (fw - vw) / 2);
    maxPanY = Math.max(0, (fh - vh) / 2);
    camX = Math.max(-maxPanX, Math.min(maxPanX, camX));
    camY = Math.max(-maxPanY, Math.min(maxPanY, camY));
    targetCamX = Math.max(-maxPanX, Math.min(maxPanX, targetCamX));
    targetCamY = Math.max(-maxPanY, Math.min(maxPanY, targetCamY));
    applyCamera();
  }

  function applyCamera() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var baseX = (vw - plateW * scale) / 2;
    var baseY = (vh - plateH * scale) / 2;
    frame.style.transform =
      "translate3d(" + (baseX + camX).toFixed(2) + "px," + (baseY + camY).toFixed(2) + "px,0) scale(" + scale.toFixed(5) + ")";
  }

  function resetCamera(instant) {
    targetCamX = 0;
    targetCamY = 0;
    if (instant) {
      camX = 0;
      camY = 0;
      applyCamera();
    }
  }

  function focusPlateX(normX) {
    var vw = window.innerWidth;
    var desired = vw / 2 - normX * plateW * scale - (vw - plateW * scale) / 2;
    targetCamX = Math.max(-maxPanX, Math.min(maxPanX, desired));
  }

  /* Camera smoothing loop */
  function cameraTick() {
    camX += (targetCamX - camX) * 0.12;
    camY += (targetCamY - camY) * 0.12;
    if (Math.abs(targetCamX - camX) > 0.08 || Math.abs(targetCamY - camY) > 0.08) {
      applyCamera();
    }
    requestAnimationFrame(cameraTick);
  }
  requestAnimationFrame(cameraTick);

  /* Zero-black-frame video swap: keep outgoing video mounted until incoming paints a frame */
  function mountMedia(opts) {
    var outgoing = Array.from(screen.children);
    var poster = document.createElement("img");
    poster.className = "poster";
    poster.src = opts.poster;
    poster.alt = "";
    screen.appendChild(poster);

    var vid = document.createElement("video");
    vid.muted = true;
    vid.playsInline = true;
    vid.setAttribute("muted", "");
    vid.setAttribute("playsinline", "");
    vid.autoplay = true;
    vid.loop = !!opts.loop;
    vid.preload = "auto";
    vid.src = opts.videoSrc;
    vid.style.opacity = "0";
    vid.style.transition = "opacity 0.22s ease";
    screen.appendChild(vid);

    var cleaned = false;
    function cleanupOutgoing() {
      if (cleaned) return;
      cleaned = true;
      vid.style.opacity = "1";
      setTimeout(function () {
        outgoing.forEach(function (el) {
          if (el.parentNode === screen) screen.removeChild(el);
        });
      }, 240);
    }

    if (typeof vid.requestVideoFrameCallback === "function") {
      vid.requestVideoFrameCallback(cleanupOutgoing);
    } else {
      vid.addEventListener("playing", function () {
        requestAnimationFrame(cleanupOutgoing);
      }, { once: true });
    }
    vid.addEventListener("error", cleanupOutgoing, { once: true });
    setTimeout(cleanupOutgoing, 700);

    if (opts.onEnded) {
      vid.addEventListener("ended", opts.onEnded, { once: true });
    }

    var p = vid.play();
    if (p && typeof p.catch === "function") p.catch(function () {});
    return vid;
  }

  function showGuide(text) {
    if (seenGuides[currentScene]) return;
    seenGuides[currentScene] = true;
    guide.textContent = text;
    guide.hidden = false;
    guide.style.opacity = "1";
  }

  function hideGuide() {
    guide.style.opacity = "0";
    setTimeout(function () { guide.hidden = true; }, 450);
  }

  function showCaption(cfg) {
    caption.innerHTML = "";
    if (cfg.eyebrow) {
      var eb = document.createElement("span");
      eb.className = "eyebrow";
      eb.textContent = cfg.eyebrow;
      caption.appendChild(eb);
    }
    var h2 = document.createElement("h2");
    h2.textContent = cfg.title;
    caption.appendChild(h2);
    if (cfg.meta) {
      var m = document.createElement("span");
      m.className = "meta";
      m.textContent = cfg.meta;
      caption.appendChild(m);
    }
    if (cfg.desc) {
      var d = document.createElement("span");
      d.className = "desc";
      d.textContent = cfg.desc;
      caption.appendChild(d);
    }
    if (cfg.actions && cfg.actions.length) {
      var row = document.createElement("div");
      row.className = "actions";
      cfg.actions.forEach(function (act) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = act.label;
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          act.onClick();
        });
        row.appendChild(btn);
      });
      caption.appendChild(row);
    }
    caption.hidden = false;
  }

  function clearCaption() {
    caption.hidden = true;
    activeStationId = null;
    layer.querySelectorAll(".station.active").forEach(function (el) { el.classList.remove("active"); });
  }

  function removeBayFolioBtn() {
    if (bayFolioBtn && bayFolioBtn.parentNode) {
      bayFolioBtn.parentNode.removeChild(bayFolioBtn);
    }
    bayFolioBtn = null;
  }

  function leaveCurrentScene() {
    if (folioCleanup) {
      folioCleanup();
      folioCleanup = null;
    }
    removeBayFolioBtn();
    clearCaption();
    layer.innerHTML = "";
  }

  function updateDirectoryCurrent(sceneName) {
    directory.querySelectorAll(".dir-nav button").forEach(function (b) {
      b.classList.toggle("current", b.dataset.goto === sceneName);
    });
  }

  function openBooking(programVal) {
    if (programVal && bookingProgram) bookingProgram.value = programVal;
    bookingForm.hidden = false;
    bookingConfirm.hidden = true;
    if (!bookingModal.open) bookingModal.showModal();
  }

  /* ---- SCENE 1: EXTERIOR ARRIVAL ---- */
  function enterExterior() {
    leaveCurrentScene();
    currentScene = "exterior";
    stage.dataset.scene = "exterior";
    updateDirectoryCurrent("exterior");
    computeFrameSize();
    resetCamera(true);
    titles.hidden = false;
    backBtn.hidden = true;
    viewAllBtn.hidden = true;
    skipBtn.hidden = true;

    var mob = isMobile();
    mountMedia({
      poster: mob ? "./assets/mobile/exterior.jpg" : "./assets/desktop/exterior.jpg",
      videoSrc: mob ? "./assets/mobile/exterior-idle.mp4" : "./assets/desktop/exterior-idle.mp4",
      loop: true
    });

    var door = document.createElement("button");
    door.type = "button";
    door.className = "door";
    door.setAttribute("aria-label", "Enter The Detailing Bay");
    door.style.cssText = mob
      ? "left:16%;top:38%;width:68%;height:24%;"
      : "left:60%;top:22%;width:34%;height:42%;";
    door.innerHTML = "<span>Enter Studio Bay</span>";
    door.addEventListener("click", function () { playExteriorToBay(); });
    layer.appendChild(door);

    showGuide("Select the illuminated bay to enter");
  }

  function playExteriorToBay() {
    hideGuide();
    titles.hidden = true;
    if (isMobile()) { enterBay(); return; }
    leaveCurrentScene();
    currentScene = "transition";
    stage.dataset.scene = "transition";
    backBtn.hidden = true;
    viewAllBtn.hidden = true;
    skipBtn.hidden = false;

    var done = false;
    function finish() {
      if (done) return;
      done = true;
      transitionAbort = null;
      skipBtn.hidden = true;
      enterBay();
    }
    transitionAbort = finish;

    mountMedia({
      poster: "./assets/desktop/exterior.jpg",
      videoSrc: "./assets/desktop/exterior-to-bay.mp4",
      loop: false,
      onEnded: finish
    });
    setTimeout(finish, 6600);
  }

  /* ---- SCENE 2: THE DETAILING BAY ---- */
  function enterBay() {
    leaveCurrentScene();
    currentScene = "bay";
    stage.dataset.scene = "bay";
    updateDirectoryCurrent("bay");
    computeFrameSize();
    resetCamera(true);
    titles.hidden = true;
    backBtn.hidden = false;
    backBtn.textContent = "← Outside";
    backBtn.onclick = function () { enterExterior(); };
    viewAllBtn.hidden = true;
    skipBtn.hidden = true;

    var mob = isMobile();
    mountMedia({
      poster: mob ? "./assets/mobile/bay.jpg" : "./assets/desktop/bay.jpg",
      videoSrc: mob ? "./assets/mobile/bay-idle.mp4" : "./assets/desktop/bay-idle.mp4",
      loop: true
    });

    bayFolioBtn = document.createElement("button");
    bayFolioBtn.type = "button";
    bayFolioBtn.className = "bay-folio-link";
    bayFolioBtn.textContent = "Finish & Protection Folio →";
    bayFolioBtn.addEventListener("click", function () { enterFolio(); });
    stage.appendChild(bayFolioBtn);

    var stations = mob ? BAY_STATIONS.mobile : BAY_STATIONS.desktop;
    stations.forEach(function (st) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "station";
      btn.dataset.station = st.id;
      btn.style.left = (st.x * 100) + "%";
      btn.style.top = (st.y * 100) + "%";
      btn.innerHTML = '<span class="dot"></span><span class="slabel">' + st.label + "</span>";
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        hideGuide();
        if (activeStationId === st.id) {
          clearCaption();
          resetCamera(false);
          return;
        }
        activeStationId = st.id;
        layer.querySelectorAll(".station").forEach(function (el) {
          el.classList.toggle("active", el.dataset.station === st.id);
        });
        focusPlateX(st.x);
        showCaption({
          eyebrow: st.eyebrow,
          title: st.title,
          meta: st.meta,
          desc: st.desc,
          actions: [
            { label: "Inspect Finish Folio", onClick: function () { enterFolio(st.program); } },
            { label: "Request Estimate", onClick: function () { openBooking(st.program); } }
          ]
        });
      });
      layer.appendChild(btn);
    });

    layer.onclick = function () {
      if (activeStationId) {
        clearCaption();
        resetCamera(false);
      }
    };

    showGuide("Select a station inside the bay");
  }

  /* ---- MATRIX3D HOMOGRAPHY SOLVER FOR PERSPECTIVE FOLIO PLATES ---- */
  function solveHomography(src, dst) {
    var A = [];
    var b = [];
    for (var i = 0; i < 4; i++) {
      var sx = src[i][0], sy = src[i][1];
      var dx = dst[i][0], dy = dst[i][1];
      A.push([sx, sy, 1, 0, 0, 0, -dx * sx, -dx * sy]);
      b.push(dx);
      A.push([0, 0, 0, sx, sy, 1, -dy * sx, -dy * sy]);
      b.push(dy);
    }
    var n = 8;
    for (var col = 0; col < n; col++) {
      var maxRow = col;
      for (var r = col + 1; r < n; r++) {
        if (Math.abs(A[r][col]) > Math.abs(A[maxRow][col])) maxRow = r;
      }
      var tmp = A[col]; A[col] = A[maxRow]; A[maxRow] = tmp;
      var tb = b[col]; b[col] = b[maxRow]; b[maxRow] = tb;
      var piv = A[col][col] || 1e-12;
      for (var j = col; j < n; j++) A[col][j] /= piv;
      b[col] /= piv;
      for (var row = 0; row < n; row++) {
        if (row === col) continue;
        var f = A[row][col];
        for (var k = col; k < n; k++) A[row][k] -= f * A[col][k];
        b[row] -= f * b[col];
      }
    }
    var h = b;
    return [
      h[0], h[3], 0, h[6],
      h[1], h[4], 0, h[7],
      0,    0,    1, 0,
      h[2], h[5], 0, 1
    ];
  }

  function quadToMatrix3d(q) {
    var src = [[0, 0], [400, 0], [400, 400], [0, 400]];
    var dst = [[q[0], q[1]], [q[2], q[3]], [q[4], q[5]], [q[6], q[7]]];
    var m = solveHomography(src, dst);
    return "matrix3d(" + m.map(function (v) { return v.toFixed(6); }).join(",") + ")";
  }

  function lerpQuad(qA, qB, tPos, tShape) {
    var cAx = (qA[0] + qA[2] + qA[4] + qA[6]) / 4;
    var cAy = (qA[1] + qA[3] + qA[5] + qA[7]) / 4;
    var cBx = (qB[0] + qB[2] + qB[4] + qB[6]) / 4;
    var cBy = (qB[1] + qB[3] + qB[5] + qB[7]) / 4;
    var cx = cAx + (cBx - cAx) * tPos;
    var cy = cAy + (cBy - cAy) * tPos;
    var out = [];
    for (var i = 0; i < 8; i += 2) {
      var oxA = qA[i] - cAx, oyA = qA[i + 1] - cAy;
      var oxB = qB[i] - cBx, oyB = qB[i + 1] - cBy;
      out.push(cx + oxA + (oxB - oxA) * tShape);
      out.push(cy + oyA + (oyB - oyA) * tShape);
    }
    return out;
  }

  /* ---- SCENE 3: FINISH & PROTECTION FOLIO (PERSPECTIVE CRATE LIFT) ---- */
  function enterFolio(initialProgramName) {
    leaveCurrentScene();
    currentScene = "folio";
    stage.dataset.scene = "folio";
    updateDirectoryCurrent("folio");
    computeFrameSize();
    resetCamera(true);
    titles.hidden = true;
    backBtn.hidden = false;
    backBtn.textContent = "← Detailing Bay";
    backBtn.onclick = function () { enterBay(); };
    viewAllBtn.hidden = false;
    skipBtn.hidden = true;

    var mob = isMobile();
    var posterPath = mob ? "./assets/mobile/folio.jpg" : "./assets/desktop/folio.jpg";
    mountMedia({
      poster: posterPath,
      videoSrc: mob ? "./assets/mobile/folio-idle.mp4" : "./assets/desktop/folio-idle.mp4",
      loop: true
    });

    var quads = mob ? MOBILE_QUADS : DESKTOP_QUADS;
    var visibleCount = quads.length;
    var offset = 0;

    var folioStage = document.createElement("div");
    folioStage.className = "folio-stage";
    layer.appendChild(folioStage);

    var dim = document.createElement("div");
    dim.className = "folio-dim";
    folioStage.appendChild(dim);

    /* Front walnut lip occlusion overlay */
    var edge = document.createElement("img");
    edge.className = "shop-edge";
    edge.src = posterPath;
    edge.alt = "";
    edge.style.clipPath = mob
      ? "polygon(22.2% 66.6%, 98.5% 58.8%, 98.5% 66.0%, 22.2% 74.2%)"
      : "polygon(19.0% 78.0%, 80.5% 61.5%, 80.5% 74.5%, 19.0% 95.5%)";
    folioStage.appendChild(edge);

    var bins = [];
    var sleeves = [];
    var animStates = []; // per-slot { prog, target, hovered }
    var liftedProgramIdx = -1;
    var rafId = 0;
    var alive = true;

    function liftedQuad() {
      if (mob) {
        var s = 410;
        var lx = (720 - s) / 2;
        var ly = 220;
        return [lx, ly, lx + s, ly, lx + s, ly + s, lx, ly + s];
      }
      var size = 340;
      var x = 680;
      var y = 112;
      return [x, y, x + size, y, x + size, y + size, x, y + size];
    }

    function progIndexForSlot(slot) {
      return (offset + slot + PROGRAMS.length * 10) % PROGRAMS.length;
    }

    function syncSlotContent() {
      for (var s = 0; s < visibleCount; s++) {
        var pIdx = progIndexForSlot(s);
        var prog = PROGRAMS[pIdx];
        sleeves[s].src = prog.img;
        sleeves[s].alt = prog.name;
        sleeves[s].dataset.programIdx = String(pIdx);
      }
    }

    for (var i = 0; i < visibleCount; i++) {
      var bin = document.createElement("div");
      bin.className = "shop-bin";
      bin.style.transform = quadToMatrix3d(quads[i]);
      folioStage.appendChild(bin);
      bins.push(bin);

      var img = document.createElement("img");
      img.className = "shop-sleeve";
      img.draggable = false;
      folioStage.appendChild(img);
      sleeves.push(img);

      animStates.push({ prog: 0, target: 0, hovered: 0 });
    }
    syncSlotContent();

    function selectProgramByIndex(pIdx) {
      hideGuide();
      /* Ensure pIdx is visible on mobile */
      var slot = -1;
      for (var s = 0; s < visibleCount; s++) {
        if (progIndexForSlot(s) === pIdx) { slot = s; break; }
      }
      if (slot === -1) {
        offset = pIdx;
        syncSlotContent();
        slot = 0;
      }

      /* Toggle off if tapping already-lifted plate */
      if (liftedProgramIdx === pIdx) {
        dismissLifted();
        return;
      }

      /* Mid-lift handoff: previous plate smoothly returns as next rises */
      for (var k = 0; k < visibleCount; k++) {
        animStates[k].target = (k === slot) ? 1 : 0;
      }
      liftedProgramIdx = pIdx;
      dim.classList.add("active");

      var prog = PROGRAMS[pIdx];
      showCaption({
        eyebrow: prog.code + " · Madan Wash & Detail",
        title: prog.name,
        meta: prog.meta,
        desc: prog.desc,
        actions: [
          { label: "Request Estimate", onClick: function () { openBooking(prog.selectVal); } },
          { label: "Return to Tray", onClick: function () { dismissLifted(); } }
        ]
      });
    }

    function dismissLifted() {
      liftedProgramIdx = -1;
      for (var k = 0; k < visibleCount; k++) animStates[k].target = 0;
      dim.classList.remove("active");
      clearCaption();
    }

    dim.addEventListener("click", function () { dismissLifted(); });

    /* Pointer gestures per sleeve: tap / vertical pull to lift, horizontal drag to browse */
    sleeves.forEach(function (el, slotIdx) {
      el.addEventListener("mouseenter", function () { animStates[slotIdx].hovered = 1; });
      el.addEventListener("mouseleave", function () { animStates[slotIdx].hovered = 0; });

      var startX = 0, startY = 0, moved = false;
      el.addEventListener("pointerdown", function (e) {
        startX = e.clientX;
        startY = e.clientY;
        moved = false;
        el.setPointerCapture(e.pointerId);
      });
      el.addEventListener("pointermove", function (e) {
        if (!el.hasPointerCapture(e.pointerId)) return;
        var dx = e.clientX - startX;
        var dy = e.clientY - startY;
        if (Math.hypot(dx, dy) > 10) moved = true;
      });
      el.addEventListener("pointerup", function (e) {
        if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
        var dx = e.clientX - startX;
        var dy = e.clientY - startY;
        var pIdx = Number(el.dataset.programIdx);

        if (!moved || Math.hypot(dx, dy) < 12) {
          selectProgramByIndex(pIdx);
        } else if (dy < -32 && Math.abs(dy) > Math.abs(dx)) {
          selectProgramByIndex(pIdx);
        } else if (dy > 32 && liftedProgramIdx === pIdx) {
          dismissLifted();
        } else if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
          if (liftedProgramIdx !== -1) dismissLifted();
          offset = (offset + (dx < 0 ? 1 : -1) + PROGRAMS.length) % PROGRAMS.length;
          syncSlotContent();
        }
      });
    });

    /* Dual smootherstep lift animation loop */
    var lastTime = performance.now();
    function tick(now) {
      if (!alive) return;
      var dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      var lq = liftedQuad();

      for (var s = 0; s < visibleCount; s++) {
        var st = animStates[s];
        var speed = st.target > st.prog ? 2.15 : 2.55;
        if (st.prog < st.target) st.prog = Math.min(st.target, st.prog + dt * speed);
        else if (st.prog > st.target) st.prog = Math.max(st.target, st.prog - dt * speed);

        /* Dual smootherstep: rises first, then un-perspectives cleanly */
        var tPos = smootherstep(st.prog * 1.08);
        var tShape = smootherstep((st.prog - 0.14) / 0.86);
        var q = lerpQuad(quads[s], lq, tPos, tShape);
        var el = sleeves[s];
        el.style.transform = quadToMatrix3d(q);

        /* Room lighting grade when seated; full clarity when lifted */
        var light = 0.56 + 0.44 * tPos + 0.10 * st.hovered * (1 - tPos);
        var sat = 0.80 + 0.20 * tPos;
        var sep = 0.12 * (1 - tPos);
        el.style.filter =
          "brightness(" + light.toFixed(3) + ") saturate(" + sat.toFixed(3) + ") sepia(" + sep.toFixed(3) + ")";

        el.classList.toggle("is-lifted", st.prog > 0.22 && st.target === 1);
        el.classList.toggle("is-returning", st.prog > 0.02 && st.target === 0);
      }

      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);

    /* Expose drawer selection hook */
    window.__madanSelectProgram = function (pIdx) {
      if (drawer.open) drawer.close();
      selectProgramByIndex(pIdx);
    };

    folioCleanup = function () {
      alive = false;
      cancelAnimationFrame(rafId);
      window.__madanSelectProgram = null;
    };

    showGuide("Tap any finish plate to inspect · Swipe to browse");

    if (initialProgramName) {
      var idx = PROGRAMS.findIndex(function (p) { return p.name === initialProgramName; });
      if (idx >= 0) setTimeout(function () { selectProgramByIndex(idx); }, 260);
    }
  }

  /* Populate View All 5 Drawer */
  PROGRAMS.forEach(function (prog, idx) {
    var card = document.createElement("button");
    card.type = "button";
    card.className = "drawer-card";
    card.innerHTML =
      '<img src="' + prog.img + '" alt="' + prog.name + '" />' +
      '<span class="dc-code">' + prog.code + "</span>" +
      '<span class="dc-name">' + prog.name + "</span>";
    card.addEventListener("click", function () {
      if (typeof window.__madanSelectProgram === "function") {
        window.__madanSelectProgram(idx);
      } else {
        drawer.close();
        enterFolio(prog.name);
      }
    });
    drawerGrid.appendChild(card);
  });

  /* Chrome & Dialog Listeners */
  markBtn.addEventListener("click", function () {
    if (!directory.open) directory.showModal();
  });
  document.getElementById("close-dir").addEventListener("click", function () { directory.close(); });
  directory.addEventListener("click", function (e) { if (e.target === directory) directory.close(); });

  directory.querySelectorAll(".dir-nav button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.dataset.goto;
      directory.close();
      if (target === "exterior") enterExterior();
      else if (target === "bay") enterBay();
      else if (target === "folio") enterFolio();
    });
  });

  document.getElementById("open-booking-btn").addEventListener("click", function () {
    directory.close();
    openBooking();
  });

  viewAllBtn.addEventListener("click", function () {
    if (!drawer.open) drawer.showModal();
  });
  document.getElementById("close-drawer").addEventListener("click", function () { drawer.close(); });
  drawer.addEventListener("click", function (e) { if (e.target === drawer) drawer.close(); });

  skipBtn.addEventListener("click", function () {
    if (transitionAbort) transitionAbort();
  });

  document.getElementById("close-booking").addEventListener("click", function () { bookingModal.close(); });
  bookingModal.addEventListener("click", function (e) { if (e.target === bookingModal) bookingModal.close(); });

  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var fd = new FormData(bookingForm);
    var name = fd.get("name") || "Guest";
    var vehicle = fd.get("vehicle") || "your vehicle";
    var program = fd.get("program") || "Signature Maintenance Detail";
    bookingConfirmCopy.textContent =
      "Thank you, " + name + ". Your concierge estimate brief for " + vehicle + " (" + program + ") is prepared for Madan Wash & Detail.";
    bookingForm.hidden = true;
    bookingConfirm.hidden = false;
  });

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (currentScene === "bay" && activeStationId) {
        clearCaption();
        resetCamera(false);
      }
    }
  });

  window.addEventListener("resize", function () {
    computeFrameSize();
  });

  /* Boot */
  enterExterior();
})();
