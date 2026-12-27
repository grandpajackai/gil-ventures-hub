/* United Phone Lab — Native ES Estimator, 24/7 SMS Handoff & GCLID/UTM Attribution */
(function () {
  var PHONE_RAW = '+17865752629';
  var PHONE_DISPLAY = '(786) 575-2629';
  var STORAGE_KEY = 'upl_ads_attribution_v1';

  // 1. Capture GCLID, WBR/GBRAID & UTM parameters on landing and persist in sessionStorage
  function captureAttribution() {
    var params = new URLSearchParams(window.location.search);
    var keys = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    var saved = {};
    try { saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}'); } catch (e) { saved = {}; }
    var updated = false;
    keys.forEach(function (k) {
      var v = params.get(k);
      if (v) { saved[k] = v; updated = true; }
    });
    if (updated) {
      saved.landing_path = window.location.pathname;
      saved.captured_at = new Date().toISOString();
      try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch (e) {}
    }
    // Populate hidden attribution inputs in forms
    keys.forEach(function (k) {
      document.querySelectorAll('input[name="' + k + '"]').forEach(function (el) {
        if (saved[k]) el.value = saved[k];
      });
    });
    return saved;
  }

  var attribution = captureAttribution();

  // 2. Native Spanish Repair & Trade-In Estimator Catalog
  var CATALOG_ES = {
    iphone: {
      label: 'iPhone',
      models: [
        { name: 'iPhone 16 Pro Max', tier: 3 },
        { name: 'iPhone 16 Pro', tier: 3 },
        { name: 'iPhone 16 / 16 Plus', tier: 2 },
        { name: 'iPhone 15 Pro Max', tier: 3 },
        { name: 'iPhone 15 Pro', tier: 2 },
        { name: 'iPhone 15 / 15 Plus', tier: 2 },
        { name: 'iPhone 14 Pro / Pro Max', tier: 2 },
        { name: 'iPhone 14 / 14 Plus', tier: 1 },
        { name: 'iPhone 13 Series', tier: 1 },
        { name: 'iPhone 12 Series', tier: 1 },
        { name: 'iPhone 11 Series', tier: 0 }
      ],
      issues: [
        { name: 'Cambio de Pantalla / OLED', range: [[89, 139], [119, 189], [169, 269], [219, 349]], time: '30–60 min el mismo día', note: 'Rango estimado en tienda según calidad de pantalla (OLED estándar vs. grado original). Diagnóstico exacto al revisar el equipo.' },
        { name: 'Vidrio Trasero (Back Glass)', range: [[79, 119], [99, 149], [119, 179], [139, 219]], time: '60–120 min el mismo día', note: 'Reemplazo de cristal trasero de precisión; precio exacto confirmado al inspeccionar el marco.' },
        { name: 'Cambio de Batería', range: [[59, 89], [69, 99], [79, 119], [89, 129]], time: '25–45 min mientras esperas', note: 'Incluye verificación de salud de carga y circuito de energía.' },
        { name: 'Puerto de Carga / USB-C', range: [[69, 99], [79, 119], [89, 139], [99, 149]], time: '45–90 min el mismo día', note: 'Primero revisamos si solo requiere limpieza interna; si no necesita reemplazo, el costo es menor.' },
        { name: 'Cámara / Lente Trasero', range: [[69, 119], [89, 149], [109, 179], [129, 219]], time: '45–90 min el mismo día', note: 'Cambio de cristal de lente o módulo completo de cámara.' }
      ]
    },
    samsung: {
      label: 'Samsung y Android',
      models: [
        { name: 'Galaxy S25 Ultra / S24 Ultra', tier: 3 },
        { name: 'Galaxy S25 / S24 / S23', tier: 2 },
        { name: 'Galaxy Z Fold 4 / 5 / 6', tier: 3 },
        { name: 'Galaxy Z Flip 4 / 5 / 6', tier: 2 },
        { name: 'Galaxy Serie A', tier: 0 },
        { name: 'Google Pixel / Motorola', tier: 1 },
        { name: 'Samsung Galaxy Tab', tier: 1 }
      ],
      issues: [
        { name: 'Pantalla AMOLED / Plegable', range: [[99, 159], [139, 219], [199, 299], [269, 449]], time: 'El mismo día / confirmar pieza', note: 'Rango estimado según modelo exacto y disponibilidad de módulo AMOLED.' },
        { name: 'Cambio de Batería', range: [[59, 89], [69, 99], [79, 119], [89, 129]], time: '30–60 min el mismo día', note: 'Incluye sellado térmico y prueba de carga rápida.' },
        { name: 'Puerto de Carga USB-C', range: [[69, 99], [79, 119], [89, 139], [99, 149]], time: '45–90 min el mismo día', note: 'Cambio de placa de carga o microsoldadura en laboratorio.' }
      ]
    },
    water: {
      label: 'Daño por Agua y Datos',
      models: [
        { name: 'iPhone mojado / no enciende', tier: 2 },
        { name: 'Samsung / Android mojado', tier: 2 },
        { name: 'MacBook / Laptop con líquido', tier: 3 },
        { name: 'iPad / Tablet mojada', tier: 1 }
      ],
      issues: [
        { name: 'Limpieza Ultrasónica de Emergencia', range: [[79, 129], [89, 149], [99, 169], [139, 229]], time: 'Ingreso prioritario 24/7', note: 'Desconexión inmediata de batería, remoción de corrosión bajo microscopio y diagnóstico.' },
        { name: 'Recuperación de Datos (Fotos / Contactos)', range: [[149, 249], [179, 299], [199, 349], [249, 449]], time: '24–72 hrs en laboratorio', note: 'Restauración temporal de placa lógica para extraer tus archivos importantes.' }
      ]
    },
    micro: {
      label: 'MacBook, iPad y Consolas',
      models: [
        { name: 'MacBook Pro / Air', tier: 3 },
        { name: 'iPad Pro / Air / Standard', tier: 1 },
        { name: 'PlayStation 5 / Xbox Series X', tier: 1 },
        { name: 'Nintendo Switch / OLED', tier: 0 }
      ],
      issues: [
        { name: 'Puerto HDMI / USB-C (Microsoldadura)', range: [[89, 139], [119, 179], [149, 229], [179, 279]], time: 'El mismo día a 24 hrs', note: 'Trabajo realizado directamente en nuestro laboratorio en North Miami.' },
        { name: 'Pantalla / Cristal Digitalizador', range: [[99, 159], [119, 199], [229, 389], [329, 549]], time: 'El mismo día a 48 hrs', note: 'Rango estimado según tamaño y número de modelo exacto.' },
        { name: 'No Enciende / Placa Lógica', range: [[119, 189], [149, 239], [189, 319], [229, 389]], time: '24–48 hrs diagnóstico', note: 'Revisión térmica y microsoldadura de componentes.' }
      ]
    },
    trade: {
      label: 'Venta / Intercambio en Efectivo',
      models: [
        { name: 'iPhone 15 / 16 Pro Series', tier: 3 },
        { name: 'iPhone 13 / 14 Series', tier: 2 },
        { name: 'Samsung Galaxy S23 / S24 / S25', tier: 2 },
        { name: 'MacBook / iPad', tier: 2 },
        { name: 'Celular con pantalla rota', tier: 0 }
      ],
      issues: [
        { name: 'Buen Estado / Libre de Bloqueos', range: [[80, 180], [180, 380], [280, 560], [450, 920]], time: '10–15 min pago en tienda', note: 'Rango estimado de compra/intercambio. Oferta final confirmada tras revisión en persona con ID válido.' },
        { name: 'Pantalla Rota o Detalles', range: [[30, 90], [80, 190], [120, 290], [200, 480]], time: '10–15 min pago en tienda', note: 'Compramos equipos nuevos, usados y dañados el mismo día.' }
      ]
    }
  };

  function buildSmsHref(deviceName, issueName, rangeText) {
    var ref = attribution.gclid ? ' [Ref:' + attribution.gclid.slice(0, 8) + ']' : '';
    var msg = 'Hola United Phone Lab, necesito cotización para ' + deviceName + ' (' + issueName + ', estimado web ' + rangeText + '). ¿Tienen disponibilidad hoy?' + ref;
    return 'sms:' + PHONE_RAW + '?&body=' + encodeURIComponent(msg);
  }

  function initEstimator(root) {
    var catSelect = root.querySelector('[data-est-cat]');
    var modelSelect = root.querySelector('[data-est-model]');
    var issueSelect = root.querySelector('[data-est-issue]');
    var outRange = root.querySelector('[data-out-range]');
    var outTime = root.querySelector('[data-out-time]');
    var outDevice = root.querySelector('[data-out-device]');
    var outService = root.querySelector('[data-out-service]');
    var outNote = root.querySelector('[data-out-note]');
    var outLabel = root.querySelector('[data-out-label]');
    var smsBtn = root.querySelector('[data-est-sms]');
    if (!catSelect || !modelSelect || !issueSelect) return;

    function populate(catKey) {
      var cat = CATALOG_ES[catKey] || CATALOG_ES.iphone;
      modelSelect.innerHTML = cat.models.map(function (m, idx) {
        return '<option value="' + idx + '">' + m.name + '</option>';
      }).join('');
      issueSelect.innerHTML = cat.issues.map(function (i, idx) {
        return '<option value="' + idx + '">' + i.name + '</option>';
      }).join('');
      if (outLabel) {
        outLabel.textContent = catKey === 'trade' ? 'Rango Estimado de Pago / Intercambio' : 'Rango Estimado en Tienda';
      }
      update(catKey);
    }

    function update(catKey) {
      var cat = CATALOG_ES[catKey] || CATALOG_ES.iphone;
      var m = cat.models[parseInt(modelSelect.value, 10) || 0] || cat.models[0];
      var i = cat.issues[parseInt(issueSelect.value, 10) || 0] || cat.issues[0];
      var pair = i.range[m.tier] || i.range[0];
      var rangeText = '$' + pair[0] + ' – $' + pair[1];
      if (outRange) outRange.textContent = rangeText;
      if (outTime) outTime.textContent = i.time;
      if (outDevice) outDevice.textContent = m.name;
      if (outService) outService.textContent = i.name;
      if (outNote) outNote.textContent = i.note;
      if (smsBtn) smsBtn.setAttribute('href', buildSmsHref(m.name, i.name, rangeText));
    }

    catSelect.addEventListener('change', function () { populate(catSelect.value); });
    modelSelect.addEventListener('change', function () { update(catSelect.value); });
    issueSelect.addEventListener('change', function () { update(catSelect.value); });

    document.querySelectorAll('[data-quick-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.getAttribute('data-quick-cat');
        document.querySelectorAll('[data-quick-cat]').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        if (CATALOG_ES[k]) {
          catSelect.value = k;
          populate(k);
        }
      });
    });

    populate(catSelect.value || 'iphone');
  }

  // Mobile Menu
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var mobileNav = document.querySelector('[data-mobile-nav]');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? 'Cerrar' : 'Menú';
    });
  }

  // FAQ Accordions
  document.querySelectorAll('.faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      var icon = btn.querySelector('.faq-icon');
      if (icon) icon.textContent = isOpen ? '−' : '+';
    });
  });

  // Drawer Modal
  var backdrop = document.getElementById('quote-modal');
  function openModal() {
    if (!backdrop) return;
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (!backdrop) return;
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-open-quote]').forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); openModal(); });
  });
  document.querySelectorAll('[data-close-quote]').forEach(function (el) {
    el.addEventListener('click', closeModal);
  });
  if (backdrop) {
    backdrop.addEventListener('click', function (e) { if (e.target === backdrop) closeModal(); });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  // 24/7 SMS / Walk-In Request Form with GCLID/UTM Handoff
  var holdForm = document.getElementById('walkin-hold-form');
  var holdConfirm = document.getElementById('walkin-hold-confirm');
  if (holdForm && holdConfirm) {
    holdForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (holdForm.querySelector('[name="name"]').value || '').trim() || 'Cliente';
      var device = (holdForm.querySelector('[name="device"]').value || '').trim() || 'tu equipo';
      var issue = (holdForm.querySelector('[name="issue"]').value || '').trim() || 'diagnóstico';
      var smsUrl = buildSmsHref(device, issue, 'Solicitud web');
      holdConfirm.innerHTML = '<strong>Solicitud lista para ' + name + '</strong><br>' +
        'Equipo: <strong>' + device + '</strong> (' + issue + ').<br>' +
        'Puedes traerlo a <strong>12250 NW 7th Ave, Miami, FL 33168</strong>, llamar al <a href="tel:' + PHONE_RAW + '" style="color:#E86400;text-decoration:underline;">' + PHONE_DISPLAY + '</a> o <a href="' + smsUrl + '" style="color:#0F1115;text-decoration:underline;">abrir SMS directo 24/7</a>.';
      holdConfirm.classList.add('show');
      holdForm.reset();
    });
  }

  document.querySelectorAll('[data-estimator]').forEach(initEstimator);
})();