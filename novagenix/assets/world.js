/* NovaGenix — Filmed Photoreal 3D Private Clinic World
   Zero-black-frame video swap · Plate-locked hotspots · Smooth drag-to-pan */

(() => {
  const SCENES = {
    arrival: {
      id: "arrival",
      eyebrow: "Jupiter, Florida · Palm Beach County",
      title: "NovaGenix Private Clinic",
      body: "Physician-led hormone optimization, peptide therapy, and longevity medicine with Dr. Timothy W. Mackey. Serving Jupiter in-clinic and eligible patients statewide via Florida telehealth since 2016.",
      poster: "assets/media/arrival-poster.jpg",
      video: "assets/media/arrival.mp4",
      initialPan: 0.52,
      mobilePan: 0.61,
      guide: "Select a doorway to enter · Drag horizontally to pan",
      links: [
        { label: "Enter Diagnostics Lab", action: "scene", target: "diagnostics" },
        { label: "Consultation Lounge", action: "scene", target: "consultation" },
        { label: "Request Consultation", action: "drawer", target: "intake", secondary: true },
      ],
      hotspots: [
        { id: "door-diagnostics", x: 36.2, y: 47, label: "Biomarker Lab", action: "scene", target: "diagnostics" },
        { id: "door-consultation", x: 59.5, y: 52.5, label: "Consultation Lounge", action: "scene", target: "consultation" },
        { id: "door-recovery", x: 79.4, y: 51, label: "Recovery Suite", action: "scene", target: "recovery" },
      ],
    },
    diagnostics: {
      id: "diagnostics",
      eyebrow: "Suite 01 · Biomarker Diagnostics",
      title: "Precision Lab & Endocrine Mapping",
      body: "Comprehensive baseline bloodwork establishes your individualized starting point before any protocol begins. Review recent outside labs or arrange testing through our Jupiter clinic.",
      poster: "assets/media/diagnostics-poster.jpg",
      video: "assets/media/diagnostics.mp4",
      initialPan: 0.58,
      guide: "Select a clinical station to inspect biomarker panels",
      links: [
        { label: "Inspect Lab Panels", action: "drawer", target: "diagnostics" },
        { label: "Continue to Consultation", action: "scene", target: "consultation", secondary: true },
      ],
      hotspots: [
        {
          id: "lab-vials", x: 61.5, y: 56.5, label: "Hormone Panel", action: "focus",
          caption: {
            eyebrow: "Biomarker Diagnostics · Core Panel",
            title: "Comprehensive Baseline Bloodwork",
            body: "Every patient begins with thorough endocrine and metabolic laboratory evaluation—measuring total and free testosterone, estradiol, thyroid function, CBC/hematocrit, and metabolic markers before prescribing.",
            links: [
              { label: "View Full Panel Overview", action: "drawer", target: "diagnostics" },
              { label: "Schedule Lab Evaluation", action: "drawer", target: "intake", secondary: true },
            ],
          },
        },
        {
          id: "lab-display", x: 76.5, y: 35, label: "Longitudinal Tracking", action: "focus",
          caption: {
            eyebrow: "Biomarker Diagnostics · Ongoing Monitoring",
            title: "Physician-Guided Calibration",
            body: "Follow-up lab intervals verify how your physiology responds over time, allowing Dr. Mackey to fine-tune dosing safely rather than relying on one-size-fits-all templates.",
            links: [
              { label: "Inspect Monitoring Cadence", action: "drawer", target: "diagnostics" },
              { label: "Visit Consultation Lounge", action: "scene", target: "consultation", secondary: true },
            ],
          },
        },
        {
          id: "lab-counter", x: 56, y: 78, label: "Jupiter & FL Telehealth", action: "focus",
          caption: {
            eyebrow: "In-Clinic & Statewide Access",
            title: "609 N Hepburn Ave & Telehealth",
            body: "Visit our Jupiter office in Palm Beach County or coordinate testing and physician consultations anywhere across Florida with transparent upfront laboratory and program pricing.",
            links: [{ label: "Start Private Intake", action: "drawer", target: "intake" }],
          },
        },
      ],
    },
    consultation: {
      id: "consultation",
      eyebrow: "Suite 02 · Physician Consultation Lounge",
      title: "Care Led by Dr. Timothy W. Mackey",
      body: "Private, unhurried clinical consultations reviewing your history, lab markers, and longevity goals—with transparent all-inclusive treatment options explained before you decide how to proceed.",
      poster: "assets/media/consultation-poster.jpg",
      video: "assets/media/consultation.mp4",
      initialPan: 0.48,
      mobilePan: 0.37,
      guide: "Select the physician, protocol binder, or consultation table",
      links: [
        { label: "Explore Clinical Protocols", action: "drawer", target: "protocols" },
        { label: "Enter Recovery Suite", action: "scene", target: "recovery", secondary: true },
      ],
      hotspots: [
        {
          id: "consult-physician", x: 33.5, y: 38, label: "Dr. Timothy W. Mackey", action: "focus",
          caption: {
            eyebrow: "Medical Director · Serving Patients Since 2016",
            title: "Physician-Led Hormone Medicine",
            body: "BBB A+ Accredited care rooted in Jupiter, FL. Every evaluation is led directly by Dr. Timothy W. Mackey—discussing benefits, risks, and lab inclusions clearly. Consultation does not guarantee a prescription.",
            links: [
              { label: "Review All Protocols", action: "drawer", target: "protocols" },
              { label: "Request a Consultation", action: "drawer", target: "intake", secondary: true },
            ],
          },
        },
        { id: "consult-binder", x: 46, y: 63, label: "Longevity Protocols", action: "drawer", target: "protocols" },
        {
          id: "consult-patient", x: 74, y: 44, label: "3-Step Patient Pathway", action: "focus",
          caption: {
            eyebrow: "What Happens Next",
            title: "Intake, Labs & Individualized Plan",
            body: "1. Complete intake or call (561) 277-8260 with questions. 2. Review history and labs with Dr. Mackey. 3. If appropriate, review options, costs, and follow-up cadence before starting.",
            links: [
              { label: "Open Consultation Intake", action: "drawer", target: "intake" },
              { label: "Explore Protocols", action: "drawer", target: "protocols", secondary: true },
            ],
          },
        },
      ],
    },
    recovery: {
      id: "recovery",
      eyebrow: "Suite 03 · Recovery & Performance Suite",
      title: "Peptides, Longevity & Concierge Care",
      body: "Designed for sustained energy, recovery, and body composition—combining physician-guided peptide evaluation, medical weight management, and ongoing clinical support.",
      poster: "assets/media/recovery-poster.jpg",
      video: "assets/media/recovery.mp4",
      initialPan: 0.56,
      guide: "Select a station or open the private consultation intake",
      links: [
        { label: "Private Consultation & Lab Intake", action: "drawer", target: "intake" },
        { label: "Review Protocols", action: "drawer", target: "protocols", secondary: true },
      ],
      hotspots: [
        {
          id: "rec-concierge", x: 45.5, y: 41, label: "Peptide & Concierge Care", action: "focus",
          caption: {
            eyebrow: "Recovery & Performance · Physician-Guided",
            title: "Targeted Peptide & Wellness Protocols",
            body: "Evidence-focused evaluation for cellular recovery, metabolic optimization, and sustained performance—prescribed only when clinically appropriate after medical review.",
            links: [
              { label: "View Peptide & TRT Options", action: "drawer", target: "protocols" },
              { label: "Book Private Intake", action: "drawer", target: "intake", secondary: true },
            ],
          },
        },
        {
          id: "rec-cred", x: 26.5, y: 52, label: "All-Inclusive Plans", action: "focus",
          caption: {
            eyebrow: "Clear Expectations",
            title: "Transparent Program Inclusions",
            body: "All-inclusive TRT and hormone optimization plans are customized to individual needs, with medication inclusions and laboratory costs explained clearly before treatment begins.",
            links: [{ label: "Request Plan Details", action: "drawer", target: "intake" }],
          },
        },
        { id: "rec-lounge", x: 78, y: 64, label: "Book Private Intake", action: "drawer", target: "intake" },
      ],
    },
  };

  const PROTOCOLS = {
    trt: {
      title: "Men's TRT",
      lead: "All-inclusive testosterone replacement evaluation, individualized dosing options, and physician-led laboratory monitoring for men across Jupiter and Florida.",
      items: [
        { name: "Comprehensive Evaluation", desc: "Full symptom review and baseline endocrine lab testing prior to any prescribing decision." },
        { name: "Individualized Protocols", desc: "Tailored therapy options with clear upfront explanation of program inclusions and lab costs." },
        { name: "Ongoing Monitoring", desc: "Scheduled follow-up labs and clinical check-ins to verify safety and sustained vitality." },
      ],
    },
    women: {
      title: "Women's Hormone Care",
      lead: "Dedicated physician-led support for perimenopause, menopause, and hormonal balance tailored to each woman's physiology and stage of life.",
      items: [
        { name: "Perimenopause & Menopause", desc: "Thoughtful evaluation of energy, sleep, mood, and metabolic changes guided by lab data." },
        { name: "Balanced Restoration", desc: "Personalized hormone care calibrated carefully around individual symptoms and biomarker levels." },
        { name: "In-Clinic or Telehealth", desc: "Private consultations in Jupiter, FL or conveniently from home across Florida." },
      ],
    },
    peptides: {
      title: "Peptide Therapy",
      lead: "Physician-guided peptide evaluation focused on evidence, clinical safety, and targeted recovery or longevity goals.",
      items: [
        { name: "Evidence-First Screening", desc: "Direct discussion of available clinical evidence, suitability, and realistic expectations with Dr. Mackey." },
        { name: "Quality & Compliance", desc: "Prescribed only when medically appropriate following full medical history review." },
        { name: "Integrated Longevity", desc: "Designed to complement hormone optimization, training, and metabolic health." },
      ],
    },
    weight: {
      title: "Weight Loss & hCG",
      lead: "Physician-guided metabolic weight management alongside specialized hCG evaluation for fertility and testicular function.",
      items: [
        { name: "Medical Weight Management", desc: "Structured, physician-supervised GLP-1 and metabolic programs focused on sustainable body composition." },
        { name: "hCG Evaluation", desc: "Dedicated clinical discussion around fertility preservation and testicular function alongside TRT." },
        { name: "Direct Clinical Support", desc: "Monday–Friday access to our Jupiter care team by phone or text at (561) 277-8260." },
      ],
    },
  };

  const stageEl = document.getElementById("stage");
  const cameraEl = document.getElementById("camera");
  const frameEl = document.getElementById("frame");
  const screenEl = document.getElementById("screen");
  const layerEl = document.getElementById("layer");
  const captionEl = document.getElementById("caption");
  const backBtn = document.getElementById("back-btn");
  const brandCrumb = document.getElementById("brand-crumb");
  const guideEl = document.getElementById("guide");
  const navButtons = Array.from(document.querySelectorAll(".room-nav-btn"));
  const drawerEl = document.getElementById("drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerEyebrow = document.getElementById("drawer-eyebrow");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerBody = document.getElementById("drawer-body");
  const drawerClose = document.getElementById("drawer-close");
  const markBtn = document.getElementById("mark-btn");
  const mobileSuitesBtn = document.getElementById("mobile-suites-btn");
  const dirDialog = document.getElementById("directory-dialog");
  const dirClose = document.getElementById("dir-close");

  let currentSceneId = null;
  let activeVideo = null;
  let panNormalized = 0.5;
  let targetPan = 0.5;
  let maxPanPx = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartPan = 0.5;
  let hasInteracted = false;
  let rafId = null;

  function layoutFrame() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const plateRatio = 16 / 9;
    let fw, fh;
    if (vw / vh >= plateRatio) {
      fw = vw * 1.04;
      fh = fw / plateRatio;
      if (fh < vh) { fh = vh; fw = fh * plateRatio; }
    } else {
      fh = vh;
      fw = fh * plateRatio;
    }
    frameEl.style.width = Math.round(fw) + "px";
    frameEl.style.height = Math.round(fh) + "px";
    maxPanPx = Math.max(0, (fw - vw) / 2);
    applyPanTransform();
  }

  function applyPanTransform() {
    const offsetPx = (0.5 - panNormalized) * 2 * maxPanPx;
    frameEl.style.transform = "translate3d(calc(-50% + " + offsetPx.toFixed(1) + "px), -50%, 0)";
  }

  function startPanLoop() {
    if (rafId) return;
    const tick = () => {
      const diff = targetPan - panNormalized;
      if (Math.abs(diff) > 0.0004) {
        panNormalized += diff * 0.1;
        applyPanTransform();
        rafId = requestAnimationFrame(tick);
      } else {
        panNormalized = targetPan;
        applyPanTransform();
        rafId = null;
      }
    };
    rafId = requestAnimationFrame(tick);
  }

  function panTo(norm) {
    targetPan = Math.max(0, Math.min(1, norm));
    startPanLoop();
  }

  function markInteracted() {
    if (!hasInteracted) {
      hasInteracted = true;
      guideEl.classList.add("is-hidden");
    }
  }

  function mountSceneMedia(scene) {
    const outgoingNodes = Array.from(screenEl.children);
    const video = document.createElement("video");
    video.className = "scene-media is-entering";
    video.src = scene.video;
    video.poster = scene.poster;
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("autoplay", "");
    video.setAttribute("loop", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.setAttribute("preload", "auto");
    video.disablePictureInPicture = true;
    screenEl.appendChild(video);
    activeVideo = video;

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      requestAnimationFrame(() => {
        video.classList.remove("is-entering");
        video.classList.add("is-visible");
        setTimeout(() => {
          outgoingNodes.forEach((node) => {
            if (node !== video && node.parentNode === screenEl) {
              if (node.tagName === "VIDEO") { try { node.pause(); } catch (_) {} }
              node.remove();
            }
          });
        }, 500);
      });
    };

    const tryPlay = () => {
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };

    if (typeof video.requestVideoFrameCallback === "function") {
      video.requestVideoFrameCallback(() => reveal());
    }
    video.addEventListener("loadeddata", () => { tryPlay(); requestAnimationFrame(reveal); }, { once: true });
    video.addEventListener("canplay", () => { tryPlay(); requestAnimationFrame(reveal); }, { once: true });
    setTimeout(reveal, 900);
    tryPlay();
  }

  function renderCaption(data) {
    captionEl.classList.add("is-switching");
    setTimeout(() => {
      captionEl.innerHTML = "";
      const eyebrow = document.createElement("p");
      eyebrow.className = "caption-eyebrow";
      eyebrow.textContent = data.eyebrow;
      const title = document.createElement("h1");
      title.className = "caption-title";
      title.textContent = data.title;
      const body = document.createElement("p");
      body.className = "caption-body";
      body.textContent = data.body;
      const linksWrap = document.createElement("div");
      linksWrap.className = "caption-links";
      (data.links || []).forEach((lnk) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "editorial-link" + (lnk.secondary ? " is-secondary" : "");
        btn.textContent = lnk.label;
        btn.addEventListener("click", () => {
          markInteracted();
          if (lnk.action === "scene") goToScene(lnk.target);
          if (lnk.action === "drawer") openDrawer(lnk.target);
        });
        linksWrap.appendChild(btn);
      });
      captionEl.append(eyebrow, title, body, linksWrap);
      captionEl.classList.remove("is-switching");
    }, 150);
  }

  function renderHotspots(scene) {
    layerEl.innerHTML = "";
    scene.hotspots.forEach((hs) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hotspot";
      btn.style.left = hs.x + "%";
      btn.style.top = hs.y + "%";
      btn.setAttribute("aria-label", hs.label);
      btn.innerHTML = '<span class="hotspot-reticle" aria-hidden="true"></span><span class="hotspot-label">' + hs.label + "</span>";
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        markInteracted();
        layerEl.querySelectorAll(".hotspot").forEach((el) => el.classList.remove("is-active"));
        btn.classList.add("is-active");
        if (hs.action === "scene") goToScene(hs.target);
        else if (hs.action === "drawer") { panTo(hs.x / 100); openDrawer(hs.target); }
        else if (hs.action === "focus" && hs.caption) { panTo(hs.x / 100); renderCaption(hs.caption); }
      });
      layerEl.appendChild(btn);
    });
  }

  function goToScene(sceneId) {
    const scene = SCENES[sceneId];
    if (!scene) return;
    const isFirst = currentSceneId === null;
    currentSceneId = sceneId;
    stageEl.dataset.scene = sceneId;
    closeDrawer();
    mountSceneMedia(scene);
    renderHotspots(scene);
    renderCaption(scene);
    const startPan = (window.innerWidth < 768 && typeof scene.mobilePan === "number") ? scene.mobilePan : scene.initialPan;
    if (isFirst) {
      panNormalized = startPan;
      targetPan = startPan;
      applyPanTransform();
    } else {
      panTo(startPan);
    }
    if (sceneId === "arrival") {
      backBtn.hidden = true;
      brandCrumb.hidden = false;
    } else {
      backBtn.hidden = false;
      brandCrumb.hidden = true;
    }
    navButtons.forEach((btn) => {
      btn.classList.toggle("is-current", btn.dataset.scene === sceneId);
    });
    if (!hasInteracted && scene.guide) guideEl.textContent = scene.guide;
  }

  function openDrawer(type) {
    drawerBody.innerHTML = "";
    if (type === "diagnostics") {
      drawerEyebrow.textContent = "Suite 01 · Biomarker Diagnostics";
      drawerTitle.textContent = "Clinical Lab Panels";
      drawerBody.innerHTML = '<p class="drawer-lead">Before recommending any hormone or peptide protocol, NovaGenix evaluates your baseline physiology through targeted laboratory diagnostics. Recent outside labs may also be reviewed during your physician consultation.</p><ul class="hairline-list"><li><strong>Hormone &amp; Endocrine Core</strong><span>Total &amp; Free Testosterone, Estradiol (E2), LH, FSH, SHBG, and DHEA-S to map true bioavailable hormone status.</span></li><li><strong>Thyroid &amp; Metabolic Markers</strong><span>TSH, Free T3, Free T4, HbA1c, fasting insulin, and lipid profile to align energy and body composition.</span></li><li><strong>Safety &amp; Hematologic Baseline</strong><span>CBC with hematocrit, Comprehensive Metabolic Panel (CMP), and PSA screening for safe longitudinal TRT monitoring.</span></li><li><strong>Quarterly Re-Evaluation</strong><span>Scheduled follow-up lab panels keep therapy precisely calibrated as your physiology adapts.</span></li></ul><p class="drawer-note">Inclusions and laboratory costs are explained clearly before treatment begins. Available in Jupiter, FL and via Florida telehealth.</p><button type="button" class="submit-btn" id="drawer-to-intake">Request Lab &amp; Consultation Intake</button>';
      drawerBody.querySelector("#drawer-to-intake").addEventListener("click", () => openDrawer("intake"));
    } else if (type === "protocols") {
      drawerEyebrow.textContent = "Suite 02 · Physician-Led Care";
      drawerTitle.textContent = "Longevity Protocols";
      const tabs = document.createElement("div");
      tabs.className = "protocol-tabs";
      const content = document.createElement("div");
      const renderTab = (key) => {
        const data = PROTOCOLS[key];
        tabs.querySelectorAll(".protocol-tab").forEach((b) => b.classList.toggle("is-active", b.dataset.key === key));
        const itemsHtml = data.items.map((it) => "<li><strong>" + it.name + "</strong><span>" + it.desc + "</span></li>").join("");
        content.innerHTML = '<p class="drawer-lead">' + data.lead + '</p><ul class="hairline-list">' + itemsHtml + '</ul><p class="drawer-note">Led by Dr. Timothy W. Mackey · 609 N Hepburn Ave Ste 106, Jupiter, FL 33458. Consultation does not guarantee a prescription.</p><button type="button" class="submit-btn" id="proto-to-intake">Schedule Private Consultation</button>';
        content.querySelector("#proto-to-intake").addEventListener("click", () => openDrawer("intake"));
      };
      Object.keys(PROTOCOLS).forEach((key) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "protocol-tab";
        b.dataset.key = key;
        b.textContent = PROTOCOLS[key].title;
        b.addEventListener("click", () => renderTab(key));
        tabs.appendChild(b);
      });
      drawerBody.append(tabs, content);
      renderTab("trt");
    } else if (type === "intake") {
      drawerEyebrow.textContent = "Private Clinic & Florida Telehealth";
      drawerTitle.textContent = "Consultation & Lab Intake";
      drawerBody.innerHTML = '<p class="drawer-lead">Request a private consultation with Dr. Timothy W. Mackey\'s team in Jupiter, FL or via statewide Florida telehealth. Prefer to speak directly? Call or text <a href="tel:+15612778260" style="color:var(--gold);text-decoration:none;border-bottom:1px solid var(--gold-dim);">(561) 277-8260</a> (Mon–Fri, 9:00 a.m.–5:00 p.m.).</p><form class="intake-form" id="intake-form"><div class="field"><label for="f-name">Full Name</label><input id="f-name" name="name" type="text" required placeholder="Your full name" /></div><div class="field"><label for="f-contact">Email or Mobile Number</label><input id="f-contact" name="contact" type="text" required placeholder="name@domain.com or (561) 555-0192" /></div><div class="field"><label for="f-format">Preferred Care Format</label><select id="f-format" name="format"><option value="Jupiter In-Clinic">Jupiter Private Clinic (609 N Hepburn Ave Ste 106)</option><option value="Florida Telehealth">Florida Statewide Telehealth</option></select></div><div class="field"><label for="f-focus">Primary Clinical Focus</label><select id="f-focus" name="focus"><option value="Men\'s TRT">Men\'s TRT &amp; Hormone Optimization</option><option value="Women\'s Hormone Care">Women\'s Hormone Care</option><option value="Peptide Therapy">Peptide Therapy Evaluation</option><option value="Medical Weight Loss">Medical Weight Management</option><option value="hCG Evaluation">hCG &amp; Fertility Evaluation</option></select></div><div class="field"><label for="f-labs">Recent Bloodwork Status</label><select id="f-labs" name="labs"><option value="Need clinic lab order">I would like NovaGenix to arrange baseline labs</option><option value="Have recent outside labs">I have recent outside labs to review (within 90 days)</option><option value="Questions first">I have questions before scheduling labs</option></select></div><button type="submit" class="submit-btn">Prepare Private Intake Request</button></form><p class="drawer-note">Please do not include sensitive medical details in this preview inquiry. This form does not establish a physician-patient relationship or guarantee a prescription. For medical emergencies, call 911.</p>';
      const form = drawerBody.querySelector("#intake-form");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const name = String(fd.get("name") || "").trim();
        const format = String(fd.get("format") || "");
        const focus = String(fd.get("focus") || "");
        const labs = String(fd.get("labs") || "");
        const mailtoBody = encodeURIComponent("Hello NovaGenix Team,\n\nI would like to request a private consultation.\n\nName: " + name + "\nFormat: " + format + "\nFocus: " + focus + "\nLabs: " + labs + "\n\nThank you.");
        const safeName = name.replace(/</g, "&lt;");
        drawerBody.innerHTML = '<div class="intake-confirmation"><h3>Inquiry Prepared</h3><p>Thank you, ' + safeName + '. Your consultation preferences (' + focus + " · " + format + ') are ready.</p><p>Connect directly with our Jupiter clinic team Monday–Friday, 9:00 a.m.–5:00 p.m.:</p><div class="caption-links" style="margin-top:16px;"><a class="editorial-link" href="tel:+15612778260">Call (561) 277-8260</a><a class="editorial-link" href="mailto:info@novagenix.org?subject=Private%20Consultation%20Request&body=' + mailtoBody + '">Email info@novagenix.org</a></div></div><p class="drawer-note">609 N Hepburn Ave Ste 106, Jupiter, FL 33458 · BBB Accredited A+</p>';
      });
    }
    drawerEl.classList.add("is-open");
    drawerEl.setAttribute("aria-hidden", "false");
    drawerBackdrop.classList.add("is-open");
  }

  function closeDrawer() {
    drawerEl.classList.remove("is-open");
    drawerEl.setAttribute("aria-hidden", "true");
    drawerBackdrop.classList.remove("is-open");
  }

  cameraEl.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a, input, select")) return;
    isDragging = true;
    dragStartX = e.clientX;
    dragStartPan = targetPan;
    cameraEl.classList.add("is-dragging");
    if (activeVideo && activeVideo.paused) activeVideo.play().catch(() => {});
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDragging || maxPanPx <= 0) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 10) markInteracted();
    panTo(dragStartPan - dx / (maxPanPx * 2));
  });

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    cameraEl.classList.remove("is-dragging");
  };
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  backBtn.addEventListener("click", () => { markInteracted(); goToScene("arrival"); });
  navButtons.forEach((btn) => btn.addEventListener("click", () => { markInteracted(); goToScene(btn.dataset.scene); }));
  drawerClose.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);

  const openDir = () => { markInteracted(); if (typeof dirDialog.showModal === "function") dirDialog.showModal(); };
  markBtn.addEventListener("click", openDir);
  mobileSuitesBtn.addEventListener("click", openDir);
  dirClose.addEventListener("click", () => dirDialog.close());
  dirDialog.querySelectorAll(".dir-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => { dirDialog.close(); goToScene(btn.dataset.scene); });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeDrawer(); if (dirDialog.open) dirDialog.close(); }
  });
  window.addEventListener("resize", layoutFrame);

  layoutFrame();
  goToScene("arrival");
})();