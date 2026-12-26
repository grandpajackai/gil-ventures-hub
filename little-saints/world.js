const SCENES = {
  arrival: {
    id: "arrival",
    label: "Candlelit Botanical Lounge",
    poster: "assets/posters/arrival.jpg",
    video: "assets/video/arrival.mp4",
    initialFocusX: 0.54,
    intro: {
      eyebrow: "DRY JANUARY · PLANT MAGIC",
      title: "Good Spirits. Great Cocktails.",
      body: "Step inside Little Saints’ candlelit botanical tasting house. Non-alcoholic craft cocktails and spirits enhanced with organic Reishi, Lion’s Mane, Damiana, and botanical terpenes — all the evening ritual, none of the hangover.",
      meta: "Choose a threshold ahead to enter the Tasting Bar, Conservatory, or Bottle Vault.",
      actions: [
        { label: "Enter Tasting Bar", goto: "bar" },
        { label: "Explore Conservatory", goto: "conservatory" },
        { label: "Open Bottle Vault", goto: "vault" },
      ],
    },
    hotspots: [
      {
        type: "door",
        x: 29,
        y: 12,
        w: 17,
        h: 58,
        plaque: "TASTING BAR",
        hint: "Enter →",
        goto: "bar",
      },
      {
        type: "door",
        x: 51,
        y: 10,
        w: 20,
        h: 64,
        plaque: "CONSERVATORY",
        hint: "Enter →",
        goto: "conservatory",
      },
      {
        type: "door",
        x: 78,
        y: 12,
        w: 17,
        h: 64,
        plaque: "BOTTLE VAULT",
        hint: "Enter →",
        goto: "vault",
      },
    ],
  },

  bar: {
    id: "bar",
    label: "Mixology & Tasting Bar",
    poster: "assets/posters/bar.jpg",
    video: "assets/video/bar.mp4",
    initialFocusX: 0.48,
    intro: {
      eyebrow: "ROOM 02 · MIXOLOGY & TASTING BAR",
      title: "Poured Over Hand-Carved Ice",
      body: "Cocktail flavor comes first. Select any glass on the marble counter or the bartender’s pour for tasting notes, botanical serve specs, and at-home Dry January recipes.",
      meta: "Zero sugar · Zero alcohol · Does not taste like mushrooms.",
      actions: [
        { label: "Negroni Spritz Recipe", select: "negroni" },
        { label: "Visit Conservatory", goto: "conservatory" },
        { label: "Build Ritual Pack", openDrawer: true },
      ],
    },
    hotspots: [
      {
        id: "paloma",
        type: "point",
        x: 19,
        y: 54,
        label: "Paloma",
        eyebrow: "CANNED COCKTAIL · BRIGHT & CRISP",
        title: "Sparkling Paloma",
        body: "Sun-ripened pink grapefruit, zesty lime, and agave-inspired botanical snap with a delicate sea-salt rim. Infused with organic Reishi extract and citrus terpenes for an effortless evening exhale.",
        meta: "Serve chilled in a salt-rimmed coupe with fresh pink grapefruit wedge.",
        actions: [
          { label: "Add Paloma 4-Pack to Ritual", addSku: "paloma-4pk" },
          { label: "Next: Negroni Spritz", select: "negroni" },
        ],
      },
      {
        id: "negroni",
        type: "point",
        x: 45,
        y: 48,
        label: "Negroni Spritz",
        eyebrow: "SIGNATURE POUR · BITTER ORANGE & HERBS",
        title: "Negroni Spritz",
        body: "Our flagship aperitivo ritual: bitter Italian orange peel, wild botanical herbs, and crisp sparkling effervescence over a single clear crystal ice block. Delivers the unmistakable first-sip warmth without the alcohol.",
        meta: "Pour over large crystal ice · Express fresh orange peel oil over the glass.",
        actions: [
          { label: "Add Negroni Spritz 4-Pack", addSku: "negroni-4pk" },
          { label: "Next: Ginger Mule", select: "mule" },
        ],
      },
      {
        id: "mule",
        type: "point",
        x: 70,
        y: 58,
        label: "Ginger Mule",
        eyebrow: "CANNED COCKTAIL · FIERY & REFRESHING",
        title: "Ginger Mule",
        body: "Cold-pressed fiery ginger root balanced with bright lime and cooling herbal terpenes. Poured over crushed ice in chilled copper for a vibrant, invigorating lift.",
        meta: "Serve over crushed ice with fresh lime wheel and slapped mint.",
        actions: [
          { label: "Add Ginger Mule 4-Pack", addSku: "mule-4pk" },
          { label: "Visit Bottle Vault", goto: "vault" },
        ],
      },
      {
        id: "guests",
        type: "point",
        x: 82,
        y: 38,
        label: "Magic Hour",
        eyebrow: "THE EVENING FEELING · NATURE'S DOPAMINE",
        title: "Present, Relaxed, Still You",
        body: "Most guests describe a subtle, happy lift — shoulders dropping, conversation sharpening, and sleep staying deeply restorative. Crafted by founder Megan Klein with master mixologists and neuroscientists.",
        meta: "“I never wanted to stop drinking. I just wanted something better than alcohol.”",
        actions: [
          { label: "Explore the Botanicals", goto: "conservatory" },
          { label: "Open Ritual Pack", openDrawer: true },
        ],
      },
    ],
  },

  conservatory: {
    id: "conservatory",
    label: "Reishi & Botanical Conservatory",
    poster: "assets/posters/conservatory.jpg",
    video: "assets/video/conservatory.mp4",
    initialFocusX: 0.48,
    intro: {
      eyebrow: "ROOM 03 · BOTANICAL CONSERVATORY",
      title: "Nature’s Dopamine",
      body: "Our functional mushrooms are cultivated on a USDA Organic farm in California and extracted with clean ultrasound technology to preserve 70% beta-glucan potency — then harmonized with Damiana and pure plant terpenes.",
      meta: "Select any specimen on the walnut apothecary table to inspect its role.",
      actions: [
        { label: "Inspect Organic Reishi", select: "reishi" },
        { label: "Enter Bottle Vault", goto: "vault" },
      ],
    },
    hotspots: [
      {
        id: "reishi",
        type: "point",
        x: 16,
        y: 52,
        label: "Organic Reishi",
        eyebrow: "CALM · 70% BETA-GLUCAN POTENCY",
        title: "Organic Reishi Mushroom",
        body: "Revered for centuries as the mushroom of stillness. Our California-grown ultrasound extract activates your parasympathetic wind-down — your built-in permission slip to exhale after a full day.",
        meta: "Extracted cleanly for zero earthy mushroom flavor in the glass.",
        actions: [
          { label: "Next: Lion’s Mane", select: "lionsmane" },
          { label: "Taste at the Bar", goto: "bar" },
        ],
      },
      {
        id: "lionsmane",
        type: "point",
        x: 31,
        y: 58,
        label: "Lion’s Mane",
        eyebrow: "FOCUS · COGNITIVE CLARITY",
        title: "Organic Lion’s Mane",
        body: "Cascading coral-like fruiting bodies prized for cognitive clarity and elevated presence. Sharpens conversation and keeps evening moments vivid without impairing sleep architecture.",
        meta: "Pairs with Reishi to balance calm with crisp mental presence.",
        actions: [
          { label: "Next: Damiana", select: "damiana" },
          { label: "Open Bottle Vault", goto: "vault" },
        ],
      },
      {
        id: "damiana",
        type: "point",
        x: 48,
        y: 56,
        label: "Damiana",
        eyebrow: "MOOD · WARMTH & EASE",
        title: "Golden Damiana Blossom",
        body: "A golden flowering botanical traditionally used to lift mood, ease tension, and heighten sensory warmth. Brings the sociable glow of a first cocktail without a drop of ethanol.",
        meta: "The botanical bridge between unwinding and feeling effortlessly alive.",
        actions: [
          { label: "Next: Plant Terpenes", select: "terpenes" },
          { label: "Build Ritual Pack", openDrawer: true },
        ],
      },
      {
        id: "terpenes",
        type: "point",
        x: 72,
        y: 66,
        label: "Botanical Terpenes",
        eyebrow: "AROMATICS · COCKTAIL COMPLEXITY",
        title: "Citrus & Botanical Terpenes",
        body: "If functional mushrooms are the orchestra, terpenes are the conductor — lending crisp juniper pine, blood orange zest, smoky palo santo, and spiced oak aroma to every pour.",
        meta: "Formulated with master mixologists, food scientists, and neuroscientists.",
        actions: [
          { label: "Explore the Bottle Vault", goto: "vault" },
        ],
      },
    ],
  },

  vault: {
    id: "vault",
    label: "Dry January Bottle Vault",
    poster: "assets/posters/vault.jpg",
    video: "assets/video/vault.mp4",
    initialFocusX: 0.44,
    intro: {
      eyebrow: "ROOM 04 · DRY JANUARY BOTTLE VAULT",
      title: "The Botanical Cellar",
      body: "Inspect St. Ember, St. Juniper, St. Oak, and our chilled spritz cans on the pairing island — or compose your custom Dry January Ritual Pack.",
      meta: "Non-alcoholic spirits built for mixing or sipping slowly over crystal ice.",
      actions: [
        { label: "Build Dry January Ritual Pack", openDrawer: true },
        { label: "Inspect St. Ember", select: "st-ember" },
        { label: "Return to Tasting Bar", goto: "bar" },
      ],
    },
    hotspots: [
      {
        id: "st-ember",
        type: "point",
        x: 21,
        y: 42,
        label: "St. Ember",
        eyebrow: "BOTANICAL SPIRIT · MEZCAL-INSPIRED",
        title: "St. Ember",
        body: "Smoky ginger, palo santo, warm cardamom, and subtle chili heat. Designed for smoky Ember Margaritas, spicy Palomas, or slow sipping over a single cube with charred grapefruit.",
        meta: "750mL · $49.99 · Featured in the Sundowner Set.",
        actions: [
          { label: "Add St. Ember to Ritual Pack", addSku: "st-ember" },
          { label: "Next: St. Juniper", select: "st-juniper" },
        ],
      },
      {
        id: "st-juniper",
        type: "point",
        x: 33,
        y: 42,
        label: "St. Juniper",
        eyebrow: "BOTANICAL SPIRIT · GIN-INSPIRED",
        title: "St. Juniper",
        body: "Crisp wild juniper berry, bright citrus peel, and dry herbal complexity. Verified fans swear it is nearly indistinguishable from classic gin in a highball tonic or botanical martini.",
        meta: "750mL · $49.99 · Zero sugar, full juniper snap.",
        actions: [
          { label: "Add St. Juniper to Ritual Pack", addSku: "st-juniper" },
          { label: "Next: St. Oak", select: "st-oak" },
        ],
      },
      {
        id: "st-oak",
        type: "point",
        x: 45,
        y: 42,
        label: "St. Oak",
        eyebrow: "BOTANICAL SPIRIT · WHISKEY-INSPIRED",
        title: "St. Oak",
        body: "Toasted oak, rich Madagascar vanilla, and warm baking spice. Built for Oak Boulevardiers, Old Fashioneds, and fireside sipping on crisp January nights.",
        meta: "750mL · $49.99 · Deep oak warmth, zero hangover.",
        actions: [
          { label: "Add St. Oak to Ritual Pack", addSku: "st-oak" },
          { label: "Open Ritual Pack Builder", openDrawer: true },
        ],
      },
      {
        id: "spritz-cans",
        type: "point",
        x: 84,
        y: 34,
        label: "Chilled Spritzes",
        eyebrow: "READY TO DRINK · BEST SELLERS SET",
        title: "Chilled Botanical Spritzes",
        body: "Negroni Spritz, Paloma, and Ginger Mule — ready to chill, crack, and pour into your favorite glass. Available individually in 4-packs or together in the 12-can Best Sellers Set ($49.99).",
        meta: "Chill, open, and pour · Nature’s dopamine in every can.",
        actions: [
          { label: "Add Best Sellers 12-Pack ($49.99)", addSku: "bestsellers-12pk" },
          { label: "Open Ritual Pack Builder", openDrawer: true },
        ],
      },
    ],
  },
};

const CATALOG = [
  { id: "st-ember", name: "St. Ember (750mL)", sub: "Mezcal-inspired · Smoky ginger, palo santo, cardamom", price: 49.99, serves: 16 },
  { id: "st-juniper", name: "St. Juniper (750mL)", sub: "Gin-inspired · Crisp juniper, bright citrus botanicals", price: 49.99, serves: 16 },
  { id: "st-oak", name: "St. Oak (750mL)", sub: "Whiskey-inspired · Toasted oak, vanilla, warm spice", price: 49.99, serves: 16 },
  { id: "negroni-4pk", name: "Negroni Spritz (4-Pack)", sub: "Bitter orange, wild herbs, crisp bubbles", price: 18.99, serves: 4 },
  { id: "paloma-4pk", name: "Paloma (4-Pack)", sub: "Pink grapefruit, fresh lime, agave-style snap", price: 18.99, serves: 4 },
  { id: "mule-4pk", name: "Ginger Mule (4-Pack)", sub: "Fiery organic ginger, lime, herbal finish", price: 18.99, serves: 4 },
  { id: "bestsellers-12pk", name: "Best Sellers Set (12 Cans)", sub: "4 Negroni Spritz · 4 Paloma · 4 Ginger Mule", price: 49.99, serves: 12 },
];

const state = {
  scene: "arrival",
  panX: 0, // -1 .. 1 normalized pan offset
  targetPanX: 0,
  frameW: 1600,
  frameH: 900,
  maxPanPx: 0,
  dragging: false,
  dragStartX: 0,
  dragStartPan: 0,
  dragMoved: false,
  interacted: false,
  pack: { "negroni-4pk": 1, "st-ember": 1 },
  activeHotspot: null,
};

const stageEl = document.getElementById("stage");
const cameraEl = document.getElementById("camera");
const frameEl = document.getElementById("frame");
const screenEl = document.getElementById("screen");
const posterEl = document.getElementById("poster");
const layerEl = document.getElementById("layer");
const captionEl = document.getElementById("caption");
const backBtn = document.getElementById("back");
const brandTitleEl = document.getElementById("brand-title");
const guideEl = document.getElementById("guide");
const markBtn = document.getElementById("mark");
const roomsTrigger = document.getElementById("rooms-trigger");
const ritualTrigger = document.getElementById("ritual-trigger");
const packCountEl = document.getElementById("pack-count");
const roomDialog = document.getElementById("room-dialog");
const closeRoomDialog = document.getElementById("close-room-dialog");
const ritualDrawer = document.getElementById("ritual-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const closeDrawerBtn = document.getElementById("close-drawer");
const drawerItemsEl = document.getElementById("drawer-items");
const clearPackBtn = document.getElementById("clear-pack");

let activeVideo = null;

function layoutFrame() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const plateAspect = 16 / 9;
  const isMobile = vw < 768;

  // Size #frame to exact 16:9 plate aspect; wideOnMobile enables smooth horizontal drag-to-pan on phones
  let h = vh;
  let w = h * plateAspect;
  if (w < vw) {
    w = vw;
    h = w / plateAspect;
  }
  // Give desktop a gentle 6% pan margin for living camera feel; mobile naturally overflows horizontally
  if (!isMobile && w < vw * 1.06) {
    w = vw * 1.06;
    h = w / plateAspect;
  }

  state.frameW = w;
  state.frameH = h;
  state.maxPanPx = Math.max(0, (w - vw) / 2);

  frameEl.style.width = `${w}px`;
  frameEl.style.height = `${h}px`;
  applyCameraTransform();
}

function applyCameraTransform() {
  const px = -state.panX * state.maxPanPx;
  frameEl.style.transform = `translate3d(calc(-50% + ${px.toFixed(1)}px), -50%, 0)`;
}

function centerOnPlateX(normX) {
  // normX is 0..1 across the plate; map to -1..1 pan
  const desired = Math.max(-1, Math.min(1, (normX - 0.5) * 2));
  state.targetPanX = desired;
}

function animateLoop() {
  if (!state.dragging) {
    state.panX += (state.targetPanX - state.panX) * 0.085;
    applyCameraTransform();
  }
  requestAnimationFrame(animateLoop);
}

function mountLivingVideo(scene) {
  posterEl.src = scene.poster;

  const incoming = document.createElement("video");
  incoming.src = scene.video;
  incoming.poster = scene.poster;
  incoming.autoplay = true;
  incoming.muted = true;
  incoming.defaultMuted = true;
  incoming.loop = true;
  incoming.playsInline = true;
  incoming.setAttribute("muted", "");
  incoming.setAttribute("playsinline", "");
  incoming.setAttribute("autoplay", "");
  incoming.setAttribute("loop", "");
  incoming.preload = "auto";

  screenEl.appendChild(incoming);

  let swapped = false;
  const finishSwap = () => {
    if (swapped) return;
    swapped = true;
    incoming.classList.add("live");
    const outgoing = activeVideo;
    activeVideo = incoming;
    if (outgoing && outgoing !== incoming) {
      setTimeout(() => {
        try {
          outgoing.pause();
          outgoing.remove();
        } catch {}
      }, 380);
    }
  };

  const playPromise = incoming.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {
      // Fallback still reveals frame if autoplay was deferred
      finishSwap();
    });
  }

  // Zero-black-frame swap: wait until incoming video has painted a real frame
  if (typeof incoming.requestVideoFrameCallback === "function") {
    incoming.requestVideoFrameCallback(() => finishSwap());
  } else {
    incoming.addEventListener("loadeddata", () => requestAnimationFrame(finishSwap), { once: true });
  }
  // Safety net so slow codecs never stall transition
  setTimeout(finishSwap, 900);
}

function renderCaption(data) {
  captionEl.classList.remove("visible");
  requestAnimationFrame(() => {
    const actionsHtml = (data.actions || [])
      .map((a, idx) => `<button type="button" class="cap-link" data-act="${idx}">${a.label}</button>`)
      .join("");

    captionEl.innerHTML = `
      <p class="cap-eyebrow">${data.eyebrow}</p>
      <h1 class="cap-title">${data.title}</h1>
      <p class="cap-body">${data.body}</p>
      ${data.meta ? `<p class="cap-meta">${data.meta}</p>` : ""}
      ${actionsHtml ? `<div class="cap-actions">${actionsHtml}</div>` : ""}
    `;

    captionEl.querySelectorAll("[data-act]").forEach((btn) => {
      const act = data.actions[Number(btn.dataset.act)];
      btn.addEventListener("click", () => {
        markInteracted();
        if (act.goto) goToScene(act.goto);
        if (act.select) selectHotspotById(act.select);
        if (act.openDrawer) openDrawer();
        if (act.addSku) {
          addToPack(act.addSku);
          openDrawer();
        }
      });
    });

    requestAnimationFrame(() => captionEl.classList.add("visible"));
  });
}

function renderHotspots(scene) {
  layerEl.innerHTML = "";
  for (const h of scene.hotspots) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `hotspot ${h.type}`;
    if (h.id) btn.dataset.hotspotId = h.id;

    if (h.type === "door") {
      btn.style.left = `${h.x}%`;
      btn.style.top = `${h.y}%`;
      btn.style.width = `${h.w}%`;
      btn.style.height = `${h.h}%`;
      btn.innerHTML = `
        <span class="door-plaque">${h.plaque}</span>
        <span class="door-hint">${h.hint}</span>
      `;
      btn.addEventListener("click", (e) => {
        if (state.dragMoved) return;
        e.stopPropagation();
        markInteracted();
        goToScene(h.goto);
      });
    } else {
      btn.style.left = `${h.x}%`;
      btn.style.top = `${h.y}%`;
      btn.innerHTML = `
        <span class="pin-dot"></span>
        <span class="pin-label">${h.label}</span>
      `;
      btn.addEventListener("click", (e) => {
        if (state.dragMoved) return;
        e.stopPropagation();
        markInteracted();
        selectHotspot(h, btn);
      });
    }
    layerEl.appendChild(btn);
  }
}

function selectHotspot(h, btnEl) {
  state.activeHotspot = h.id;
  layerEl.querySelectorAll(".hotspot.point").forEach((el) => el.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  centerOnPlateX(h.x / 100);
  renderCaption(h);
}

function selectHotspotById(id) {
  const scene = SCENES[state.scene];
  const h = scene.hotspots.find((item) => item.id === id);
  const btn = layerEl.querySelector(`[data-hotspot-id="${id}"]`);
  if (h) selectHotspot(h, btn);
}

function goToScene(sceneId) {
  const scene = SCENES[sceneId];
  if (!scene) return;

  state.scene = sceneId;
  state.activeHotspot = null;
  stageEl.dataset.scene = sceneId;

  const isArrival = sceneId === "arrival";
  backBtn.hidden = isArrival;
  brandTitleEl.style.display = isArrival ? "flex" : "none";
  ritualTrigger.hidden = isArrival;

  centerOnPlateX(scene.initialFocusX);
  mountLivingVideo(scene);
  renderHotspots(scene);
  renderCaption(scene.intro);

  roomDialog.querySelectorAll(".room-item").forEach((el) => {
    el.classList.toggle("current", el.dataset.goto === sceneId);
  });
}

function markInteracted() {
  if (!state.interacted) {
    state.interacted = true;
    guideEl.classList.add("hidden");
  }
}

/* Dry January Ritual Pack Drawer */
function addToPack(skuId, delta = 1) {
  const next = Math.max(0, (state.pack[skuId] || 0) + delta);
  if (next === 0) delete state.pack[skuId];
  else state.pack[skuId] = next;
  renderPack();
}

function renderPack() {
  let totalQty = 0;
  let totalServes = 0;
  let totalPrice = 0;

  drawerItemsEl.innerHTML = CATALOG.map((item) => {
    const qty = state.pack[item.id] || 0;
    totalQty += qty;
    totalServes += qty * item.serves;
    totalPrice += qty * item.price;
    return `
      <div class="pack-row">
        <div class="pack-info">
          <h3>${item.name}</h3>
          <p>${item.sub}</p>
        </div>
        <div class="pack-controls">
          <span class="pack-price">$${item.price.toFixed(2)}</span>
          <button type="button" class="qty-btn" data-sku="${item.id}" data-delta="-1" aria-label="Remove one ${item.name}">−</button>
          <span class="qty-val">${qty}</span>
          <button type="button" class="qty-btn" data-sku="${item.id}" data-delta="1" aria-label="Add one ${item.name}">+</button>
        </div>
      </div>
    `;
  }).join("");

  drawerItemsEl.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      addToPack(btn.dataset.sku, Number(btn.dataset.delta));
    });
  });

  packCountEl.textContent = String(totalQty);
  document.getElementById("summary-count").textContent = `${totalQty} ${totalQty === 1 ? "selection" : "selections"}`;
  document.getElementById("summary-serves").textContent = `${totalServes} evening pours`;
  document.getElementById("summary-price").textContent = `$${totalPrice.toFixed(2)}`;
  document.getElementById("summary-tier").textContent =
    totalQty >= 3
      ? "Full Dry January Ritual unlocked — covers weeknight pours & weekend hosting."
      : `Add ${3 - totalQty} more ${3 - totalQty === 1 ? "selection" : "selections"} to complete a full-month evening ritual.`;
}

function openDrawer() {
  renderPack();
  ritualDrawer.classList.add("open");
  ritualDrawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  ritualDrawer.classList.remove("open");
  ritualDrawer.setAttribute("aria-hidden", "true");
}

/* Pointer Drag-to-Pan on #camera */
cameraEl.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button, a")) return;
  state.dragging = true;
  state.dragMoved = false;
  state.dragStartX = e.clientX;
  state.dragStartPan = state.panX;
  cameraEl.classList.add("dragging");
  cameraEl.setPointerCapture(e.pointerId);
});

cameraEl.addEventListener("pointermove", (e) => {
  if (!state.dragging || state.maxPanPx <= 1) return;
  const dx = e.clientX - state.dragStartX;
  if (Math.abs(dx) > 6) {
    state.dragMoved = true;
    markInteracted();
  }
  const nextPan = Math.max(-1, Math.min(1, state.dragStartPan - dx / state.maxPanPx));
  state.panX = nextPan;
  state.targetPanX = nextPan;
  applyCameraTransform();
});

const endDrag = () => {
  state.dragging = false;
  cameraEl.classList.remove("dragging");
  setTimeout(() => { state.dragMoved = false; }, 50);
};
cameraEl.addEventListener("pointerup", endDrag);
cameraEl.addEventListener("pointercancel", endDrag);

/* Navigation & Chrome Events */
backBtn.addEventListener("click", () => {
  markInteracted();
  goToScene("arrival");
});

const openRoomDialog = () => {
  markInteracted();
  if (!roomDialog.open) roomDialog.showModal();
};
markBtn.addEventListener("click", openRoomDialog);
roomsTrigger.addEventListener("click", openRoomDialog);
closeRoomDialog.addEventListener("click", () => roomDialog.close());
roomDialog.addEventListener("click", (e) => {
  if (e.target === roomDialog) roomDialog.close();
});
roomDialog.querySelectorAll(".room-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    roomDialog.close();
    goToScene(btn.dataset.goto);
  });
});

ritualTrigger.addEventListener("click", openDrawer);
closeDrawerBtn.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
clearPackBtn.addEventListener("click", () => {
  state.pack = {};
  renderPack();
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDrawer();
    if (roomDialog.open) roomDialog.close();
  }
});

window.addEventListener("resize", layoutFrame);

/* Boot */
layoutFrame();
renderPack();
goToScene("arrival");
requestAnimationFrame(animateLoop);
