// Generates the Rapid Wash inner pages + shared header/footer.
// Usage (from the repo root): node tools/build-pages.js .
const fs = require("fs");
const path = require("path");
const ROOT = process.argv[2];
const SITE = "https://rapidwash.us/";

// Reuse the exact town/fee/rate data from site.js so pages and scripts agree.
const siteJs = fs.readFileSync(path.join(ROOT, "site.js"), "utf8").replace(/\r\n/g, "\n");
const RW = new Function(siteJs.slice(0, siteJs.indexOf("// Self-check")) + "\nreturn RW;")();

const I = {
  phone: '<svg class="icon" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  text: '<svg class="icon" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  pin: '<svg class="icon" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  check: '<svg class="icon" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
  arrow: '<svg class="icon" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  done: '<svg class="icon" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  menu: '<svg class="icon" id="menuIconOpen" viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  close: '<svg class="icon hidden" id="menuIconClose" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
};
const esc = (s) => s.replace(/&(?!amp;|rarr;|middot;)/g, "&amp;");
const q = (service) => `quote.html?service=${encodeURIComponent(service)}`;
const rate = (n) => `$${n.toFixed(2)}`;
const R = RW.RATES;

// ---------- Services (facts from Rapid Wash's own service list) ----------
const SERVICES = [
  {
    slug: "house-washing", name: "House Soft Washing", short: "House Washing", quote: "House Soft Washing",
    tag: "Siding, brick, trim", img: "assets/jobs/after-white-house-side.jpg", imgAlt: "Clean siding and gutter line after a Rapid Wash house wash",
    line: "Low-pressure cleaning that lifts mildew, algae and dirt off siding without blasting it.",
    h1: "House soft washing in Middle Tennessee",
    sub: "Mildew, algae and everyday grime come off your siding with a cleaning solution and low pressure, not brute force.",
    about: "Soft washing cleans siding with a cleaning solution instead of high pressure. It's the right way to clean most home exteriors, because high pressure can force water behind siding and damage softer surfaces.",
    how: "We apply a sodium hypochlorite cleaning solution mixed with a little soap so it clings to the wall. It sits for a few minutes to break down mildew, algae and dirt, then we rinse the house clean.",
    good: ["Priced by the size of your home, with one rate for 1-story homes and one for 2-story homes.", "Pairs well with window cleaning and driveway cleaning on the same visit."],
    price: `${rate(R.soft1)}<small>/sq ft, 1-story</small>`, price2: `${rate(R.soft2)}/sq ft for 2-story homes`,
  },
  {
    slug: "driveway-cleaning", name: "Driveway & Concrete Cleaning", short: "Driveways & Concrete", quote: "Driveways & Concrete",
    tag: "Driveways, sidewalks, patios", img: "assets/jobs/after-covered-patio.jpg", imgAlt: "Clean covered patio concrete after a Rapid Wash cleaning",
    line: "Pressure washing for driveways, sidewalks, patios and brick that lifts years of buildup.",
    h1: "Driveway & concrete cleaning in Middle Tennessee",
    sub: "Driveways, sidewalks, patios and brick, pressure washed back to an even, clean finish.",
    about: "Concrete holds onto dirt, mildew, tire marks and years of weather. Pressure washing lifts that buildup out of the surface so the whole slab looks even again.",
    how: "We pressure wash driveways, sidewalks, patios and brick with professional pressure washers and surface-cleaning equipment for an even, consistent clean.",
    good: ["Cleaning only. We don't seal driveways.", "Can be done on the same visit as a house wash."],
    price: `${rate(R.concrete)}<small>/sq ft</small>`, price2: "A typical 2-car driveway is around 600 sq ft",
    ba: ["concrete", "Driveway"],
  },
  {
    slug: "deck-fence-cleaning", name: "Deck & Fence Cleaning", short: "Decks & Fences", quote: "Decks & Fences",
    tag: "Wood fences, decks, railings", img: "assets/jobs/g-new-build-porch.jpg", imgAlt: "New build front porch and deck",
    line: "Decks, railings and wood fences cleaned of mildew, algae and dirt.",
    h1: "Deck & fence cleaning in Middle Tennessee",
    sub: "Green, gray and grimy railings, decks and wood fences, cleaned back to their real color.",
    about: "Decks, railings and fences sit in the weather all year, and mildew and algae build up fast in shaded spots. Cleaning them brings back their real color and makes them nicer to use.",
    how: "We clean decks, railings and wood fences with the right pressure and cleaning solution for the surface, so they come clean without being damaged.",
    good: ["Cleaning only. We don't stain or seal decks or fences.", "Priced when we see the property. Tell us the length of fence or size of deck in your quote request."],
    price: "Free quote", price2: "Priced by size and condition",
    ba: ["backdeck", "Back deck"],
  },
  {
    slug: "window-cleaning", name: "Window Cleaning", short: "Windows", quote: "Window Cleaning",
    tag: "Inside and out, glass and mirrors", img: "assets/jobs/g-rig-setup.jpg", imgAlt: "Rapid Wash set up at a two-story home",
    line: "Interior and exterior windows, glass and mirrors, for homes and businesses.",
    h1: "Window cleaning in Middle Tennessee",
    sub: "Interior and exterior windows, glass and mirrors, for homes and businesses, on its own or with another job.",
    about: "Clean glass makes a bigger difference than most people expect, inside and out. We clean windows, glass doors and mirrors for homes and businesses.",
    how: "Book window cleaning by itself, or add it to a house wash or driveway cleaning on the same visit. Your choice.",
    good: ["We clean windows up to two stories high.", "Residential and commercial."],
    price: "Free quote", price2: "Priced by the number of windows",
  },
  {
    slug: "gutter-cleaning", name: "Gutter Cleaning", short: "Gutters", quote: "Gutter Cleaning",
    tag: "Clean out and wash down", img: "assets/jobs/n-gutter-mist.jpg", imgAlt: "Spraying the gutter line from the ground",
    line: "Gutters cleaned out and the outsides pressure washed.",
    h1: "Gutter cleaning in Middle Tennessee",
    sub: "Gutters cleaned out so water can drain, and the outsides washed so they look clean from the street.",
    about: "Clogged gutters overflow, and dirty gutters stand out on an otherwise clean house. We clean them out and wash them down.",
    how: "We clean out the gutters and pressure wash them. It's a natural add-on to a house wash.",
    good: ["Cleaning and washing only. We don't install gutter guards."],
    price: "Free quote", price2: "Priced by the length of gutter",
  },
  {
    slug: "new-construction-cleaning", name: "New Construction Cleanup", short: "New Construction", quote: "New Construction Cleanup",
    tag: "Post-build pressure washing", img: "assets/jobs/after-white-house-side.jpg", imgAlt: "Clean siding and gutter line on a new build",
    line: "Pressure washing the dirt, mud and grime a build leaves behind.",
    h1: "New construction cleanup in Middle Tennessee",
    sub: "Mud, dust and construction grime pressure washed off a new build before move-in or listing.",
    about: "A new build usually ends with mud on the driveway, dust on the siding and grime on every flat surface. We pressure wash it off so the property looks finished.",
    how: "We pressure wash the post-build grime off driveways, walkways, siding and other hard surfaces.",
    good: ["Pressure washing only. We don't haul away construction debris."],
    price: "Free quote", price2: "Priced by the size of the property",
  },
];

// ---------- Shared chrome ----------
const NAV = [["services.html", "Services"], ["our-work.html", "Before &amp; After"], ["service-area.html", "Service Area"], ["plans.html", "Plans"], ["about.html", "About"]];

function head({ title, desc, url, extra = "", robots = "index, follow" }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${desc}" />
  <meta name="robots" content="${robots}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${SITE}${url}" />
  <meta property="og:image" content="${SITE}og-pressure-washing.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Rapid Wash: pressure washing and exterior cleaning in Middle Tennessee. Free quotes: (629) 301-1813." />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${desc}" />
  <meta name="twitter:image" content="${SITE}og-pressure-washing.jpg" />
  <link rel="canonical" href="${SITE}${url}" />
  <link rel="icon" type="image/svg+xml" href="favicon.svg" />
  <link rel="apple-touch-icon" href="apple-touch-icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css" />${extra}
</head>
<body>
`;
}

function header(active) {
  const links = NAV.map(([h, t]) => `<a href="${h}"${h === active ? ' aria-current="page"' : ""}>${t}</a>`).join("\n        ");
  const mlinks = NAV.map(([h, t]) => `<a href="${h}"${h === active ? ' aria-current="page"' : ""} data-close-menu>${t}</a>`).join("\n      ");
  return `
  <!-- HEADER (shared; generated by build-pages.js) -->
  <header class="site-header">
    <div class="container">
      <a href="index.html" class="logo">
        <img src="assets/logo.jpg" alt="Rapid Wash home" />
      </a>

      <nav class="desktop-nav">
        ${links}
        <div class="nav-actions">
          <a href="tel:6293011813" class="nav-phone">
            ${I.phone}
            <span class="nav-phone-text">(629) 301-1813</span>
          </a>
          <a href="quote.html" class="btn btn-primary btn-sm-round">Get a Quote</a>
        </div>
      </nav>

      <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu">
        ${I.menu}
        ${I.close}
      </button>
    </div>

    <div class="mobile-menu" id="mobileMenu">
      ${mlinks}
      <hr />
      <a href="tel:6293011813" class="mobile-phone">
        ${I.phone}
        (629) 301-1813
      </a>
      <a href="quote.html" class="btn btn-primary btn-full btn-lg">Get My Free Quote</a>
      <a href="sms:6293011813" class="btn btn-outline btn-full btn-lg">Text Rapid Wash</a>
    </div>
  </header>
`;
}

const footer = (mobileCta = true) => `
${mobileCta ? `  <!-- MOBILE STICKY CTA -->
  <div class="mobile-cta" id="mobileCta">
    <a href="quote.html" class="btn btn-primary">Get Free Quote</a>
    <a href="sms:6293011813" class="btn btn-mobile-text" aria-label="Text Rapid Wash">
      ${I.text}
      Text Us
    </a>
  </div>
` : ""}
  <!-- FOOTER (shared; generated by build-pages.js) -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <img src="assets/logo.jpg" alt="Rapid Wash Logo" />
          <p>Professional residential and commercial pressure washing, making Middle Tennessee homes shine, one property at a time.</p>
        </div>

        <div>
          <h4>Contact Us</h4>
          <ul class="footer-list">
            <li>
              <a href="tel:6293011813">
                ${I.phone}
                (629) 301-1813
              </a>
            </li>
            <li>
              <a href="mailto:rapidwashprosbros@gmail.com">
                ${I.text}
                rapidwashprosbros@gmail.com
              </a>
            </li>
            <li>
              ${I.pin.replace('class="icon"', 'class="icon" style="margin-top: 2px;"')}
              <span>Based in Carthage, TN<br />Serving homeowners in Middle Tennessee</span>
            </li>
          </ul>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul class="footer-list">
            <li><a href="quote.html">Get a Free Quote</a></li>
            <li><a href="services.html">Our Services</a></li>
            <li><a href="our-work.html">Before &amp; After</a></li>
            <li><a href="service-area.html">Service Area &amp; Travel Fees</a></li>
            <li><a href="plans.html">Maintenance Plans</a></li>
            <li><a href="about.html">About Rapid Wash</a></li>
            <li><a href="index.html#faq">FAQ</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; <span id="year"></span> Rapid Wash. All rights reserved.</p>
        <p>Locally owned and operated in Tennessee.</p>
      </div>
    </div>
  </footer>
`;

const scripts = `
  <script src="script.js"></script>
  <script src="site.js"></script>
</body>
</html>
`;

const pageHero = ({ crumb, kicker, h1, sub, cta = q("Pressure Washing"), ctaText = "Get My Free Quote" }) => `
    <section class="page-hero">
      <div class="container">
        ${crumb ? `<p class="breadcrumb">${crumb}</p>` : ""}
        ${kicker ? `<span class="kicker">${kicker}</span>` : ""}
        <h1>${h1}</h1>
        <p>${sub}</p>
        <div class="hero-actions">
          <a href="${cta}" class="btn btn-primary btn-lg">${ctaText}</a>
          <a href="sms:6293011813" class="btn btn-outline btn-lg">${I.text} Text Rapid Wash</a>
        </div>
      </div>
    </section>
`;

const finalCta = (h = "Ready to Restore Your Property's Curb Appeal?") => `
    <section class="cta-section">
      <div class="container">
        <h2>${h}</h2>
        <p>Get a free, no-obligation quote from your local Middle Tennessee team.</p>
        <div class="cta-actions">
          <a href="quote.html" class="btn btn-white btn-lg">Get My Free Quote</a>
          <a href="sms:6293011813" class="btn btn-ghost-white btn-lg">Text Rapid Wash</a>
        </div>
      </div>
    </section>
`;

const PAIRS = {
  porch: ["assets/jobs/before-porch.jpg", "Stained covered porch before cleaning", "assets/jobs/after-porch.jpg", "Covered porch after cleaning"],
  backdeck: ["assets/jobs/before-back-deck.jpg", "Back deck before cleaning", "assets/jobs/after-back-deck.jpg", "Back deck after cleaning"],
  backdeckwide: ["assets/jobs/before-back-deck.jpg", "Back deck before cleaning", "assets/jobs/after-back-deck-video.jpg", "Back deck after cleaning"],
  concrete: ["assets/concrete-before.jpg", "Dirty concrete driveway before cleaning", "assets/concrete-after.jpg", "Concrete driveway after cleaning"],
  deck: ["assets/deck-before.jpg", "Deck railing with mildew before cleaning", "assets/deck-after.jpg", "Clean white deck railing after cleaning"],
};
const slider = (key, label, group = "", hidden = false) => {
  const [b, ba, a, aa] = PAIRS[key];
  return `<div class="ba" data-ba${group ? ` data-ba-group="${group}" data-ba-name="${key}"` : ""}${hidden ? " hidden" : ""}>
            <img src="${a}" alt="${aa}" loading="lazy" />
            <img class="ba-before" src="${b}" alt="${ba}" loading="lazy" />
            <input type="range" min="0" max="100" value="50" aria-label="${label}: drag to compare before and after" />
            <span class="ba-handle" aria-hidden="true"></span>
            <span class="tag tag-before">BEFORE</span>
            <span class="tag tag-after">AFTER</span>
          </div>`;
};
const baTabs = (group) => `
        <div class="ba-wrap">
          <div class="ba-tabs" role="tablist" data-ba-tabs="${group}">
            <button type="button" role="tab" aria-selected="true" data-ba-tab="porch">Porch</button>
            <button type="button" role="tab" aria-selected="false" data-ba-tab="backdeckwide">Back deck</button>
            <button type="button" role="tab" aria-selected="false" data-ba-tab="concrete">Driveway</button>
            <button type="button" role="tab" aria-selected="false" data-ba-tab="deck">Deck railing</button>
          </div>
          ${slider("porch", "Porch", group)}
          ${slider("backdeckwide", "Back deck", group, true)}
          ${slider("concrete", "Driveway", group, true)}
          ${slider("deck", "Deck railing", group, true)}
          <p class="ba-note">Drag the handle or use the arrow keys. Before and after photos are from the same job, not always the exact same angle.</p>
        </div>`;

const serviceJsonLd = (s) => `
  <script type="application/ld+json">
  ${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.line,
    provider: { "@id": `${SITE}#business` },
    areaServed: [{ "@type": "City", name: "Carthage, TN" }, { "@type": "AdministrativeArea", name: "Middle Tennessee" }],
    url: `${SITE}${s.slug}.html`,
  })}
  </script>`;

// ---------- Service area data ----------
const towns = RW.TOWNS.map((t) => RW.town(t[0])).filter((t) => t.name !== "South Carthage").sort((a, b) => a.mi - b.mi);
const feeRows = RW.FEES.map((t, i) => {
  const from = i === 0 ? 0 : RW.FEES[i - 1].max;
  return `<tr><td><span class="swatch swatch-${i}"></span>${from === 0 ? "Up to" : `${from} to`} ${t.max} miles</td><td>${t.fee ? `$${t.fee} per visit` : "No travel fee"}</td></tr>`;
}).join("\n              ") + `\n              <tr><td>Over ${RW.FEES.at(-1).max} miles</td><td>Ask us</td></tr>`;
const townList = RW.FEES.map((t, i) => {
  const from = i === 0 ? -1 : RW.FEES[i - 1].max;
  const list = towns.filter((x) => x.mi > from && x.mi <= t.max).map((x) => `${x.name} (${x.mi} mi)`).join(", ");
  return `<h3>${t.fee ? `$${t.fee} travel fee` : "No travel fee"}</h3><p>${list}</p>`;
}).join("\n          ");

// ---------- Pages ----------
const pages = {};

pages["services.html"] = head({
  title: "Exterior Cleaning Services in Middle Tennessee | Rapid Wash",
  desc: "House soft washing, driveway and concrete cleaning, deck and fence cleaning, windows, gutters and new construction cleanup from Rapid Wash in Carthage, TN.",
  url: "services.html",
}) + header("services.html") + `
  <main>${pageHero({ crumb: '<a href="index.html">Home</a> / Services', kicker: "What We Clean", h1: "Every surface, the right method.", sub: "Six exterior cleaning services for homes and businesses in Middle Tennessee. Each one gets the method that suits the surface." })}
    <section class="bg-white">
      <div class="container service-rows-wrap">
        <ol class="service-rows">
${SERVICES.map((s, i) => `          <li class="service-row"><a href="${s.slug}.html" data-peek="${s.img}">
            <span class="num">0${i + 1}</span>
            <div><h3>${s.name}</h3><p>${s.line}</p></div>
            <span class="arrow">${I.arrow}</span>
          </a></li>`).join("\n")}
          <li class="service-row"><a href="christmas-lighting.html" data-peek="assets/christmas-concept-roofline.jpg">
            <span class="num">07</span>
            <div><h3>Christmas Lighting</h3><p>Seasonal. Send photos, get a free design mockup, and approve it before anything goes up.</p></div>
            <span class="arrow">${I.arrow}</span>
          </a></li>
        </ol>
        <div class="service-peek" aria-hidden="true"><img src="${SERVICES[0].img}" alt="" data-peek-img /></div>
      </div>
    </section>

    <section class="bg-muted">
      <div class="container">
        <div class="section-header">
          <span class="kicker">How We Clean</span>
          <h2>Soft wash the house. Pressure wash the concrete.</h2>
          <p>Different surfaces need different methods. High pressure on siding can damage it, and low pressure on a driveway barely touches it.</p>
        </div>
        <div class="method-grid">
          <div class="method"><span class="pressure">Low pressure</span><h3>Siding, brick, trim</h3><p>A cleaning solution does the work, then a gentle rinse.</p></div>
          <div class="method"><span class="pressure">Full pressure</span><h3>Driveways, sidewalks, patios</h3><p>Professional pressure washers and surface cleaners for an even finish.</p></div>
          <div class="method"><span class="pressure">Right pressure</span><h3>Decks, fences, gutters</h3><p>Matched to the surface so it comes clean without damage.</p></div>
        </div>
      </div>
    </section>

    <section class="bg-white">
      <div class="container">
        <div class="section-header">
          <span class="kicker">Pricing</span>
          <h2>Our rates</h2>
          <p>Every quote is free. These are the rates we price from; we confirm your exact price before any work starts.</p>
        </div>
        <table class="fee-table" style="max-width: 44rem; margin: 0 auto;">
          <thead><tr><th>Service</th><th>Rate</th></tr></thead>
          <tbody>
            <tr><td>House soft wash, 1-story</td><td>${rate(R.soft1)} per sq ft</td></tr>
            <tr><td>House soft wash, 2-story</td><td>${rate(R.soft2)} per sq ft</td></tr>
            <tr><td>Driveways, sidewalks, patios, concrete</td><td>${rate(R.concrete)} per sq ft</td></tr>
            <tr><td>Windows, gutters, decks, fences, new construction</td><td>Free quote</td></tr>
            <tr><td>Travel, over ${RW.FEES[0].max} miles from Carthage</td><td><a href="service-area.html" class="text-link">See travel fees</a></td></tr>
          </tbody>
        </table>
      </div>
    </section>
${finalCta()}  </main>
` + footer() + scripts;

SERVICES.forEach((s, i) => {
  const others = SERVICES.filter((x) => x !== s).slice(0, 3);
  pages[`${s.slug}.html`] = head({
    title: esc(`${s.name} in Middle Tennessee | Rapid Wash`),
    desc: esc(`${s.line} Free quotes from Rapid Wash in Carthage, TN.`),
    url: `${s.slug}.html`,
    extra: serviceJsonLd(s),
  }) + header("services.html") + `
  <main>${pageHero({ crumb: `<a href="index.html">Home</a> / <a href="services.html">Services</a> / ${esc(s.short)}`, kicker: esc(s.tag), h1: esc(s.h1), sub: s.sub, cta: q(s.quote), ctaText: "Get a Quote for This" })}
    <section class="bg-white">
      <div class="container cols">
        <div class="prose">
          <h2>About this service</h2>
          <p>${s.about}</p>
          <h3>How we do it</h3>
          <p>${s.how}</p>
          <h3>Good to know</h3>
          <ul class="check-list">
            ${s.good.map((g) => `<li>${I.check}${g}</li>`).join("\n            ")}
          </ul>
          ${s.ba ? `<h3>Before and after</h3>\n          ${slider(s.ba[0], s.ba[1])}\n          <p class="ba-note">Drag the handle or use the arrow keys. Before and after photos are from the same job, not always the exact same angle.</p>` : ""}
        </div>
        <aside class="side-card">
          <img src="${s.img}" alt="${s.imgAlt}" loading="lazy" />
          <h3>What it costs</h3>
          <div class="price-line">${s.price}</div>
          <p class="fine">${s.price2}. Quotes are free, and we confirm your price before any work starts.</p>
          <p class="fine">Over ${RW.FEES[0].max} miles from Carthage? <a href="service-area.html" class="text-link">See travel fees</a>.</p>
          <a href="${q(s.quote)}" class="btn btn-primary btn-full btn-lg">Get a Quote for This</a>
          <a href="plans.html" class="btn btn-outline btn-full">Add it to a yearly plan</a>
        </aside>
      </div>
    </section>

    <section class="bg-muted">
      <div class="container">
        <div class="section-header"><h2>Often paired with</h2></div>
        <div class="related">
          ${others.map((o) => `<a href="${o.slug}.html"><strong>${o.name}</strong><span>${o.line}</span></a>`).join("\n          ")}
        </div>
      </div>
    </section>
${finalCta()}  </main>
` + footer() + scripts;
});

pages["our-work.html"] = head({
  title: "Before &amp; After Pressure Washing | Rapid Wash, Middle Tennessee",
  desc: "Drag the slider to see before and after driveway and deck cleaning, plus more exterior cleaning photos. Free quotes from Rapid Wash in Carthage, TN.",
  url: "our-work.html",
}) + header("our-work.html") + `
  <main>${pageHero({ crumb: '<a href="index.html">Home</a> / Before &amp; After', kicker: "See the Difference", h1: "Drag it. See the difference.", sub: "Pick a surface and drag the handle across the photo to compare before and after." })}
    <section class="bg-white">
      <div class="container">${baTabs("work")}
      </div>
    </section>

    <section class="bg-muted">
      <div class="container">
        <div class="section-header"><span class="kicker">On the Job</span><h2>Watch it come clean</h2><p>Short clips from our own jobs.</p></div>
        <div class="reels">
          <figure class="reel">
            <video muted loop playsinline preload="none" poster="assets/jobs/clip-surface-cleaner.jpg" data-autoplay aria-label="Surface cleaner on a porch slab, no streaks">
              <source src="assets/jobs/clip-surface-cleaner.mp4" type="video/mp4" />
            </video>
            <figcaption>Surface cleaner on a porch slab, no streaks</figcaption>
          </figure>
          <figure class="reel">
            <video muted loop playsinline preload="none" poster="assets/jobs/clip-gutter-pole.jpg" data-autoplay aria-label="Washing gutters from the ground">
              <source src="assets/jobs/clip-gutter-pole.mp4" type="video/mp4" />
            </video>
            <figcaption>Washing gutters from the ground</figcaption>
          </figure>
          <figure class="reel">
            <video muted loop playsinline preload="none" poster="assets/jobs/clip-porch-wand.jpg" data-autoplay aria-label="Stained porch slab coming clean">
              <source src="assets/jobs/clip-porch-wand.mp4" type="video/mp4" />
            </video>
            <figcaption>Stained porch slab coming clean</figcaption>
          </figure>
          <figure class="reel">
            <video muted loop playsinline preload="none" poster="assets/jobs/clip-steps.jpg" data-autoplay aria-label="Concrete steps coming clean">
              <source src="assets/jobs/clip-steps.mp4" type="video/mp4" />
            </video>
            <figcaption>Concrete steps coming clean</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="bg-white">
      <div class="container">
        <div class="section-header"><span class="kicker">Job Photos</span><h2>Finished jobs</h2><p>Real Rapid Wash jobs. No stock photos.</p></div>
        <div class="ba-tabs work-filter" role="group" aria-label="Filter photos" data-work-filter>
          <button type="button" aria-pressed="true" data-filter="all">All</button>
          <button type="button" aria-pressed="false" data-filter="house">House washing</button>
          <button type="button" aria-pressed="false" data-filter="concrete">Concrete</button>
          <button type="button" aria-pressed="false" data-filter="deck">Decks</button>
          <button type="button" aria-pressed="false" data-filter="new">New construction</button>
        </div>
        <div class="work-grid" data-work-grid>
          <figure data-cat="new"><img src="assets/jobs/g-new-build-porch.jpg" alt="New build front porch" loading="lazy" /><figcaption>New build front porch</figcaption></figure>
          <figure data-cat="concrete"><img src="assets/jobs/c-ac-pad.jpg" alt="AC pad mid-wash" loading="lazy" /><figcaption>AC pad mid-wash</figcaption></figure>
          <figure data-cat="new"><img src="assets/jobs/g-new-build-siding.jpg" alt="New build siding" loading="lazy" /><figcaption>New build siding</figcaption></figure>
          <figure data-cat="new"><img src="assets/jobs/n-gray-house-side.jpg" alt="Gray house, cleaned up" loading="lazy" /><figcaption>Gray house, cleaned up</figcaption></figure>
          <figure data-cat="house"><img src="assets/jobs/after-white-house-side.jpg" alt="Siding and gutter line, finished" loading="lazy" /><figcaption>Siding and gutter line, finished</figcaption></figure>
          <figure data-cat="deck"><img src="assets/jobs/after-back-deck.jpg" alt="Back deck, finished" loading="lazy" /><figcaption>Back deck, finished</figcaption></figure>
          <figure data-cat="deck"><img src="assets/jobs/after-deck-rails.jpg" alt="Deck rails, finished" loading="lazy" /><figcaption>Deck rails, finished</figcaption></figure>
          <figure data-cat="concrete"><img src="assets/jobs/after-covered-patio.jpg" alt="Covered patio, finished" loading="lazy" /><figcaption>Covered patio, finished</figcaption></figure>
          <figure data-cat="concrete"><img src="assets/jobs/after-porch.jpg" alt="Long covered porch, finished" loading="lazy" /><figcaption>Long covered porch, finished</figcaption></figure>
          <figure data-cat="house"><img src="assets/jobs/g-siding-ac.jpg" alt="Siding along the AC side" loading="lazy" /><figcaption>Siding along the AC side</figcaption></figure>
        </div>
      </div>
    </section>
${finalCta("Want results like these?")}  </main>
` + footer() + scripts;

pages["service-area.html"] = head({
  title: "Service Area &amp; Travel Fees | Rapid Wash, Carthage TN",
  desc: `Rapid Wash is based in Carthage, TN and works up to about ${RW.FEES.at(-1).max} miles out. No travel fee within ${RW.FEES[0].max} miles. See the map and check your town.`,
  url: "service-area.html",
  // Real map tiles via Leaflet; if it fails to load, site.js keeps the drawn SVG map.
  extra: `
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="" />
  <script defer src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>`,
}) + header("service-area.html") + `
  <main>${pageHero({ crumb: '<a href="index.html">Home</a> / Service Area', kicker: "Where We Work", h1: "Based in Carthage. Working about 55 miles out.", sub: `No travel fee within ${RW.FEES[0].max} miles of Carthage. Farther out, a small travel fee per visit covers the drive.` })}
    <section class="bg-white">
      <div class="container area-grid">
        <div class="area-map" data-area-map>
          <svg class="radius-map" data-radius-map viewBox="0 0 520 520" role="img" aria-label="Map of Rapid Wash's service area: rings at ${RW.FEES.map((t) => t.max).join(", ")} miles around Carthage, Tennessee, with nearby towns marked.">
            <g data-rings></g>
            <g data-towns></g>
          </svg>
          <p class="fine">Rings show straight-line distance from Carthage. Driving distance is a little longer.</p>
        </div>
        <div>
          <h2 style="margin-top: 0;">Travel fees</h2>
          <table class="fee-table">
            <thead><tr><th>Distance from Carthage</th><th>Travel fee</th></tr></thead>
            <tbody>
              ${feeRows}
            </tbody>
          </table>
          <p class="fine">Travel fees are per visit and added to your quote. Distance is measured in a straight line from Carthage, TN.</p>

          <div class="side-card town-check" data-town-check style="margin-top: 1.5rem;">
            <h3>Check your town</h3>
            <label for="townCheck" class="fine">Pick the closest town</label>
            <select id="townCheck"><option value="" disabled selected>Select a town</option></select>
            <p class="town-result" data-town-result aria-live="polite"></p>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-muted">
      <div class="container prose">
        <h2>Towns we work in</h2>
          ${townList}
        <p class="fine">Don't see your town? Text your address to <a href="sms:6293011813" class="text-link">(629) 301-1813</a> and we'll tell you if we can get there.</p>
      </div>
    </section>
${finalCta()}  </main>
` + footer() + scripts;

pages["plans.html"] = head({
  title: "Build a Yearly Cleaning Plan | Rapid Wash, Middle Tennessee",
  desc: "Pick your months and services and see an instant estimate based on Rapid Wash's real rates. Send it to us and we confirm the price for your property.",
  url: "plans.html",
}) + header("plans.html") + `
  <main>${pageHero({ crumb: '<a href="index.html">Home</a> / Plans', kicker: "Yearly Plans", h1: "Build your plan. See your price.", sub: "Pick the months you want us out, choose what we clean on each visit, and watch the estimate update as you go." })}
    <section class="bg-muted plan" data-plan>
      <div class="container plan-grid">
        <form novalidate>
          <div class="plan-step">
            <h3><span>1</span>When should we come?</h3>
            <p>Tap every month you want a visit, or start from a preset.</p>
            <div class="months" data-plan-months></div>
            <div class="presets">
              <button type="button" data-preset="twice">Spring + fall</button>
              <button type="button" data-preset="three">Spring, summer, fall</button>
              <button type="button" data-preset="four">Every season</button>
            </div>
          </div>

          <div class="plan-step">
            <h3><span>2</span>Tell us about the property</h3>
            <p>We use this to estimate the price. Rough numbers are fine.</p>
            <div class="form-grid">
              <div class="form-field"><label for="homeSqft">Home size (sq ft)</label><input id="homeSqft" name="homeSqft" type="number" inputmode="numeric" min="0" placeholder="2000" /></div>
              <div class="form-field"><label for="stories">Stories</label><select id="stories" name="stories"><option value="1">1-story</option><option value="2">2-story</option></select></div>
            </div>
            <div class="form-grid">
              <div class="form-field"><label for="concreteSqft">Driveway &amp; concrete (sq ft)</label><input id="concreteSqft" name="concreteSqft" type="number" inputmode="numeric" min="0" placeholder="600" /></div>
              <div class="form-field"><label for="planTown">Town</label><select id="planTown" name="town"><option value="">Select a town</option></select></div>
            </div>
          </div>

          <div class="plan-step">
            <h3><span>3</span>What should we do each visit?</h3>
            <p data-plan-empty>Pick your months above first.</p>
            <div data-plan-visits></div>
          </div>

          <div class="plan-step">
            <h3><span>4</span>Send it for pricing</h3>
            <p>We look at the property and confirm the price for each visit. No obligation.</p>
            <div class="form-grid">
              <div class="form-field"><label for="planName">Name *</label><input id="planName" name="name" autocomplete="name" /></div>
              <div class="form-field"><label for="planPhone">Phone *</label><input id="planPhone" name="phone" type="tel" autocomplete="tel" /></div>
            </div>
            <div class="form-grid">
              <div class="form-field"><label for="planEmail">Email</label><input id="planEmail" name="email" type="email" autocomplete="email" /></div>
              <div class="form-field"><label for="planAddress">Street address</label><input id="planAddress" name="address" autocomplete="street-address" /></div>
            </div>
            <div class="form-field"><label for="planNotes">Anything to note?</label><textarea id="planNotes" name="notes"></textarea></div>
            <span class="form-error" data-plan-error aria-live="polite"></span>
            <button type="submit" class="btn btn-primary btn-full btn-lg">Send My Plan for Pricing</button>
            <div class="form-hint" data-plan-sent hidden>
              ${I.done}
              <p><strong>Almost done: press Send.</strong> Your email app should have opened with your plan filled in. Press Send so it reaches Rapid Wash. If it didn't open, text <a href="sms:6293011813">(629) 301-1813</a>.</p>
            </div>
          </div>
        </form>

        <aside class="plan-summary" aria-live="polite">
          <span class="kicker kicker-light">Your plan</span>
          <p data-plan-count>No visits yet</p>
          <div class="per">Billed per visit. You only pay when we come out.</div>
          <ul class="plan-list" data-plan-list></ul>
          <div class="plan-total"><span>Estimated year total</span><strong data-plan-year>$0</strong></div>
          <p>Estimated from our rates: house soft wash ${rate(R.soft1)}/sq ft (1-story) or ${rate(R.soft2)}/sq ft (2-story), concrete ${rate(R.concrete)}/sq ft.</p>
          <p data-plan-fee></p>
          <p data-plan-quoted></p>
          <hr />
          <p class="fine" style="color: rgba(255,255,255,0.6);">This is an estimate, not a final price. We confirm the price for each visit after we see the property.</p>
        </aside>
      </div>
    </section>

    <section class="bg-white">
      <div class="container">
        <div class="section-header"><span class="kicker">How Plans Work</span><h2>Set it once. Stop thinking about it.</h2></div>
        <ol class="steps steps-3">
          <li class="step"><span class="step-num">1</span><h3>Build your plan</h3><p>Pick your months and what gets cleaned on each visit.</p></li>
          <li class="step"><span class="step-num">2</span><h3>We confirm the price</h3><p>We look at the property and confirm the price for each visit.</p></li>
          <li class="step"><span class="step-num">3</span><h3>We keep it clean</h3><p>We schedule each visit with you ahead of time. Change it whenever you need to.</p></li>
        </ol>
      </div>
    </section>
${finalCta()}  </main>
` + footer() + scripts;

pages["about.html"] = head({
  title: "About Rapid Wash | Exterior Cleaning in Carthage, TN",
  desc: "Rapid Wash is a locally owned exterior cleaning and Christmas lighting company based in Carthage, Tennessee, serving homeowners in Middle Tennessee.",
  url: "about.html",
}) + header("about.html") + `
  <main>${pageHero({ crumb: '<a href="index.html">Home</a> / About', kicker: "About Rapid Wash", h1: "A Carthage company, built on doing it right.", sub: "Rapid Wash is a locally owned exterior cleaning and Christmas lighting company based in Carthage, Tennessee, serving homeowners in Middle Tennessee." })}
    <section class="bg-white">
      <div class="container">
        <div class="section-header"><span class="kicker">How We Work</span><h2>Four things you can hold us to</h2></div>
        <figure class="rig-photo"><img data-rig src="assets/jobs/rig-night.jpg" alt="Rapid Wash equipment trailer with a water tank and hose reels" width="1179" height="786" loading="lazy" /><figcaption>Our rig: water tank, hose reels and gear, ready for the job.</figcaption></figure>
        <div class="method-grid" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));">
          <div class="method"><span class="pressure">01</span><h3>Free quotes, rates up front</h3><p>Quotes are free, and our main rates are <a href="services.html" class="text-link">on the site</a>. We confirm your price before any work starts.</p></div>
          <div class="method"><span class="pressure">02</span><h3>The right method</h3><p>Soft wash for siding. Full pressure for concrete. The right pressure for decks and fences.</p></div>
          <div class="method"><span class="pressure">03</span><h3>Straight answers</h3><p>We tell you what we don't do: no sealing or staining, no gutter guards, no windows above two stories.</p></div>
          <div class="method"><span class="pressure">04</span><h3>Text us directly</h3><p>Text the team at <a href="sms:6293011813" class="text-link">(629) 301-1813</a>. No call center.</p></div>
        </div>
      </div>
    </section>

    <section class="bg-muted">
      <div class="container">
        <dl class="about-facts">
          <div><dt>What we do</dt><dd>Year-round exterior cleaning and seasonal Christmas light installation</dd></div>
          <div><dt>Based in</dt><dd>Carthage, Tennessee</dd></div>
          <div><dt>Service area</dt><dd>About ${RW.FEES.at(-1).max} miles around Carthage. <a href="service-area.html">See the map and travel fees</a>.</dd></div>
          <div><dt>Services</dt><dd>Pressure washing, soft washing, window cleaning, gutter cleaning, deck and fence cleaning, driveway and concrete cleaning, new construction cleanup, and Christmas light installation</dd></div>
          <div><dt>Who we work with</dt><dd>Homes and businesses for exterior cleaning; homeowners for Christmas lighting</dd></div>
          <div><dt>Contact</dt><dd>Call or text <a href="sms:6293011813">(629) 301-1813</a> &middot; <a href="mailto:rapidwashprosbros@gmail.com">rapidwashprosbros@gmail.com</a></dd></div>
        </dl>
      </div>
    </section>
${finalCta()}  </main>
` + footer() + scripts;

const opt = (name, value, type = "checkbox", checked = false) =>
  `<label class="wiz-option"><input type="${type}" name="${name}" value="${value}"${checked ? " checked" : ""} /> ${esc(value)}</label>`;
const QUOTE_SERVICES = [...SERVICES.map((s) => s.quote), "Christmas Lighting", "Something else"];

pages["quote.html"] = head({
  title: "Get a Free Quote | Rapid Wash, Middle Tennessee",
  desc: "Answer a few quick questions and send Rapid Wash your free quote request. Pressure washing, soft washing, windows, gutters and Christmas lighting.",
  url: "quote.html",
}) + header("") + `
  <main class="wiz-page">
    <div class="container">
      <div class="wiz" data-wizard>
        <div data-wiz-form>
          <div class="wiz-top"><span data-wiz-count>1 / 6</span><span>Prefer to text? <a href="sms:6293011813">(629) 301-1813</a></span></div>
          <div class="wiz-progress"><span data-wiz-bar></span></div>

          <form novalidate>
            <div class="wiz-step" data-need="service">
              <h1>What needs cleaning?</h1>
              <p class="lead">Pick everything that applies.</p>
              <div class="wiz-options">
                ${QUOTE_SERVICES.map((s) => opt("service", s)).join("\n                ")}
              </div>
              <span class="form-error" aria-live="polite"></span>
            </div>

            <div class="wiz-step" hidden>
              <h2>Is it a home or a business?</h2>
              <p class="lead">We clean both.</p>
              <div class="wiz-options">
                ${opt("property", "Home", "radio", true)}
                ${opt("property", "Business", "radio")}
                ${opt("property", "Rental or other", "radio")}
              </div>
            </div>

            <div class="wiz-step" hidden>
              <h2>Where is the property?</h2>
              <p class="lead">So we can check the distance from Carthage.</p>
              <label class="field" for="wizTown">Closest town</label>
              <select id="wizTown" name="town"><option value="">Select a town</option></select>
              <p class="wiz-fee" data-wiz-fee aria-live="polite"></p>
              <label class="field" for="wizAddress">Street address (optional)</label>
              <input type="text" id="wizAddress" name="address" autocomplete="street-address" placeholder="123 Main St" />
            </div>

            <div class="wiz-step" hidden>
              <h2>When would you like it done?</h2>
              <p class="lead">No pressure. A price is a fine place to start.</p>
              <div class="wiz-options">
                ${["As soon as possible", "In the next month", "Just getting a price", "On a yearly plan"].map((t, i) => opt("timing", t, "radio", i === 2)).join("\n                ")}
              </div>
            </div>

            <div class="wiz-step" hidden>
              <h2>Anything we should know?</h2>
              <p class="lead">Size of the house or driveway, problem spots, gate codes. For Christmas lighting, you'll send photos after this.</p>
              <textarea name="message" aria-label="Details" placeholder="Two-story house, long driveway, mildew on the north side..."></textarea>
            </div>

            <div class="wiz-step" data-need="contact" hidden>
              <h2>Where should we send your quote?</h2>
              <p class="lead">We'll follow up by text or call.</p>
              <label class="field" for="wizName">Name *</label>
              <input type="text" id="wizName" name="name" autocomplete="name" />
              <label class="field" for="wizPhone">Phone *</label>
              <input type="tel" id="wizPhone" name="phone" autocomplete="tel" />
              <label class="field" for="wizEmail">Email</label>
              <input type="email" id="wizEmail" name="email" autocomplete="email" />
              <span class="form-error" aria-live="polite"></span>
            </div>

            <div class="wiz-nav">
              <button type="button" class="btn btn-back btn-lg" data-wiz-back hidden>Back</button>
              <button type="button" class="btn btn-primary btn-lg" data-wiz-next>Continue</button>
              <button type="submit" class="btn btn-primary btn-lg" data-wiz-submit hidden>Send My Quote Request</button>
              <span class="wiz-hint">or press Enter</span>
            </div>
          </form>
        </div>

        <div class="wiz-done" data-wiz-done hidden>
          <div class="quote-success-icon">${I.done}</div>
          <h2>Almost Done: Press Send</h2>
          <p>Your email app should have opened with your quote request filled in. Press <strong>Send</strong> so it reaches Rapid Wash. If it didn't open, text your request to <a href="sms:6293011813">(629) 301-1813</a>.</p>
          <p data-wiz-photo hidden><strong>Next step:</strong> send photos of the sides and areas of your home you want lit. Text them to <a href="sms:6293011813">(629) 301-1813</a> or attach them to your quote email. We'll use them to create your free mockup.</p>
          <button type="button" class="btn btn-outline" data-wiz-again>Send Another Request</button>
        </div>
      </div>
    </div>
  </main>
` + footer(false) + scripts;


pages["christmas-lighting.html"] = head({
  title: "Christmas Light Installation | Rapid Wash, Middle Tennessee",
  desc: "Seasonal Christmas light installation from Rapid Wash in Carthage, TN. Send photos, get a free design mockup, and approve it before anything goes up.",
  url: "christmas-lighting.html",
  robots: "noindex, follow",
}) + header("") + `
  <main>${pageHero({ crumb: '<a href="index.html">Home</a> / <a href="services.html">Services</a> / Christmas Lighting', kicker: "Seasonal Service", h1: "Professional Christmas Lighting in Middle Tennessee", sub: "Send photos of your home, get a free design mockup, and approve it before anything goes up.", cta: q("Christmas Lighting"), ctaText: "Get My Christmas Lighting Quote" })}
    <section class="bg-white">
      <div class="container split">
        <div class="split-copy">
          <h2>Lights done right, with a free mockup first</h2>
          <p>
            You want the house to look great for the holidays, without spending a weekend on a ladder untangling strands. Rapid Wash brings the same care we put into every exterior cleaning job to hanging your Christmas lights, so your home looks clean, finished, and ready for the season.
          </p>
          <ul class="check-list">
            <li><svg class="icon" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>A home that stands out on your street</li>
            <li><svg class="icon" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>A professional-looking, consistent installation</li>
            <li><svg class="icon" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>Your time and weekends back</li>
            <li><svg class="icon" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>A free design mockup before anything is installed</li>
          </ul>
          <p class="split-note">
            Every home is different. Send us photos of the areas you want lit and we'll create a free design mockup. You can request changes before anything is installed.
          </p>
          <div class="split-actions">
            <a href="quote.html?service=Christmas%20Lighting" class="btn btn-primary btn-lg">Get My Christmas Lighting Quote</a>
            <a href="lights.html" class="btn btn-outline btn-lg">Use the Lighting Request Form</a>
          </div>
        </div>
        <div class="split-visual">
          <img src="assets/christmas-concept-roofline.jpg" alt="Example concept image: a roof gable outlined with straight, evenly spaced warm white Christmas lights" width="1200" height="900" loading="lazy" />
          <span class="concept-tag">Concept image</span>
        </div>
      </div>
    </section>

  </main>
` + footer() + scripts;

for (const [file, html] of Object.entries(pages)) fs.writeFileSync(path.join(ROOT, file), html.replace(/\n{3,}/g, "\n\n"));

// Shared header/footer also go into index.html (between the marker comments).
// (index.html has the same header/footer pasted in; update it by hand if NAV changes)
console.log("wrote", Object.keys(pages).length, "pages");
