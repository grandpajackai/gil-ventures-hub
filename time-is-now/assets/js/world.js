(function () {
  var PLATE_RATIO = 16 / 9;
  var SCENES = {
    arrival: {
      id: 'arrival',
      num: '01',
      shortName: 'Estate Courtyard & Arrival',
      dirDesc: 'Twilight travertine terrace, zero-edge infinity pool, architectural pergola & fire bowls',
      poster: 'assets/media/arrival-poster.jpg',
      video: 'assets/media/arrival-loop.mp4',
      wideOnMobile: true,
      initialPan: 0.46,
      eyebrow: 'FORT LAUDERDALE TO BOCA RATON · EST. 2015',
      title: 'The Time Is Now',
      body: 'Artificial turf, custom pools, shade pergolas, and full outdoor living — designed and built start to finish by our 5 in-house crews across Broward and Palm Beach.',
      quote: '5.0 Stars · 167 Google Reviews · 100K+ follow our builds on Instagram',
      links: [
        { label: 'Resort Pool & Fire Lounge', action: 'scene', target: 'pool' },
        { label: 'Outdoor Kitchen Pavilion', action: 'scene', target: 'kitchen' },
        { label: '3D Design Studio', action: 'scene', target: 'studio' },
        { label: 'Book Free Yard Walk', action: 'consult' }
      ],
      hotspots: [
        { id: 'to-pool', x: 26, y: 46, label: 'Resort Pool & Fire Lounge', sub: 'Zero-edge pool & sunken firepit', action: 'scene', target: 'pool' },
        { id: 'to-studio', x: 54, y: 48, label: '3D Design Studio', sub: 'Blueprints & material palette', action: 'scene', target: 'studio' },
        { id: 'to-kitchen', x: 80, y: 45, label: 'Outdoor Kitchen Pavilion', sub: 'Limestone grill & marble bar', action: 'scene', target: 'kitchen' }
      ]
    },
    pool: {
      id: 'pool',
      num: '02',
      shortName: 'Resort Pool, Spa & Sunken Fire Lounge',
      dirDesc: 'Zero-edge pool, cascading stone spillover spa, sunken travertine firepit & tropical lighting',
      poster: 'assets/media/pool-poster.jpg',
      video: 'assets/media/pool-loop.mp4',
      wideOnMobile: true,
      initialPan: 0.48,
      eyebrow: 'CUSTOM POOLS, HARDSCAPES & LIGHTING',
      title: 'Pool & Sunken Fire Lounge',
      body: 'Sleek modern geometric pools, cascading raised spillover spas, travertine fire lounges, and architectural landscape lighting engineered for South Florida nights.',
      quote: '“They completely overhauled our backyard with a full outdoor kitchen, TV area, pergola, turf playing field and stunning landscape around the entire area.” — Marisa S.',
      links: [
        { label: 'Select Stone & Turf Palette', action: 'palette', section: 'material' },
        { label: 'Visit Outdoor Kitchen', action: 'scene', target: 'kitchen' },
        { label: 'Book Free Yard Walk', action: 'consult' }
      ],
      hotspots: [
        { id: 'spa-cascade', x: 24, y: 43, label: 'Spillover Spa & Pool', sub: 'Custom in-ground builds', eyebrow: 'CUSTOM POOL BUILDER & DESIGNER', title: 'Zero-Edge Pool & Spillover Spa', body: 'From modern geometric pools to resort-style retreats with raised stone spillover spas and underwater architectural lighting — built end-to-end by one accountable in-house team.', quote: 'Licensed & insured across Broward and Palm Beach since 2015.' },
        { id: 'fire-lounge', x: 62, y: 52, label: 'Sunken Fire Lounge', sub: 'Travertine & marble hardscapes', eyebrow: 'DECKS, PATIOS & HARDSCAPES', title: 'Travertine Sunken Firepit', body: 'Hand-laid ivory travertine, marble, and porcelain patios paired with custom sunken fire lounges designed for year-round South Florida evening hosting.', quote: '“Matt communicated daily with clear updates.” — Marisa S., Google Review' },
        { id: 'tropical-turf', x: 78, y: 38, label: 'Tropical Turf & Uplighting', sub: 'UV-resistant Florida turf', eyebrow: 'ARTIFICIAL TURF & LANDSCAPE LIGHTING', title: 'Maintenance-Free Turf & Palms', body: 'Premium UV-resistant synthetic turf engineered for Florida heat and heavy rainfall, framed by tropical palms, privacy hedges, and low-voltage architectural uplighting.', quote: '“No more weeds, fungus, fertilizers or exorbitant water bills.” — Lee H., Google Review' }
      ]
    },
    kitchen: {
      id: 'kitchen',
      num: '03',
      shortName: 'Bespoke Outdoor Kitchen & Pavilion Bar',
      dirDesc: 'Stacked limestone & walnut grill station, veined marble island bar & custom shade pergola',
      poster: 'assets/media/kitchen-poster.jpg',
      video: 'assets/media/kitchen-loop.mp4',
      wideOnMobile: true,
      initialPan: 0.50,
      eyebrow: 'OUTDOOR KITCHENS, PERGOLAS & HOSTING',
      title: 'Outdoor Kitchen Pavilion',
      body: 'Custom honed limestone and walnut cabinetry, built-in stainless grill islands, marble hosting bars, and architectural shade pergolas built for South Florida coastal conditions.',
      quote: '“They cleaned up after themselves and left everything looking beautiful.” — Sarah V., Google Review',
      links: [
        { label: 'Configure Kitchen & Pergola', action: 'palette' },
        { label: 'Enter 3D Design Studio', action: 'scene', target: 'studio' },
        { label: 'Book Free Yard Walk', action: 'consult' }
      ],
      hotspots: [
        { id: 'grill-station', x: 20, y: 45, label: 'Built-In Grill Station', sub: 'Limestone & walnut cabinetry', eyebrow: '100% IN-HOUSE INSTALLATION', title: 'Chef’s Limestone Grill Island', body: 'Weather-rated limestone masonry, warm walnut finishes, and commercial-grade built-in grilling stations — with permits handled and full clean-up by our own crews.', quote: '5 dedicated in-house crews — zero subcontractor handoffs.' },
        { id: 'shade-pergola', x: 52, y: 22, label: 'Architectural Pergola', sub: 'Aluminum & wood shade structures', eyebrow: 'PERGOLA DESIGN & BUILDER', title: 'Custom Shade Pergola', body: 'Attached and freestanding pergolas in architectural aluminum or warm wood, engineered for Florida heat, storms, humidity, and integrated pendant & recessed lighting.', quote: 'Designed for comfort, shade, and year-round outdoor entertaining.' },
        { id: 'marble-bar', x: 75, y: 55, label: 'Marble Pavilion Bar', sub: 'Poolside dining & TV lounge', eyebrow: 'OUTDOOR LIVING DESIGN', title: 'Poolside Marble Bar', body: 'Honed marble islands connecting the kitchen pavilion straight to the pool deck, turf play areas, putting greens, and outdoor TV lounges.', quote: '“Our backyard has been transformed! Can’t recommend this company enough!” — Lee H.' }
      ]
    },
    studio: {
      id: 'studio',
      num: '04',
      shortName: '3D Design Studio & Consultation Table',
      dirDesc: 'Walk your yard with Matt, review 3D blueprints, and choose your stone, turf & budget scope',
      poster: 'assets/media/studio-poster.jpg',
      video: 'assets/media/studio-loop.mp4',
      wideOnMobile: true,
      initialPan: 0.48,
      eyebrow: '3D DESIGN & FREE ON-SITE YARD WALK',
      title: '3D Design Studio',
      body: 'Meet Matt, Co-owner & Landscape Designer. He walks your yard in person, plans to your target budget ($10k to $400k; most projects $20k–$30k), and renders larger estates in 3D before anything gets built.',
      quote: '“I’ll walk your yard myself and give you a clear plan and price. No pressure.” — Matt',
      links: [
        { label: 'Open Scope & Material Palette', action: 'palette' },
        { label: 'Book On-Site Design Consultation', action: 'consult' },
        { label: 'Call or Text Matt (954) 482-1221', action: 'tel' }
      ],
      hotspots: [
        { id: 'meet-matt', x: 47, y: 36, label: 'Meet Matt · Co-Owner', sub: 'Free on-site yard walk', eyebrow: 'YOUR FREE CONSULTATION', title: 'Matt Comes to Your Yard', body: 'Matt walks your property with you across Fort Lauderdale, Boca Raton, and surrounding Broward & Palm Beach neighborhoods, asks what you want to spend first, and gives you a clear plan and price before construction starts.', quote: '3600 NE 5th Ave, Oakland Park, FL 33334 · (954) 482-1221' },
        { id: 'blueprints', x: 58, y: 68, label: '3D Backyard Blueprints', sub: 'Open scope selector', action: 'palette' },
        { id: 'swatches', x: 82, y: 78, label: 'Travertine & Turf Swatches', sub: 'Choose material palette', action: 'palette', section: 'material' }
      ]
    }
  };

  var SCOPE_CHOICES = [
    'Artificial Turf Installation',
    'Custom Pool & Spillover Spa',
    'Shade Pergola & Pavilion',
    'Outdoor Kitchen & Bar',
    'Travertine / Marble Patio',
    'Architectural Lighting',
    'Putting Green / Sport Court',
    'Tropical Plants & Privacy Hedges'
  ];

  var STONE_CHOICES = [
    { name: 'Ivory Travertine', sub: 'Cool-foot South Florida classic', color: '#d8cbb8' },
    { name: 'Honed Coastal Limestone', sub: 'Warm architectural texture', color: '#c2b49f' },
    { name: 'Veined Calacatta Marble', sub: 'Pavilion bar & pool coping', color: '#e8e3da' },
    { name: 'Architectural Porcelain', sub: 'Ultra-modern large format', color: '#8c857b' }
  ];

  var TURF_CHOICES = [
    'Emerald UV-Resistant Turf',
    'Backyard Putting Green Turf',
    'Dark Bronze Aluminum Pergola',
    'Warm Cedar & Walnut Pavilion'
  ];

  var BUDGET_CHOICES = [
    '$10,000 – $20,000 (Focused Turf, Lighting or Walkway)',
    '$20,000 – $30,000 (Most Common Backyard Transformation)',
    '$30,000 – $75,000 (Multi-Zone Patio, Pergola, Turf & Kitchen)',
    '$75,000 – $150,000 (Custom Pool, Hardscape & 3D Design)',
    '$150,000 – $400,000 (Full Estate Design-Build + 3D Rendering)'
  ];

  var state = {
    sceneId: 'arrival',
    panNorm: 0.46,
    isDragging: false,
    dragStartX: 0,
    dragStartPan: 0.46,
    guideDismissed: false,
    selectedScopes: new Set(['Artificial Turf Installation', 'Outdoor Kitchen & Bar', 'Architectural Lighting']),
    selectedStone: 'Ivory Travertine',
    selectedTurf: 'Emerald UV-Resistant Turf',
    selectedBudget: '$20,000 – $30,000 (Most Common Backyard Transformation)'
  };

  var stage = document.getElementById('stage');
  var frame = document.getElementById('frame');
  var screen = document.getElementById('screen');
  var poster = document.getElementById('poster');
  var layer = document.getElementById('layer');
  var caption = document.getElementById('caption');
  var backBtn = document.getElementById('back');
  var topBrand = document.getElementById('topBrand');
  var guide = document.getElementById('guide');
  var markBtn = document.getElementById('mark');
  var directoryDialog = document.getElementById('directoryDialog');
  var directoryList = document.getElementById('directoryList');
  var paletteDrawer = document.getElementById('paletteDrawer');
  var consultDialog = document.getElementById('consultDialog');
  var consultForm = document.getElementById('consultForm');
  var consultNotes = document.getElementById('consultNotes');
  var consultConfirmation = document.getElementById('consultConfirmation');
  var confirmCopy = document.getElementById('confirmCopy');
  var confirmMailto = document.getElementById('confirmMailto');

  var activeVideo = null;
  var transitionToken = 0;

  function isMobileViewport() {
    return window.innerWidth <= 820;
  }

  function layoutFrame() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var viewRatio = vw / vh;
    var scene = SCENES[state.sceneId];
    var fw, fh;
    if (isMobileViewport() && scene.wideOnMobile) {
      fh = vh;
      fw = Math.max(vw * 1.45, fh * PLATE_RATIO * 0.92);
    } else if (viewRatio > PLATE_RATIO) {
      fw = vw;
      fh = vw / PLATE_RATIO;
    } else {
      fh = vh;
      fw = vh * PLATE_RATIO;
    }
    frame.style.width = Math.ceil(fw) + 'px';
    frame.style.height = Math.ceil(fh) + 'px';
    var maxShift = Math.max(0, (fw - vw) / 2);
    var offsetX = (0.5 - state.panNorm) * 2 * maxShift;
    frame.style.transform = 'translate(calc(-50% + ' + offsetX.toFixed(1) + 'px), -50%)';
  }

  function animatePanTo(targetNorm) {
    var clamped = Math.max(0.08, Math.min(0.92, targetNorm));
    var start = state.panNorm;
    var startTime = performance.now();
    var duration = 520;
    function step(now) {
      var t = Math.min(1, (now - startTime) / duration);
      var eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      state.panNorm = start + (clamped - start) * eased;
      layoutFrame();
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function dismissGuide() {
    if (state.guideDismissed) return;
    state.guideDismissed = true;
    guide.classList.add('is-hidden');
  }

  function renderCaption(opts) {
    caption.classList.remove('is-visible');
    var links = opts.links || [];
    var linkHtml = links.map(function (item, idx) {
      if (item.action === 'tel') {
        return '<a class="caption-link" href="tel:+19544821221">' + item.label + '</a>';
      }
      return '<button type="button" class="caption-link" data-link-idx="' + idx + '">' + item.label + '</button>';
    }).join('');
    caption.innerHTML =
      (opts.eyebrow ? '<p class="caption-eyebrow">' + opts.eyebrow + '</p>' : '') +
      '<h1 class="caption-title">' + opts.title + '</h1>' +
      '<p class="caption-body">' + opts.body + '</p>' +
      (opts.quote ? '<p class="caption-quote">' + opts.quote + '</p>' : '') +
      '<div class="caption-links">' + linkHtml + '</div>';
    caption.querySelectorAll('button[data-link-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        dismissGuide();
        handleAction(links[Number(btn.dataset.linkIdx)]);
      });
    });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { caption.classList.add('is-visible'); });
    });
  }

  function renderHotspots(scene) {
    layer.innerHTML = '';
    scene.hotspots.forEach(function (h) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hotspot';
      btn.style.left = h.x + '%';
      btn.style.top = h.y + '%';
      btn.dataset.hotspotId = h.id;
      btn.innerHTML =
        '<span class="hotspot-diamond" aria-hidden="true"></span>' +
        '<span class="hotspot-label">' + h.label + '</span>' +
        (h.sub ? '<span class="hotspot-sub">' + h.sub + '</span>' : '');
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        dismissGuide();
        if (h.action) {
          handleAction(h);
          return;
        }
        layer.querySelectorAll('.hotspot').forEach(function (el) { el.classList.remove('is-active'); });
        btn.classList.add('is-active');
        if (isMobileViewport()) animatePanTo(h.x / 100);
        renderCaption({ eyebrow: h.eyebrow, title: h.title, body: h.body, quote: h.quote, links: scene.links });
      });
      layer.appendChild(btn);
    });
  }

  function mountSeamlessVideo(scene) {
    var token = ++transitionToken;
    var outgoing = activeVideo;
    var incoming = document.createElement('video');
    incoming.src = scene.video;
    incoming.poster = scene.poster;
    incoming.autoplay = true;
    incoming.muted = true;
    incoming.defaultMuted = true;
    incoming.loop = true;
    incoming.playsInline = true;
    incoming.preload = 'auto';
    incoming.setAttribute('muted', '');
    incoming.setAttribute('playsinline', '');
    incoming.setAttribute('autoplay', '');
    incoming.setAttribute('loop', '');
    incoming.className = outgoing ? 'is-incoming' : '';
    screen.appendChild(incoming);
    var finalized = false;
    function finalize() {
      if (finalized || token !== transitionToken) return;
      finalized = true;
      poster.src = scene.poster;
      if (outgoing && outgoing !== incoming) {
        incoming.classList.add('is-ready');
        setTimeout(function () {
          if (outgoing.parentNode) outgoing.parentNode.removeChild(outgoing);
          incoming.classList.remove('is-incoming', 'is-ready');
        }, 460);
      }
      activeVideo = incoming;
    }
    function onFrameReady() {
      if (typeof incoming.requestVideoFrameCallback === 'function') {
        incoming.requestVideoFrameCallback(function () { finalize(); });
      } else {
        requestAnimationFrame(function () { finalize(); });
      }
    }
    incoming.addEventListener('loadeddata', onFrameReady, { once: true });
    incoming.addEventListener('canplay', onFrameReady, { once: true });
    var p = incoming.play();
    if (p && typeof p.catch === 'function') p.catch(function () { finalize(); });
    setTimeout(finalize, 900);
  }

  function goToScene(sceneId) {
    var scene = SCENES[sceneId] || SCENES.arrival;
    state.sceneId = scene.id;
    state.panNorm = scene.initialPan;
    stage.dataset.scene = scene.id;
    backBtn.hidden = scene.id === 'arrival';
    topBrand.hidden = scene.id !== 'arrival' && isMobileViewport();
    layoutFrame();
    mountSeamlessVideo(scene);
    renderHotspots(scene);
    renderCaption(scene);
    renderDirectory();
    if (!state.guideDismissed) {
      guide.textContent = isMobileViewport() ? 'DRAG TO PAN' : 'SELECT ANY SPACE MARKER TO EXPLORE';
    }
  }

  function handleAction(item) {
    if (!item) return;
    if (item.action === 'scene' && item.target) goToScene(item.target);
    else if (item.action === 'palette') openPaletteDrawer(item.section);
    else if (item.action === 'consult') openConsultModal();
  }

  function renderDirectory() {
    directoryList.innerHTML = '';
    Object.values(SCENES).forEach(function (s) {
      var li = document.createElement('li');
      li.className = 'space-item';
      var isCurrent = s.id === state.sceneId;
      li.innerHTML =
        '<button type="button" class="space-btn ' + (isCurrent ? 'is-current' : '') + '">' +
        '<span class="space-num">' + s.num + '</span>' +
        '<span class="space-info"><span class="space-name">' + s.shortName + '</span>' +
        '<span class="space-desc">' + s.dirDesc + '</span></span>' +
        '<span class="space-state">' + (isCurrent ? 'Here' : 'Enter →') + '</span></button>';
      li.querySelector('button').addEventListener('click', function () {
        directoryDialog.close();
        goToScene(s.id);
      });
      directoryList.appendChild(li);
    });
  }

  function buildPaletteSummaryText() {
    var scopes = Array.from(state.selectedScopes);
    var scopeStr = scopes.length ? scopes.join(', ') : 'Full Backyard Consultation';
    return 'Scope: ' + scopeStr + ' | Hardscape: ' + state.selectedStone + ' | Turf/Shade: ' + state.selectedTurf + ' | Target Range: ' + state.selectedBudget;
  }

  function renderPaletteSelectors() {
    var scopeContainer = document.getElementById('scopeOptions');
    var stoneContainer = document.getElementById('stoneOptions');
    var turfContainer = document.getElementById('turfOptions');
    var budgetContainer = document.getElementById('budgetOptions');
    var summaryEl = document.getElementById('paletteSummary');
    scopeContainer.innerHTML = '';
    SCOPE_CHOICES.forEach(function (label) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn' + (state.selectedScopes.has(label) ? ' is-selected' : '');
      btn.textContent = label;
      btn.addEventListener('click', function () {
        if (state.selectedScopes.has(label)) state.selectedScopes.delete(label);
        else state.selectedScopes.add(label);
        renderPaletteSelectors();
      });
      scopeContainer.appendChild(btn);
    });
    stoneContainer.innerHTML = '';
    STONE_CHOICES.forEach(function (item) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch-btn' + (state.selectedStone === item.name ? ' is-selected' : '');
      btn.innerHTML = '<span class="swatch-chip" style="background:' + item.color + '"></span><span><span class="swatch-name">' + item.name + '</span><span class="swatch-sub">' + item.sub + '</span></span>';
      btn.addEventListener('click', function () {
        state.selectedStone = item.name;
        renderPaletteSelectors();
      });
      stoneContainer.appendChild(btn);
    });
    turfContainer.innerHTML = '';
    TURF_CHOICES.forEach(function (label) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn' + (state.selectedTurf === label ? ' is-selected' : '');
      btn.textContent = label;
      btn.addEventListener('click', function () {
        state.selectedTurf = label;
        renderPaletteSelectors();
      });
      turfContainer.appendChild(btn);
    });
    budgetContainer.innerHTML = '';
    BUDGET_CHOICES.forEach(function (label) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn' + (state.selectedBudget === label ? ' is-selected' : '');
      btn.textContent = label;
      btn.addEventListener('click', function () {
        state.selectedBudget = label;
        renderPaletteSelectors();
      });
      budgetContainer.appendChild(btn);
    });
    summaryEl.textContent = buildPaletteSummaryText();
  }

  function openPaletteDrawer(section) {
    renderPaletteSelectors();
    paletteDrawer.classList.add('is-open');
    paletteDrawer.setAttribute('aria-hidden', 'false');
    if (section === 'material') {
      var target = document.getElementById('materialSection');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function closePaletteDrawer() {
    paletteDrawer.classList.remove('is-open');
    paletteDrawer.setAttribute('aria-hidden', 'true');
  }

  function openConsultModal() {
    consultForm.hidden = false;
    consultConfirmation.hidden = true;
    consultNotes.value = buildPaletteSummaryText();
    if (!consultDialog.open) consultDialog.showModal();
  }

  stage.addEventListener('pointerdown', function (e) {
    if (!isMobileViewport()) return;
    if (e.target.closest('button, a, dialog, .side-drawer')) return;
    state.isDragging = true;
    state.dragStartX = e.clientX;
    state.dragStartPan = state.panNorm;
  });

  window.addEventListener('pointermove', function (e) {
    if (!state.isDragging) return;
    var dx = e.clientX - state.dragStartX;
    if (Math.abs(dx) > 6) dismissGuide();
    var delta = -dx / Math.max(window.innerWidth * 1.1, 320);
    state.panNorm = Math.max(0.05, Math.min(0.95, state.dragStartPan + delta));
    layoutFrame();
  });

  window.addEventListener('pointerup', function () { state.isDragging = false; });
  backBtn.addEventListener('click', function () { dismissGuide(); goToScene('arrival'); });
  markBtn.addEventListener('click', function () { dismissGuide(); renderDirectory(); directoryDialog.showModal(); });
  document.getElementById('openPaletteTop').addEventListener('click', function () { openPaletteDrawer(); });
  document.getElementById('openConsultTop').addEventListener('click', function () { openConsultModal(); });
  document.getElementById('dirOpenPalette').addEventListener('click', function () { directoryDialog.close(); openPaletteDrawer(); });
  document.getElementById('dirOpenConsult').addEventListener('click', function () { directoryDialog.close(); openConsultModal(); });
  document.getElementById('carryToConsult').addEventListener('click', function () { closePaletteDrawer(); openConsultModal(); });
  document.querySelectorAll('[data-close-drawer]').forEach(function (el) { el.addEventListener('click', closePaletteDrawer); });
  document.querySelectorAll('[data-close-dialog]').forEach(function (el) {
    el.addEventListener('click', function () {
      var dlg = document.getElementById(el.dataset.closeDialog);
      if (dlg && dlg.open) dlg.close();
    });
  });

  consultForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(consultForm);
    var name = String(data.get('name') || '').trim() || 'Homeowner';
    var phone = String(data.get('phone') || '').trim();
    var email = String(data.get('email') || '').trim();
    var city = String(data.get('city') || 'Fort Lauderdale');
    var notes = String(data.get('notes') || '').trim();
    var subject = encodeURIComponent('Free Yard Walk Request — ' + name + ' (' + city + ')');
    var body = encodeURIComponent('Hi Matt,\n\nI would like to schedule a free on-site backyard consultation.\n\nName: ' + name + '\nPhone: ' + phone + '\nEmail: ' + email + '\nCity: ' + city + '\n' + notes + '\n\nThank you!');
    confirmCopy.textContent = 'Thank you, ' + name + '. Your ' + city + ' yard-walk brief is ready — send it directly to Matt\'s inbox or call/text (954) 482-1221 to lock your on-site visit.';
    confirmMailto.href = 'mailto:Matt@thetimeisnowdesignandbuild.com?subject=' + subject + '&body=' + body;
    consultForm.hidden = true;
    consultConfirmation.hidden = false;
  });

  window.addEventListener('resize', function () {
    topBrand.hidden = state.sceneId !== 'arrival' && isMobileViewport();
    layoutFrame();
  });

  window.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePaletteDrawer(); });

  renderPaletteSelectors();
  goToScene('arrival');
})();
