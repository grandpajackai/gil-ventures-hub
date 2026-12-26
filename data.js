// Gil Ventures Master Command Hub — index data.
// Every URL below was verified HTTP 200 with curl -I before publishing.
window.HUB = {
  categories: [
    { id: "all", label: "All" },
    { id: "worlds", label: "3D Brand Worlds" },
    { id: "tools", label: "Agency Sales Tools" },
    { id: "clients", label: "Client Showcases" },
    { id: "owned", label: "Owned Platforms" }
  ],
  entries: [
    {
      cat: "worlds", thumb: "benny",
      title: "Benny the Butcher", place: "Montana Ave · Black Soprano Family",
      desc: "Filmed cinematic street world: the Montana Ave arrival, record store crate, boutique clothing rack and social club.",
      tags: "benny butcher bsf montana music artist rap buffalo",
      links: [
        { label: "Enter the World", url: "https://grandpajackai.github.io/benny-the-butcher-demo/world/", primary: true },
        { label: "Opening Scene", url: "https://grandpajackai.github.io/benny-the-butcher-demo/" }
      ]
    },
    {
      cat: "worlds", thumb: "kevin",
      title: "Kevin Gates", place: "The House on the Stomach · BWA",
      desc: "Baton Rouge sanctuary with the hallway, BWA Supply rack, Brasi Tapes crate and The Ritual inner-circle room.",
      tags: "kevin gates bwa baton rouge ritual music artist",
      links: [
        { label: "Enter the World", url: "https://grandpajackai.github.io/kevin-gates-demo/", primary: true },
        { label: "Executive Walkthrough", url: "https://grandpajackai.github.io/kevin-gates-demo/walkthrough/" }
      ]
    },
    {
      cat: "worlds", thumb: "mike",
      title: "Mike WiLL Made-It", place: "@ 874 · EarDrummers HQ",
      desc: "EarDrummers headquarters: the Control Room board, The Vault vinyl crate and The Pro Shop clothing rack.",
      tags: "mike will made it eardrummers 874 producer control room music artist",
      links: [
        { label: "Enter the World", url: "https://grandpajackai.github.io/mike-will-demo/", primary: true },
        { label: "Executive Walkthrough", url: "https://grandpajackai.github.io/mike-will-demo/walkthrough/" }
      ]
    },
    {
      cat: "worlds", thumb: "caonabo",
      title: "Casa Caonabo", place: "Caonabo Cigars · Vintage Dominican",
      desc: "Limestone cigar house: mahogany parlor, walk-in Spanish cedar humidor, living lounge and gift vault.",
      tags: "caonabo cigars cigar lounge humidor dominican restricted mg cigars",
      links: [
        { label: "Enter the World", url: "https://grandpajackai.github.io/caonabo-cigars-demo/", primary: true },
        { label: "Executive Walkthrough", url: "https://grandpajackai.github.io/caonabo-cigars-demo/walkthrough/" }
      ]
    },
    {
      cat: "worlds", thumb: "lasolas",
      title: "Las Olas Yacht Management", place: "Fort Lauderdale Interactive Marina Tour",
      desc: "Photoreal marina and yacht tour for the Las Olas charter and yacht management experience.",
      tags: "las olas yacht marina fort lauderdale charter boat luxury",
      links: [
        { label: "Enter the Tour", url: "https://grandpajackai.github.io/las-olas-marina-tour/", primary: true },
        { label: "Executive Walkthrough", url: "https://grandpajackai.github.io/las-olas-marina-tour/walkthrough/" }
      ]
    },
    {
      cat: "worlds", thumb: "tropical",
      title: "Tropical Madness", place: "Ecuadorian Kettle-Crisped Plantain & Root Chips",
      desc: "Photoreal cinematic flavor world and storefront for the Tropical Madness chip brand.",
      tags: "tropical madness chips plantain snack cpg dtc food beverage",
      links: [
        { label: "Enter the World", url: "https://grandpajackai.github.io/tropical-madness-world/", primary: true },
        { label: "Executive Walkthrough", url: "https://grandpajackai.github.io/tropical-madness-world/walkthrough/" }
      ]
    },
    {
      cat: "worlds", thumb: "cameron",
      title: "The Granee", place: "Houston Private Residences · Building Walkthrough",
      desc: "Cinematic luxury residential tower arrival with a Rolls-Royce at the porte-cochère, plus the executive lease-up walkthrough.",
      tags: "granee houston apartment residences multifamily lease-up building tenants cameron paktinat",
      links: [
        { label: "Enter the Building", url: "https://grandpajackai.github.io/cameron-apartment-demo/", primary: true },
        { label: "Executive Walkthrough", url: "https://grandpajackai.github.io/cameron-apartment-demo/walkthrough/" }
      ]
    },
    {
      cat: "tools", thumb: "showcase",
      title: "Gil Marketing Interactive Showcase", place: "Paid + Email / SMS LTV Compounding Calculator",
      desc: "Luxury editorial agency showcase with the 12-month compounding calculator across DTC, multifamily lease-up, luxury services and restricted categories.",
      tags: "gil marketing showcase calculator ltv roas email sms paid acquisition agency sales",
      links: [
        { label: "Open Showcase", url: "https://grandpajackai.github.io/gil-marketing-showcase/", primary: true }
      ]
    },
    {
      cat: "tools", thumb: "audit",
      title: "60-Second Audit & Proposal Studio", place: "Gil Marketing · Bespoke 90-Day Proposals",
      desc: "Enter any prospect's company, vertical, ad spend and list size to generate a tailored proposal, a clean client share link, or a print-ready PDF.",
      tags: "audit proposal studio pdf gil marketing 90 day prospect",
      links: [
        { label: "Open Studio", url: "https://grandpajackai.github.io/gil-audit-studio/", primary: true }
      ]
    },
    {
      cat: "tools", thumb: "artist",
      title: "Artist World & Management Pitch Hub", place: "Music Management · Benny, Kevin Gates, Mike WiLL",
      desc: "Pitch hub presenting all three live artist worlds, with an 11-slide executive deck for label, management and artist conversations.",
      tags: "artist world pitch hub deck slides music management roster",
      links: [
        { label: "Open Pitch Hub", url: "https://grandpajackai.github.io/artist-world-pitch-hub/", primary: true },
        { label: "Executive Deck (11 Slides)", url: "https://grandpajackai.github.io/artist-world-pitch-hub/deck.html" }
      ]
    },
    {
      cat: "tools", thumb: "restricted",
      title: "Restricted-Category Growth Hub", place: "Gil Marketing · Compliance Diagnostic",
      desc: "Growth hub and interactive compliance diagnostic for hemp, CBD, cigar, functional and med-wellness brands, built around paid acquisition and owned email and SMS revenue.",
      tags: "restricted category compliance diagnostic hemp cbd cigars wellness gil marketing",
      links: [
        { label: "Open Growth Hub", url: "https://grandpajackai.github.io/gil-restricted-growth/", primary: true }
      ]
    },
    {
      cat: "clients", thumb: "upl",
      title: "United Phone Lab", place: "24/7 Local-SEO & Bilingual Repair Showcase",
      desc: "Consumer repair storefront with a 2-tap estimator, dedicated iPhone, PS5 and micro-soldering pages, a North Miami hub and a native Spanish landing.",
      tags: "united phone lab repair iphone ps5 microsoldering north miami spanish local seo",
      links: [
        { label: "Open Storefront", url: "https://grandpajackai.github.io/united-phone-lab-showcase/", primary: true },
        { label: "Growth Audit Walkthrough", url: "https://grandpajackai.github.io/united-phone-lab-showcase/walkthrough/" },
        { label: "Spanish Landing", url: "https://grandpajackai.github.io/united-phone-lab-showcase/es/" }
      ]
    },
    {
      cat: "owned", thumb: "skillmaxx",
      title: "SkillMaxx", place: "Agent Skills Directory & Nightly Test Results",
      desc: "Find agent skills that actually work in your agent, with head-to-head comparisons, the stack builder, sponsor placements and the public API.",
      tags: "skillmaxx skills mcp agents claude codex cursor compare stack builder advertise api",
      links: [
        { label: "Open SkillMaxx", url: "https://skillmaxx.gilventures.ai/", primary: true },
        { label: "Comparisons", url: "https://skillmaxx.gilventures.ai/compare/" },
        { label: "Stack Builder", url: "https://skillmaxx.gilventures.ai/tools/stack-builder/" },
        { label: "Advertise", url: "https://skillmaxx.gilventures.ai/advertise/" },
        { label: "Public API", url: "https://skillmaxx.gilventures.ai/api/" }
      ]
    },
    {
      cat: "owned", thumb: "gilmarketing",
      title: "Gil Marketing", place: "Growth Systems Built for the AI Era",
      desc: "The Gil Marketing agency site: paid acquisition, email and SMS retention, and AI-era growth systems.",
      tags: "gil marketing agency website gil.marketing growth",
      links: [
        { label: "Open gil.marketing", url: "https://gil.marketing/", primary: true }
      ]
    }
  ]
};
