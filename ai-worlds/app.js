(function () {
  "use strict";

  var CATEGORIES = {
    dtc: { label: "DTC / Consumer Brand", world: "a filmed flagship store built around your product line", rack: "Interactive product rack with liftable hero products", proof: [["Benny the Butcher — Montana Ave.", "https://grandpajackai.github.io/benny-the-butcher-demo/world/"]] },
    music: { label: "Music & Entertainment", world: "a filmed world built from the artist's own places, rooms, and inner circle", rack: "Interactive merch rack with garments that hang and lift for inspection", proof: [["Kevin Gates — The House on the Stomach", "https://grandpajackai.github.io/kevin-gates-demo/"], ["Mike WiLL Made-It — @ 874 EarDrummers HQ", "https://grandpajackai.github.io/mike-will-demo/"], ["Benny the Butcher — Montana Ave.", "https://grandpajackai.github.io/benny-the-butcher-demo/world/"]] },
    luxury: { label: "Luxury Local / Hospitality", world: "a filmed tour of the property, vessel, or venue at its best hour", rack: "Interactive service or amenity folio that lifts in perspective", proof: [["Las Olas Yacht Management — Marina Tour", "https://grandpajackai.github.io/las-olas-marina-tour/"]] },
    realestate: { label: "Multifamily / Real Estate", world: "a filmed walkthrough of arrival, amenities, and residences", rack: "Interactive floor-plan or residence folio that lifts in perspective", proof: [["Las Olas Yacht Management — Marina Tour", "https://grandpajackai.github.io/las-olas-marina-tour/"]] },
    regulated: { label: "Regulated / Restricted DTC", world: "a filmed heritage house where the destination carries the story that ads cannot", rack: "Interactive humidor, shelf, or product folio that lifts in perspective", proof: [["Casa Caonabo — Dominican Cigar House", "https://grandpajackai.github.io/caonabo-cigars-demo/"], ["Restricted-Category Practice", "https://grandpajackai.github.io/gil-restricted-growth/"]] }
  };

  var OBJECTIVES = {
    world: { label: "Flagship 3D Brand World" },
    content: { label: "AI Content Engine" },
    ltv: { label: "Paid + Email/SMS LTV Retainer" },
    fullstack: { label: "Full-Stack Growth Transformation" }
  };

  var MODULES = {
    world3d: { label: "Filmed 3D Multi-Room World", family: "world" },
    rack: { label: "Interactive Product / Merch Rack", family: "world" },
    pilot: { label: "Serialized AI Video Pilot", family: "content" },
    flows: { label: "Lifecycle Email / SMS Flows", family: "ltv" },
    paid: { label: "Compliant Paid Acquisition", family: "ltv" }
  };
  var MODULE_ORDER = ["world3d", "rack", "pilot", "flows", "paid"];

  var TIMELINES = {
    "30": { label: "Within 30 days", phases: ["Days 1–10", "Days 11–22", "Days 23–30"] },
    "60": { label: "30–60 days", phases: ["Days 1–20", "Days 21–40", "Days 41–60"] },
    "90": { label: "60–90 days", phases: ["Days 1–30", "Days 31–60", "Days 61–90"] },
    flex: { label: "Flexible", phases: ["Phase 1 · Days 1–30", "Phase 2 · Days 31–60", "Phase 3 · Days 61–90"] }
  };

  var TIERS = {
    world: { name: "Cinema-Grade 3D Interactive Brand World", summary: "A filmed, multi-room brand world with living video, native object interactions, and seamless room transitions, built as a destination for your traffic." },
    content: { name: "AI Short-Form Content & Retention System", summary: "A serialized AI video series with retention-first episodes and multi-channel distribution that routes attention back to channels you own." },
    ltv: { name: "Paid Acquisition + Owned Email/SMS Compounding Engine", summary: "Compliant paid media paired with lifecycle email and SMS flows, so each acquired customer has a reason and a path to buy again." },
    fullstack: { name: "Full-Stack Growth Transformation", summary: "All three systems working as one: a filmed brand world as the destination, a serialized AI content series to earn attention, and paid acquisition compounded by owned email and SMS." }
  };

  var form = document.getElementById("archForm");
  var el = function (id) { return document.getElementById(id); };

  function readState() {
    var cat = form.querySelector('input[name="category"]:checked').value;
    var obj = form.querySelector('input[name="objective"]:checked').value;
    var tl = form.querySelector('input[name="timeline"]:checked').value;
    var mods = MODULE_ORDER.filter(function (m) {
      var i = form.querySelector('input[name="modules"][value="' + m + '"]');
      return i && i.checked;
    });
    return { cat: cat, obj: obj, tl: tl, mods: mods };
  }

  function families(mods) {
    var f = {};
    mods.forEach(function (m) { f[MODULES[m].family] = true; });
    return Object.keys(f);
  }

  function recommend(s) {
    var fams = families(s.mods);
    if (s.obj === "fullstack" || fams.length >= 3) return "fullstack";
    if (fams.length === 2) return "fullstack";
    if (fams.length === 1) return fams[0];
    return s.obj;
  }

  function moduleAssets(s) {
    var c = CATEGORIES[s.cat];
    var map = {
      world3d: "Filmed 3D multi-room world: " + c.world,
      rack: c.rack,
      pilot: "Serialized AI video pilot: episode format, scripts, and a first batch of finished episodes",
      flows: "Lifecycle email / SMS flows: welcome, abandonment, post-purchase, replenishment, and win-back",
      paid: s.cat === "regulated" ? "Compliant paid acquisition built around restricted-category ad policies" : "Compliant paid acquisition: campaign structure, creative, and landing path"
    };
    return s.mods.map(function (m) { return map[m]; });
  }

  function baseAssets(tier, s) {
    var a = ["Scope brief and engagement architecture from the 15-minute call"];
    if (tier === "world" || tier === "fullstack") {
      a.push("Room map with a distinct purpose for each room");
      a.push("Desktop and mobile builds with living video on both");
      a.push("Separate executive walkthrough page for your team");
    }
    if (tier === "content" || tier === "fullstack") {
      a.push("Series bible: format, recurring segments, and episode arc");
      a.push("Headline and hook set matched to each clip");
    }
    if (tier === "ltv" || tier === "fullstack") {
      a.push("Lifecycle map connecting each paid angle to its follow-up flow");
      if (s.cat === "regulated") a.push("Compliance review of ad creative and landing paths");
    }
    a.push("Launch QA across desktop and mobile");
    return a;
  }

  function phases(tier, s) {
    var c = CATEGORIES[s.cat];
    var has = function (m) { return s.mods.indexOf(m) !== -1; };
    var compressed = s.tl === "30";
    var P = [];

    if (tier === "world") {
      P = [
        { t: "Direction & room map", i: ["Brand and reference review", "Room map for " + c.world, "Approval of look, rooms, and navigation"] },
        { t: "Filmed rooms & interactions", i: ["Filmed living-video rooms produced", "Seamless room transitions and in-world signage"].concat(has("rack") ? [c.rack] : []).concat(has("world3d") || !has("rack") ? ["Multi-room navigation with clear exits"] : []) },
        { t: compressed ? "Polish & launch" : "Polish, QA & launch", i: ["Desktop and mobile visual QA", "Launch on your domain or a hosted link", compressed ? "Post-launch refinements scheduled after day 30" : "Post-launch refinement pass"] }
      ];
    } else if (tier === "content") {
      P = [
        { t: "Series architecture", i: ["Audience and narrative angle", "Series bible and recurring format", "Episode list for the pilot"] },
        { t: "Pilot production", i: ["Scripts, visuals, and voice for the pilot episodes", "Retention-first edits with clip-matched headlines", "Review and revision round"] },
        { t: "Distribution & retention loop", i: ["Multi-channel formatting and posting schedule", "Links and calls to action into owned pages and list", "Review of retention and iterate the format"] }
      ];
    } else if (tier === "ltv") {
      P = [
        { t: "Audit & architecture", i: ["Review of current paid accounts, flows, and offer", s.cat === "regulated" ? "Compliance review for restricted-category policies" : "Policy check of creative and landing paths", "Lifecycle map from first click to repeat purchase"] },
        { t: "Build the engine", i: [has("flows") || !has("paid") ? "Welcome, abandonment, post-purchase, replenishment, and win-back flows" : "Lifecycle flow recommendations", has("paid") || !has("flows") ? "Campaign structure, creative, and landing path" : "Paid creative alignment with the flows"] },
        { t: "Launch & compound", i: ["Launch and tracking checks", "Read results and refine creative and flows", "Ongoing retainer cadence for testing and new flows"] }
      ];
    } else {
      P = [
        { t: "Architecture", i: ["Brand, offer, and channel review", "Room map for the brand world", "Series format and lifecycle map defined together"] },
        { t: "Build", i: ["Filmed world rooms and interactions in production", "AI video pilot episodes produced", "Paid structure and email / SMS flows built"] },
        { t: "Launch & compound", i: ["World, content, and acquisition launched as one system", "Content and paid traffic routed into the world and list", "Refinement pass and ongoing optimization"] }
      ];
      if (s.mods.length) {
        P[1].i = ["Build: " + s.mods.map(function (m) { return MODULES[m].label; }).join(", ")];
        if (!has("world3d") && !has("rack")) P[1].i.push("Brand world scoped as the destination");
      }
    }

    if (compressed && tier !== "world") {
      P[2].t = "Launch core & continue";
      P[2].i = P[2].i.concat(["Remaining scope continues past day 30"]);
    }
    if (s.tl === "90" && tier === "world") {
      P[2].i.push("Extended polish window for additional rooms or interactions");
    }
    return P;
  }

  function note(tier, s) {
    var fams = families(s.mods);
    var msgs = [];
    if (s.mods.length === 0) msgs.push("No modules selected, so the blueprint follows your primary objective. Select modules to tailor the assets.");
    else if (s.obj !== "fullstack" && tier !== s.obj) {
      if (tier === "fullstack") msgs.push("Your selected modules span more than one system, so the recommendation expands to the Full-Stack Growth Transformation.");
      else msgs.push("Your selected modules point to a different system than your primary objective, so the recommendation follows the modules.");
    }
    if (s.tl === "30" && (tier === "fullstack" || tier === "world")) msgs.push("A 30-day window suits a focused first release; the full scope is phased so the core launches first.");
    return msgs.join(" ");
  }

  function proofFor(tier, s) {
    var list = CATEGORIES[s.cat].proof.slice();
    if (tier === "ltv" || tier === "fullstack") {
      var extra = s.cat === "regulated" ? ["Restricted-Category Practice", "https://grandpajackai.github.io/gil-restricted-growth/"] : ["Gil Marketing Showcase", "https://grandpajackai.github.io/gil-marketing-showcase/"];
      if (!list.some(function (p) { return p[0] === extra[0]; })) list.push(extra);
    }
    return list;
  }

  var current = null;

  function render() {
    var s = readState();
    var tier = recommend(s);
    var T = TIERS[tier];
    var c = CATEGORIES[s.cat];
    var tl = TIMELINES[s.tl];

    el("bp-for").textContent = c.label + " · " + OBJECTIVES[s.obj].label;
    el("bp-tier").textContent = T.name;
    el("bp-summary").textContent = T.summary;
    var n = note(tier, s);
    el("bp-note").textContent = n;
    el("bp-note").hidden = !n;
    el("bp-timeline").textContent = tl.label;

    var ph = phases(tier, s);
    el("bp-phases").innerHTML = "";
    ph.forEach(function (p, idx) {
      var li = document.createElement("li");
      var w = document.createElement("span"); w.className = "ph-when"; w.textContent = tl.phases[idx];
      var body = document.createElement("div");
      var t = document.createElement("span"); t.className = "ph-title"; t.textContent = p.t;
      var ul = document.createElement("ul"); ul.className = "ph-items";
      p.i.forEach(function (x) { var l = document.createElement("li"); l.textContent = x; ul.appendChild(l); });
      body.appendChild(t); body.appendChild(ul);
      li.appendChild(w); li.appendChild(body);
      el("bp-phases").appendChild(li);
    });

    var assets = baseAssets(tier, s).concat(moduleAssets(s));
    el("bp-assets").innerHTML = "";
    assets.forEach(function (a) { var li = document.createElement("li"); li.textContent = a; el("bp-assets").appendChild(li); });

    var proof = proofFor(tier, s);
    el("bp-proof").innerHTML = "";
    proof.forEach(function (p) {
      var li = document.createElement("li");
      var a = document.createElement("a"); a.href = p[1]; a.target = "_blank"; a.rel = "noopener"; a.textContent = p[0] + " ↗";
      li.appendChild(a); el("bp-proof").appendChild(li);
    });

    current = { s: s, tier: tier, T: T, phases: ph, assets: assets, proof: proof, note: n, timeline: tl };
    el("bp-mail").href = mailto(briefText());
    el("bp-status").textContent = "";
    document.getElementById("blueprint").setAttribute("data-tier", tier);
  }

  function briefText() {
    var c = current, s = c.s;
    var lines = [];
    lines.push("Scope Brief — Gil Marketing AI Systems & Interactive Brand Worlds");
    lines.push("");
    lines.push("Brand category: " + CATEGORIES[s.cat].label);
    lines.push("Primary objective: " + OBJECTIVES[s.obj].label);
    lines.push("Modules: " + (s.mods.length ? s.mods.map(function (m) { return MODULES[m].label; }).join(", ") : "None selected"));
    lines.push("Target launch timeline: " + c.timeline.label);
    lines.push("");
    lines.push("Recommended engagement: " + c.T.name);
    lines.push(c.T.summary);
    if (c.note) lines.push("Note: " + c.note);
    lines.push("");
    lines.push("Phased plan:");
    c.phases.forEach(function (p, i) {
      lines.push("- " + c.timeline.phases[i] + " — " + p.t);
      p.i.forEach(function (x) { lines.push("    • " + x); });
    });
    lines.push("");
    lines.push("Assets included:");
    c.assets.forEach(function (a) { lines.push("- " + a); });
    lines.push("");
    lines.push("Relevant live proof:");
    c.proof.forEach(function (p) { lines.push("- " + p[0] + ": " + p[1]); });
    lines.push("");
    lines.push("About the brand / notes:");
    lines.push("");
    lines.push("Sent from https://grandpajackai.github.io/gil-ventures-hub/ai-worlds/");
    return lines.join("\n");
  }

  function mailto(body) {
    var subject = "Scope Brief: " + current.T.name + " (" + CATEGORIES[current.s.cat].label + ")";
    return "mailto:brandon@gil.marketing?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  el("bp-copy").addEventListener("click", function () {
    var text = briefText();
    var done = function (ok) { el("bp-status").textContent = ok ? "Brief copied to clipboard." : "Copy unavailable in this browser. Use Send Scope Brief instead."; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    } else {
      done(fallbackCopy(text));
    }
  });

  form.addEventListener("change", render);
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  render();
})();

/* Gil Marketing v2 mobile navigation drawer */
(function () {
  var menuBtn = document.querySelector(".menu-toggle");
  var drawer = document.getElementById("mobile-drawer");
  if (!menuBtn || !drawer) return;
  menuBtn.addEventListener("click", function () {
    var isOpen = !drawer.hasAttribute("hidden");
    if (isOpen) {
      drawer.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
    } else {
      drawer.removeAttribute("hidden");
      menuBtn.setAttribute("aria-expanded", "true");
    }
  });
  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      drawer.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
})();
