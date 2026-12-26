(function () {
  "use strict";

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
  var consultModal = document.getElementById("consult-modal");
  var consultForm = document.getElementById("consult-form");
  var consultProgram = document.getElementById("consult-program");
  var consultConfirm = document.getElementById("consult-confirm");

  function isMobile() {
    return window.innerWidth <= 680 || (window.innerHeight > window.innerWidth * 1.15 && window.innerWidth < 900);
  }

  function smootherstep(t) {
    t = Math.max(0, Math.min(1, t));
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  var SANCTUARY_STATIONS = [
    {
      id: "consultation",
      label: "Private Consultation Suite",
      eyebrow: "Clinical Sanctuary · 01",
      title: "Private Consultation Suite",
      meta: "Stephanie M. Cabrera, PMHNP-BC, FNP-BC · Whole-Person Care",
      desc: "Unhurried dual board-certified primary care and psychiatric evaluations in a sunlit oak suite, pairing evidence-based diagnostics with individualized treatment planning.",
      program: "Preventive Concierge Medicine",
      dx: 0.21, dy: 0.58,
      mx: 0.36, my: 0.44
    },
    {
      id: "diagnostic",
      label: "Diagnostic & Wellness Lab",
      eyebrow: "Clinical Sanctuary · 02",
      title: "Diagnostic & Wellness Lab",
      meta: "Comprehensive Biomarkers · NeuroStar TMS · Mind-Body Alignment",
      desc: "Dedicated clinical assessment and emotional wellness coordination—integrating lab panels, NeuroStar TMS therapy, and life-purpose coaching with Danny Cabrera.",
      program: "Executive Longevity Panel",
      dx: 0.52, dy: 0.49,
      mx: 0.50, my: 0.33
    },
    {
      id: "iv-lounge",
      label: "Longevity & IV Lounge",
      eyebrow: "Clinical Sanctuary · 03",
      title: "Longevity & IV Lounge",
      meta: "Targeted IV Infusion Therapy · Metabolic & Peptide Support",
      desc: "Calm bouclé infusion suites overlooking South Florida palms for nutrient-rich IV drips, hydration recovery, and medically guided weight and metabolic optimization.",
      program: "IV & Cellular Recovery",
      dx: 0.81, dy: 0.52,
      mx: 0.62, my: 0.55
    }
  ];

  var CARE_PROGRAMS = [
    {
      code: "01",
      name: "Executive Longevity Panel",
      subtitle: "Comprehensive Biomarkers",
      meta: "In-Clinic · Miami Lakes · Baseline & Quarterly Review",
      desc: "Deep clinical bloodwork, cardiometabolic screening, and an unhurried one-on-one roadmap designed to establish your baseline and track measurable progress.",
      img: "./assets/folio/executive-longevity.jpg"
    },
    {
      code: "02",
      name: "Hormone & Metabolic Optimization",
      subtitle: "Endocrine & Weight Balance",
      meta: "Medical Weight Management · Modern Peptide Therapies",
      desc: "Clinically supervised metabolic and weight-management protocols tailored to energy, body composition, and sustainable long-term endocrine balance.",
      img: "./assets/folio/hormone-metabolic.jpg"
    },
    {
      code: "03",
      name: "IV & Cellular Recovery",
      subtitle: "Targeted Infusion Therapy",
      meta: "Private Infusion Suite · Energy & Immunity Drips",
      desc: "Nutrient-rich IV formulations administered in a serene sunlit lounge to support cellular hydration, immune resilience, and restorative recovery.",
      img: "./assets/folio/iv-cellular.jpg"
    },
    {
      code: "04",
      name: "Preventive Concierge Medicine",
      subtitle: "Primary & Mind-Body Care",
      meta: "Primary Care · Psychiatric Care · Secure Telehealth",
      desc: "Continuity of care uniting preventive primary medicine, psychiatric medication management, NeuroStar TMS, and emotional wellness coaching under one roof.",
      img: "./assets/folio/preventive-concierge.jpg"
    },
    {
      code: "05",
      name: "Aesthetic & Regenerative Care",
      subtitle: "Restorative Wellness",
      meta: "Curated Clinical Protocols · Whole-Person Vitality",
      desc: "Physician-guided restorative wellness and curated clinical supplements designed to support healthy aging from the inside out.",
      img: "./assets/folio/aesthetic-regenerative.jpg"
    }
  ];

  var currentScene = "exterior";
  var panX = 0, panY = 0, zoom = 1;
  var frameW = 1280, frameH = 720;
  var activeStationId = null;
  var crateState = null;
  var transitionAbort = null;
  var guideTimer = null;

  function computeFrameSize() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var mob = isMobile();
    var plateAspect = mob ? 9 / 16 : 16 / 9;
    var viewAspect = vw / vh;

    if (viewAspect > plateAspect) {
      frameW = vw;
      frameH = vw / plateAspect;
    } else {
      frameH = vh;
      frameW = vh * plateAspect;
    }

    frame.style.width = Math.round(frameW) + "px";
    frame.style.height = Math.round(frameH) + "px";
    applyCamera(panX, panY, zoom, true);
  }

  function clampPan(px, py, z) {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var maxX = Math.max(0, (frameW * z - vw) / 2);
    var maxY = Math.max(0, (frameH * z - vh) / 2);
    return {
      x: Math.max(-maxX, Math.min(maxX, px)),
      y: Math.max(-maxY, Math.min(maxY, py))
    };
  }

  function applyCamera(px, py, z, immediate) {
    var c = clampPan(px, py, z);
    panX = c.x;
    panY = c.y;
    zoom = z;
    if (immediate) frame.style.transition = "none";
    frame.style.transform = "translate(-50%, -50%) translate3d(" + panX.toFixed(1) + "px, " + panY.toFixed(1) + "px, 0) scale(" + zoom.toFixed(4) + ")";
    if (immediate) {
      void frame.offsetWidth;
      frame.style.transition = "";
    }
  }

  function resetCamera(immediate) {
    activeStationId = null;
    layer.querySelectorAll(".station.active").forEach(function (el) { el.classList.remove("active"); });
    applyCamera(0, 0, 1, immediate);
  }

  function focusPoint(nx, ny, targetZoom) {
    var z = targetZoom || 1.12;
    var tx = (0.5 - nx) * frameW * z;
    var ty = (0.5 - ny) * frameH * z;
    applyCamera(tx, ty, z, false);
  }

  function showGuide(text) {
    if (guideTimer) clearTimeout(guideTimer);
    guide.textContent = text;
    guide.hidden = false;
    guide.classList.remove("faded");
    guideTimer = setTimeout(function () { guide.classList.add("faded"); }, 5200);
  }

  function hideGuide() {
    if (guideTimer) clearTimeout(guideTimer);
    guide.classList.add("faded");
  }

  function clearCaption() {
    caption.hidden = true;
    caption.innerHTML = "";
  }

  function showCaption(opts) {
    caption.innerHTML = "";
    if (opts.eyebrow) {
      var ey = document.createElement("p");
      ey.className = "eyebrow";
      ey.textContent = opts.eyebrow;
      caption.appendChild(ey);
    }
    if (opts.title) {
      var h2 = document.createElement("h2");
      h2.textContent = opts.title;
      caption.appendChild(h2);
    }
    if (opts.meta) {
      var mt = document.createElement("span");
      mt.className = "meta";
      mt.textContent = opts.meta;
      caption.appendChild(mt);
    }
    if (opts.desc) {
      var ds = document.createElement("span");
      ds.className = "desc";
      ds.textContent = opts.desc;
      caption.appendChild(ds);
    }
    if (opts.actions && opts.actions.length) {
      var act = document.createElement("div");
      act.className = "actions";
      opts.actions.forEach(function (a) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = a.label;
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          a.onClick();
        });
        act.appendChild(btn);
      });
      caption.appendChild(act);
    }
    caption.hidden = false;
  }

  /* Zero-black-frame media swap: keep outgoing nodes mounted until incoming frame paints */
  function mountMedia(opts) {
    var oldNodes = Array.prototype.slice.call(screen.children);
    var posterImg = document.createElement("img");
    posterImg.src = opts.poster;
    posterImg.alt = "";
    posterImg.decoding = "sync";
    screen.appendChild(posterImg);

    function pruneOld() {
      oldNodes.forEach(function (n) {
        if (n.parentNode === screen) screen.removeChild(n);
      });
    }

    if (!opts.videoSrc) {
      if (posterImg.complete) pruneOld();
      else posterImg.addEventListener("load", pruneOld, { once: true });
      return;
    }

    var vid = document.createElement("video");
    vid.src = opts.videoSrc;
    vid.poster = opts.poster;
    vid.muted = true;
    vid.defaultMuted = true;
    vid.playsInline = true;
    vid.setAttribute("playsinline", "");
    vid.setAttribute("muted", "");
    vid.loop = opts.loop !== false;
    vid.preload = "auto";
    screen.appendChild(vid);

    var revealed = false;
    function reveal() {
      if (revealed) return;
      revealed = true;
      vid.classList.add("ready");
      setTimeout(pruneOld, 140);
    }

    if (typeof vid.requestVideoFrameCallback === "function") {
      vid.requestVideoFrameCallback(reveal);
    } else {
      vid.addEventListener("playing", function () {
        requestAnimationFrame(reveal);
      }, { once: true });
    }
    vid.addEventListener("canplay", function () {
      var p = vid.play();
      if (p && p.catch) p.catch(function () {});
    }, { once: true });
    setTimeout(reveal, 550);
    return vid;
  }

  function openConsult(programName) {
    consultConfirm.hidden = true;
    if (programName) {
      for (var i = 0; i < consultProgram.options.length; i++) {
        if (consultProgram.options[i].value === programName) {
          consultProgram.selectedIndex = i;
          break;
        }
      }
    }
    consultModal.showModal();
  }

  /* ── Scene 1: Exterior Arrival ── */
  function enterExterior() {
    currentScene = "exterior";
    stage.dataset.scene = "exterior";
    crateState = null;
    transitionAbort = null;
    computeFrameSize();
    resetCamera(true);
    layer.innerHTML = "";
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
    door.style.left = mob ? "70%" : "70%";
    door.style.top = mob ? "54%" : "60%";
    door.setAttribute("aria-label", "Enter The Clinical Sanctuary");
    door.innerHTML = '<span class="door-cue">Enter Sanctuary</span>';
    door.addEventListener("click", function (e) {
      e.stopPropagation();
      hideGuide();
      playExteriorToSanctuary();
    });
    layer.appendChild(door);

    showCaption({
      eyebrow: "Miami Lakes · South Florida",
      title: "South Florida Med Group",
      meta: "Primary Care · Psychiatric Wellness · IV & Metabolic Longevity",
      desc: "16969 NW 67th Ave, Suite 205 · Private in-clinic and telehealth care.",
      actions: [
        { label: "Enter Sanctuary", onClick: function () { playExteriorToSanctuary(); } },
        { label: "Care Programs Folio", onClick: function () { enterFolio(null); } },
        { label: "Private Consultation", onClick: function () { openConsult(); } }
      ]
    });
    titles.hidden = true;
    showGuide(mob ? "Tap entrance or swipe up to enter" : "Click the glass entrance to step inside");
  }

  /* ── Steadicam Entry Cutscene (Forward-only, zero black frames) ── */
  function playExteriorToSanctuary() {
    var mob = isMobile();
    if (mob) {
      enterSanctuary();
      return;
    }
    currentScene = "transition";
    stage.dataset.scene = "transition";
    computeFrameSize();
    resetCamera(true);
    layer.innerHTML = "";
    clearCaption();
    titles.hidden = true;
    backBtn.hidden = true;
    viewAllBtn.hidden = true;
    skipBtn.hidden = false;
    hideGuide();

    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      transitionAbort = null;
      enterSanctuary();
    }
    transitionAbort = finish;

    var vid = mountMedia({
      poster: "./assets/desktop/exterior.jpg",
      videoSrc: "./assets/desktop/exterior-to-sanctuary.mp4",
      loop: false
    });
    if (vid) {
      vid.addEventListener("ended", finish, { once: true });
      vid.addEventListener("error", finish, { once: true });
    }
    setTimeout(finish, 5600);
  }

  /* ── Scene 2: The Clinical Sanctuary (Living Video Room — Desktop & Mobile) ── */
  function enterSanctuary() {
    currentScene = "sanctuary";
    stage.dataset.scene = "sanctuary";
    crateState = null;
    transitionAbort = null;
    computeFrameSize();
    resetCamera(true);
    layer.innerHTML = "";
    clearCaption();
    titles.hidden = true;
    backBtn.hidden = false;
    backBtn.textContent = "← Exterior";
    backBtn.onclick = function () { enterExterior(); };
    viewAllBtn.hidden = true;
    skipBtn.hidden = true;

    var mob = isMobile();
    mountMedia({
      poster: mob ? "./assets/mobile/sanctuary.jpg" : "./assets/desktop/sanctuary.jpg",
      videoSrc: mob ? "./assets/mobile/sanctuary-idle.mp4" : "./assets/desktop/sanctuary-idle.mp4",
      loop: true
    });

    SANCTUARY_STATIONS.forEach(function (st) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "station";
      btn.dataset.station = st.id;
      var sx = mob ? st.mx : st.dx;
      var sy = mob ? st.my : st.dy;
      btn.style.left = (sx * 100) + "%";
      btn.style.top = (sy * 100) + "%";
      btn.setAttribute("aria-label", st.label);
      btn.innerHTML = '<span class="dot"></span><span class="label">' + st.label + '</span>';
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
          el.classList.toggle("active", el === btn);
        });
        focusPoint(sx, sy, mob ? 1.08 : 1.14);
        showCaption({
          eyebrow: st.eyebrow,
          title: st.title,
          meta: st.meta,
          desc: st.desc,
          actions: [
            { label: "Explore Care Programs", onClick: function () { enterFolio(null); } },
            { label: "Request Private Consultation", onClick: function () { openConsult(st.program); } }
          ]
        });
      });
      layer.appendChild(btn);
    });

    showCaption({
      eyebrow: "Inside · South Florida Med Group",
      title: "The Clinical Sanctuary",
      meta: "800+ Trusted Patients · Dual Board-Certified Care",
      desc: "Select any suite above to focus in, or open the Care Programs Folio on the console.",
      actions: [
        { label: "Care Programs Folio", onClick: function () { enterFolio(null); } },
        { label: "Private Consultation", onClick: function () { openConsult(); } }
      ]
    });
    showGuide("Select any clinical suite to explore");
  }

  /* ── Scene 3: Care Programs Folio (Perspective Tray Lift + Mid-Lift Handoff) ── */
  function enterFolio(initialIndex) {
    currentScene = "folio";
    stage.dataset.scene = "folio";
    transitionAbort = null;
    computeFrameSize();
    resetCamera(true);
    layer.innerHTML = "";
    clearCaption();
    titles.hidden = true;
    backBtn.hidden = false;
    backBtn.textContent = "← Clinical Sanctuary";
    backBtn.onclick = function () { enterSanctuary(); };
    viewAllBtn.hidden = false;
    skipBtn.hidden = true;

    var mob = isMobile();
    var plateSrc = mob ? "./assets/mobile/folio.jpg" : "./assets/desktop/folio.jpg";
    mountMedia({ poster: plateSrc, videoSrc: null });

    var crate = document.createElement("div");
    crate.className = "crate-stage";
    layer.appendChild(crate);

    var dim = document.createElement("div");
    dim.className = "crate-dim";
    crate.appendChild(dim);

    /* Duplicate room plate clipped to the walnut tray's front lip for real physical occlusion */
    var edge = document.createElement("img");
    edge.className = "folio-edge";
    edge.src = plateSrc;
    edge.alt = "";
    edge.style.clipPath = mob
      ? "polygon(0% 59%, 82% 68%, 100% 64%, 100% 100%, 0% 100%)"
      : "polygon(0% 60%, 23.5% 68.5%, 86.8% 54.5%, 100% 55%, 100% 100%, 0% 100%)";
    crate.appendChild(edge);

    var visibleCount = mob ? 3 : 5;
    var offset = 0;
    var liftedIdx = null;
    var slots = [];

    function getSlotGeom(visPos) {
      if (mob) {
        var xs = [0.16, 0.36, 0.56];
        var ys = [0.43, 0.455, 0.48];
        var mw = frameW * 0.34;
        return {
          x: frameW * xs[visPos] - mw * 0.14,
          y: frameH * ys[visPos],
          w: mw,
          h: mw,
          rotX: 34,
          rotY: -10 + visPos * 5,
          rotZ: 4 + visPos * 1.5,
          light: 0.85 + visPos * 0.05
        };
      }
      var t = visPos / (visibleCount - 1);
      var dw = frameW * 0.158;
      return {
        x: frameW * (0.21 + t * 0.44),
        y: frameH * (0.495 - t * 0.095),
        w: dw,
        h: dw,
        rotX: 28,
        rotY: -10 + t * 8,
        rotZ: -6.5 + t * 1.0,
        light: 0.86 + t * 0.10
      };
    }

    function getLiftedPose(g) {
      var side = mob ? Math.min(frameW * 0.72, frameH * 0.35) : Math.min(frameW * 0.31, frameH * 0.48);
      var vx = mob ? (frameW - side) / 2 : frameW * 0.54;
      var vy = mob ? frameH * 0.115 : frameH * 0.13;
      return {
        x: vx + (side - g.w) / 2,
        y: vy + (side - g.h),
        w: side,
        h: side
      };
    }

    function applySlotTransform(s) {
      var g = s.geom;
      var lifted = getLiftedPose(g);
      var pRise = smootherstep(Math.min(1, s.lift * 1.18));
      var pFlat = smootherstep(Math.max(0, (s.lift - 0.14) / 0.86));
      var cx = g.x + (lifted.x - g.x) * pFlat;
      var cy = g.y - Math.sin(s.lift * Math.PI) * 34 + (lifted.y - g.y) * pRise;
      var sc = 1 + (lifted.w / g.w - 1) * pFlat;
      var rx = g.rotX * (1 - pFlat);
      var ry = g.rotY * (1 - pFlat);
      var rz = g.rotZ * (1 - pFlat);
      s.el.style.transform =
        "translate3d(" + cx.toFixed(1) + "px, " + cy.toFixed(1) + "px, " + (s.lift * 80).toFixed(1) + "px) " +
        "scale(" + sc.toFixed(4) + ") " +
        "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) rotateZ(" + rz.toFixed(2) + "deg)";
      s.el.style.zIndex = s.lift > 0.12 ? "6" : "2";
      s.el.classList.toggle("is-lifted", s.lift > 0.12);
    }

    var rafId = null;
    function tick() {
      var active = false;
      for (var i = 0; i < slots.length; i++) {
        var s = slots[i];
        var diff = s.targetLift - s.lift;
        if (Math.abs(diff) > 0.004) {
          s.lift += diff * 0.16;
          active = true;
        } else {
          s.lift = s.targetLift;
        }
        applySlotTransform(s);
      }
      crate.classList.toggle("has-lifted", liftedIdx !== null);
      if (active) rafId = requestAnimationFrame(tick);
      else rafId = null;
    }

    function kickAnim() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function selectFolio(idx) {
      if (liftedIdx === idx) {
        liftedIdx = null;
        slots.forEach(function (s) { s.targetLift = 0; });
        clearCaption();
        kickAnim();
        return;
      }
      var visible = slots.some(function (s) { return s.programIdx === idx; });
      if (!visible) {
        offset = (idx - 1 + CARE_PROGRAMS.length) % CARE_PROGRAMS.length;
        renderSlots();
      }
      liftedIdx = idx;
      slots.forEach(function (s) {
        s.targetLift = s.programIdx === idx ? 1 : 0;
      });
      kickAnim();

      var prog = CARE_PROGRAMS[idx];
      showCaption({
        eyebrow: "Care Program " + prog.code + " · South Florida Med Group",
        title: prog.name,
        meta: prog.meta,
        desc: prog.desc,
        actions: [
          { label: "Request Private Consultation", onClick: function () { openConsult(prog.name); } },
          { label: "Next Program", onClick: function () { selectFolio((idx + 1) % CARE_PROGRAMS.length); } },
          { label: "Return to Tray", onClick: function () { selectFolio(idx); } }
        ]
      });
    }

    function browseCrate(dir) {
      offset = (offset + dir + CARE_PROGRAMS.length) % CARE_PROGRAMS.length;
      renderSlots();
    }

    function renderSlots() {
      slots.forEach(function (s) { s.el.remove(); });
      slots.length = 0;

      for (var i = 0; i < visibleCount; i++) {
        (function (visIdx) {
          var programIdx = (offset + visIdx + CARE_PROGRAMS.length * 10) % CARE_PROGRAMS.length;
          var prog = CARE_PROGRAMS[programIdx];
          var g = getSlotGeom(visIdx);

          var el = document.createElement("div");
          el.className = "folio-slot";
          el.dataset.programIndex = String(programIdx);
          el.style.width = g.w + "px";
          el.style.height = g.h + "px";
          el.style.setProperty("--light", String(g.light));

          var bin = document.createElement("div");
          bin.className = "folio-bin";
          el.appendChild(bin);

          var card = document.createElement("img");
          card.className = "folio-card";
          card.src = prog.img;
          card.alt = prog.name + " — South Florida Med Group";
          card.draggable = false;
          el.appendChild(card);

          crate.appendChild(el);

          var slotObj = {
            visPos: visIdx,
            programIdx: programIdx,
            el: el,
            geom: g,
            lift: programIdx === liftedIdx ? 1 : 0,
            targetLift: programIdx === liftedIdx ? 1 : 0
          };
          applySlotTransform(slotObj);
          slots.push(slotObj);

          var sx = 0, sy = 0, moved = false, handledUp = false;
          el.addEventListener("pointerdown", function (e) {
            e.stopPropagation();
            sx = e.clientX;
            sy = e.clientY;
            moved = false;
            handledUp = false;
          });
          el.addEventListener("pointermove", function (e) {
            if (Math.hypot(e.clientX - sx, e.clientY - sy) > 10) moved = true;
          });
          el.addEventListener("pointerup", function (e) {
            e.stopPropagation();
            var dx = e.clientX - sx;
            var dy = e.clientY - sy;
            if (!moved || dy < -28) {
              handledUp = true;
              hideGuide();
              selectFolio(programIdx);
            } else if (Math.abs(dx) > 34 && liftedIdx === null) {
              handledUp = true;
              hideGuide();
              browseCrate(dx > 0 ? -1 : 1);
            }
          });
          el.addEventListener("click", function (e) {
            e.stopPropagation();
            if (handledUp) { handledUp = false; return; }
            hideGuide();
            selectFolio(programIdx);
          });
        })(i);
      }
    }

    crateState = {
      selectFolio: selectFolio,
      dismiss: function () {
        if (liftedIdx !== null) selectFolio(liftedIdx);
      }
    };

    renderSlots();
    showGuide(mob ? "Tap a folio · Swipe to browse" : "Select any care folio to lift · Drag sideways to browse");

    if (initialIndex !== null && initialIndex !== undefined) {
      setTimeout(function () { selectFolio(initialIndex); }, 70);
    }
  }

  /* ── Stage Pointer Gestures (Pan, Swipe-Up Entry, Empty-Space Dismiss) ── */
  var dragStart = null;
  var dragPanStart = { x: 0, y: 0 };
  var didDrag = false;

  stage.addEventListener("pointerdown", function (e) {
    if (e.target.closest("button, a, dialog, .folio-slot, .station, .door")) return;
    dragStart = { x: e.clientX, y: e.clientY };
    dragPanStart = { x: panX, y: panY };
    didDrag = false;
    stage.classList.add("dragging");
  });

  window.addEventListener("pointermove", function (e) {
    if (!dragStart) return;
    var dx = e.clientX - dragStart.x;
    var dy = e.clientY - dragStart.y;
    if (Math.hypot(dx, dy) > 8) didDrag = true;
    if (zoom > 1.01) applyCamera(dragPanStart.x + dx, dragPanStart.y + dy, zoom, true);
  });

  window.addEventListener("pointerup", function (e) {
    if (!dragStart) return;
    var dy = e.clientY - dragStart.y;
    dragStart = null;
    stage.classList.remove("dragging");

    if (currentScene === "exterior" && dy < -48) {
      playExteriorToSanctuary();
      return;
    }
    if (!didDrag) {
      if (currentScene === "folio" && crateState) crateState.dismiss();
      else if (activeStationId) {
        clearCaption();
        resetCamera(false);
      }
    }
  });

  /* ── Directory, Drawer, Consultation Sheet ── */
  markBtn.addEventListener("click", function () { directory.showModal(); });
  document.getElementById("close-dir").addEventListener("click", function () { directory.close(); });
  directory.addEventListener("click", function (e) { if (e.target === directory) directory.close(); });

  document.getElementById("dir-nav").addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-goto]");
    if (!btn) return;
    directory.close();
    var dest = btn.dataset.goto;
    if (dest === "exterior") enterExterior();
    else if (dest === "sanctuary") enterSanctuary();
    else if (dest === "folio") enterFolio(null);
  });

  document.getElementById("open-consult-btn").addEventListener("click", function () {
    directory.close();
    openConsult();
  });

  CARE_PROGRAMS.forEach(function (prog, idx) {
    var item = document.createElement("button");
    item.type = "button";
    item.className = "drawer-item";
    item.innerHTML =
      '<img src="' + prog.img + '" alt="' + prog.name + '" />' +
      '<strong>' + prog.name + '</strong>' +
      '<span>' + prog.code + ' · ' + prog.subtitle + '</span>';
    item.addEventListener("click", function () {
      drawer.close();
      if (currentScene !== "folio") enterFolio(idx);
      else if (crateState) crateState.selectFolio(idx);
    });
    drawerGrid.appendChild(item);
  });

  viewAllBtn.addEventListener("click", function () { drawer.showModal(); });
  document.getElementById("close-drawer").addEventListener("click", function () { drawer.close(); });
  drawer.addEventListener("click", function (e) { if (e.target === drawer) drawer.close(); });

  document.getElementById("close-consult").addEventListener("click", function () { consultModal.close(); });
  consultModal.addEventListener("click", function (e) { if (e.target === consultModal) consultModal.close(); });
  consultForm.addEventListener("submit", function (e) {
    e.preventDefault();
    consultConfirm.hidden = false;
  });

  skipBtn.addEventListener("click", function () { if (transitionAbort) transitionAbort(); });

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (currentScene === "folio" && crateState) crateState.dismiss();
      else if (activeStationId) {
        clearCaption();
        resetCamera(false);
      }
    }
  });

  var lastMob = isMobile();
  window.addEventListener("resize", function () {
    var nowMob = isMobile();
    if (nowMob !== lastMob) {
      lastMob = nowMob;
      if (currentScene === "exterior") enterExterior();
      else if (currentScene === "sanctuary") enterSanctuary();
      else if (currentScene === "folio") enterFolio(null);
    } else {
      computeFrameSize();
    }
  });

  function bootFromHash() {
    var h = (location.hash || "").replace("#", "");
    if (h === "sanctuary") enterSanctuary();
    else if (h === "folio") enterFolio(null);
    else enterExterior();
  }

  window.addEventListener("hashchange", bootFromHash);
  bootFromHash();
})();
