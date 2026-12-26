(function () {
  "use strict";
  var HUB = window.HUB;
  var cats = HUB.categories;
  var entries = HUB.entries;
  var state = { cat: "all", q: "" };

  var tabsEl = document.getElementById("tabs");
  var sectionsEl = document.getElementById("sections");
  var qEl = document.getElementById("q");
  var lineEl = document.getElementById("resultLine");
  var emptyEl = document.getElementById("empty");
  var statsEl = document.getElementById("stats");
  var toastEl = document.getElementById("toast");

  var catLabel = {};
  cats.forEach(function (c) { catLabel[c.id] = c.label; });

  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7"></path><path d="M9 7h8v8"></path></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function linkCount() {
    return entries.reduce(function (a, e) { return a + e.links.length; }, 0);
  }

  // Stats
  var worldCount = entries.filter(function (e) { return e.cat === "worlds"; }).length;
  statsEl.innerHTML =
    "<div><dt>" + pad(entries.length) + "</dt><dd>Destinations</dd></div>" +
    "<div><dt>" + pad(linkCount()) + "</dt><dd>Live links</dd></div>" +
    "<div><dt>" + pad(worldCount) + "</dt><dd>3D worlds</dd></div>" +
    "<div><dt>" + pad(cats.length - 1) + "</dt><dd>Collections</dd></div>";

  // Tabs
  tabsEl.innerHTML = cats.map(function (c) {
    var n = c.id === "all" ? entries.length : entries.filter(function (e) { return e.cat === c.id; }).length;
    return '<button type="button" class="tab" role="tab" data-cat="' + c.id + '" aria-selected="' + (c.id === "all") + '">' +
      esc(c.label) + '<span class="n">' + pad(n) + "</span></button>";
  }).join("");

  function haystack(e) {
    return [e.title, e.place, e.desc, e.tags, catLabel[e.cat]]
      .concat(e.links.map(function (l) { return l.label + " " + l.url; }))
      .join(" ").toLowerCase();
  }
  entries.forEach(function (e) { e._hay = haystack(e); });

  function matches(e) {
    if (state.cat !== "all" && e.cat !== state.cat) return false;
    var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    return terms.every(function (t) { return e._hay.indexOf(t) !== -1; });
  }

  function entryHTML(e, i) {
    var primary = e.links.filter(function (l) { return l.primary; })[0] || e.links[0];
    var links = e.links.map(function (l) {
      return '<div class="link-row' + (l === primary ? " primary" : "") + '">' +
        '<a class="open" href="' + esc(l.url) + '" target="_blank" rel="noopener" data-open="' + esc(l.label) + '"><span>' + esc(l.label) + "</span>" + ARROW + "</a>" +
        '<button type="button" class="copy" data-url="' + esc(l.url) + '" data-name="' + esc(e.title + " — " + l.label) + '" aria-label="Copy share link: ' + esc(e.title + " " + l.label) + '">Copy Share Link</button>' +
        "</div>";
    }).join("");
    return '<article class="entry" data-cat="' + e.cat + '" data-title="' + esc(e.title) + '">' +
      '<div class="num" aria-hidden="true">' + pad(i) + "</div>" +
      '<a class="thumb" href="' + esc(primary.url) + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="assets/thumbs/' + e.thumb + '.jpg" alt="" decoding="async" width="1440" height="900"></a>' +
      '<div class="info"><h3><a href="' + esc(primary.url) + '" target="_blank" rel="noopener">' + esc(e.title) + "</a></h3>" +
      '<p class="place">' + esc(e.place) + "</p>" +
      '<p class="desc">' + esc(e.desc) + "</p>" +
      '<p class="cat-label">' + esc(catLabel[e.cat]) + "</p></div>" +
      '<div class="links">' + links + "</div>" +
      "</article>";
  }

  function render() {
    var visible = entries.filter(matches);
    var html = "";
    var n = 0;
    var groups = state.cat === "all" ? cats.filter(function (c) { return c.id !== "all"; }) : cats.filter(function (c) { return c.id === state.cat; });
    groups.forEach(function (g, gi) {
      var list = visible.filter(function (e) { return e.cat === g.id; });
      if (!list.length) return;
      html += '<section class="section" data-section="' + g.id + '"><div class="section-head"><h2><span>' + ["I", "II", "III", "IV", "V", "VI"][cats.indexOf(g) - 1] + "</span>" + esc(g.label) + '</h2><span class="count">' + pad(list.length) + (list.length === 1 ? " entry" : " entries") + "</span></div>";
      list.forEach(function (e) { n += 1; html += entryHTML(e, n); });
      html += "</section>";
    });
    sectionsEl.innerHTML = html;
    emptyEl.hidden = visible.length !== 0;

    Array.prototype.forEach.call(tabsEl.querySelectorAll(".tab"), function (t) {
      t.setAttribute("aria-selected", String(t.dataset.cat === state.cat));
    });

    var links = visible.reduce(function (a, e) { return a + e.links.length; }, 0);
    if (!state.q && state.cat === "all") {
      lineEl.textContent = "Showing all " + entries.length + " destinations · " + linkCount() + " live links";
    } else {
      var parts = [];
      parts.push(visible.length + (visible.length === 1 ? " destination" : " destinations"));
      if (state.cat !== "all") parts.push("in " + catLabel[state.cat]);
      if (state.q) parts.push('matching “' + state.q + '”');
      lineEl.textContent = parts.join(" ") + " · " + links + (links === 1 ? " link" : " links");
    }

    var url = new URL(location.href);
    if (state.cat === "all") url.searchParams.delete("cat"); else url.searchParams.set("cat", state.cat);
    if (state.q) url.searchParams.set("q", state.q); else url.searchParams.delete("q");
    history.replaceState(null, "", url.pathname + (url.search || "") + url.hash);
  }

  tabsEl.addEventListener("click", function (ev) {
    var t = ev.target.closest(".tab");
    if (!t) return;
    state.cat = t.dataset.cat;
    render();
  });
  tabsEl.addEventListener("keydown", function (ev) {
    if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
    var list = Array.prototype.slice.call(tabsEl.querySelectorAll(".tab"));
    var idx = list.indexOf(document.activeElement);
    if (idx < 0) return;
    ev.preventDefault();
    var next = list[(idx + (ev.key === "ArrowRight" ? 1 : list.length - 1)) % list.length];
    next.focus();
    state.cat = next.dataset.cat;
    render();
  });

  qEl.addEventListener("input", function () {
    state.q = qEl.value.trim();
    render();
  });
  qEl.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") { qEl.value = ""; state.q = ""; render(); qEl.blur(); }
    if (ev.key === "Enter") {
      var first = sectionsEl.querySelector(".link-row.primary .open");
      if (first) first.focus();
    }
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "/" && document.activeElement !== qEl && !/input|textarea/i.test(document.activeElement.tagName)) {
      ev.preventDefault();
      qEl.focus();
    }
  });
  document.getElementById("resetBtn").addEventListener("click", function () {
    qEl.value = ""; state.q = ""; state.cat = "all"; render(); qEl.focus();
  });

  // Copy
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  sectionsEl.addEventListener("click", function (ev) {
    var btn = ev.target.closest(".copy");
    if (!btn) return;
    var url = btn.dataset.url;
    copyText(url).then(function (ok) {
      if (!ok) { toast("Copy failed — " + url); return; }
      btn.classList.add("done");
      btn.textContent = "Copied";
      btn.dataset.copied = url;
      toast("Copied · " + btn.dataset.name);
      setTimeout(function () { btn.classList.remove("done"); btn.textContent = "Copy Share Link"; }, 1800);
    });
  });

  // Restore state from URL
  var params = new URLSearchParams(location.search);
  var c = params.get("cat");
  if (c && catLabel[c]) state.cat = c;
  var q = params.get("q");
  if (q) { state.q = q; qEl.value = q; }
  render();
})();
