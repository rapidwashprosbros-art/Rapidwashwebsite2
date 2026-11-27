// PREVIEW ONLY: flip through candidate photos/clips on every page, lock favorites, save picks.
// Removed from the site once picks are final. Picks live in localStorage across pages and are
// saved to the artifact db (doc picks/final) so Claude can read them.
(function () {
  const J = "assets/jobs/";
  const PAGE = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
  // Pages that have photos; a page is "done" when every slot on it is locked.
  const PAGES = ["index", "our-work", "services", "house-washing", "driveway-cleaning", "deck-fence-cleaning",
    "window-cleaning", "gutter-cleaning", "new-construction-cleaning"];
  const PAGE_NAMES = { index: "Home", "our-work": "Before & After", services: "Services", "house-washing": "House Washing",
    "driveway-cleaning": "Driveways", "deck-fence-cleaning": "Decks & Fences", "window-cleaning": "Windows",
    "gutter-cleaning": "Gutters", "new-construction-cleaning": "New Construction" };

  const CLIPS = [
    ["surface-cleaner", "Surface cleaner on a porch slab, no streaks"],
    ["deck-boards", "Gray deck boards back to wood color"],
    ["soft-wash-house", "Washing a whole house, siding to slab"],
    ["gutter-pole", "Washing gutters from the ground"],
    ["steps", "Concrete steps coming clean"],
    ["porch-wand", "Stained porch slab coming clean"],
    ["rig-setup", "Set up and ready at a two-story home"],
    ["cape-cod-house", "Two-story house wash in progress"],
    ["new-build-walk", "Walkaround of a finished new build"],
    ["siding-walk", "Walking the siding up close"],
    ["picket-fence", "White picket fence and stone path"],
  ].map(([id, cap]) => ({ id, label: cap, cap }));
  const HEROES = [
    ["after-covered-patio", "Covered patio", "Clean covered patio after a Rapid Wash cleaning"],
    ["hero-whole-house", "Whole house, on the job", "Rapid Wash on the job at a two-story home"],
    ["hero-long-porch", "Long covered porch", "Long covered porch after a Rapid Wash cleaning"],
    ["hero-back-deck", "Back deck", "Back deck after a Rapid Wash cleaning"],
    ["hero-gray-siding", "Gray siding", "Clean gray siding after a Rapid Wash house wash"],
    ["hero-white-siding", "White siding", "Clean white siding after a Rapid Wash house wash"],
  ].map(([id, label, alt]) => ({ id, label, alt, src: J + id + ".jpg" }));
  // Single photos (gallery, service photos). cat feeds the Our Work filter buttons.
  const PHOTOS = [
    ["after-covered-patio", "Covered patio, finished", "concrete"],
    ["after-porch", "Long covered porch, finished", "concrete"],
    ["after-siding", "Siding, finished", "house"],
    ["after-siding-window", "Siding and window trim, finished", "house"],
    ["after-white-house-side", "Siding and gutter line, finished", "house"],
    ["after-back-deck", "Back deck, finished", "deck"],
    ["after-deck-wide", "Deck and steps, finished", "deck"],
    ["after-deck-rails", "Deck rails, finished", "deck"],
    ["after-deck-steps", "Deck steps, finished", "deck"],
    ["after-new-build-front", "New build front, cleaned up", "new"],
    ["after-new-build-back", "New build back patio, cleaned up", "new"],
    ["after-new-build-patio", "New build patio, cleaned up", "new"],
    ["hero-whole-house", "Two-story house wash, on the job", "house"],
    // 4:5 tiles cut from the rest of Levi's photos and video frames
    ["g-back-deck-wide", "Back deck and steps, finished", "deck"],
    ["g-deck-rails", "Covered deck rails, cleaned", "deck"],
    ["g-deck-video-wide", "Back deck from the yard, finished", "deck"],
    ["g-deck-boards-mid", "Deck boards mid-clean", "deck"],
    ["g-white-railing", "White deck railing and porch", "deck"],
    ["g-picket-fence", "White picket fence", "deck"],
    ["g-long-porch", "Long covered porch, finished", "concrete"],
    ["g-covered-patio", "Covered patio, finished", "concrete"],
    ["g-patio-line", "Clean line on a back patio, mid-wash", "concrete"],
    ["g-porch-stains", "Rust and dirt coming off a porch slab", "concrete"],
    ["g-surface-cleaner", "Surface cleaner on a porch slab", "concrete"],
    ["g-steps-mid", "Concrete steps mid-clean", "concrete"],
    ["g-porch-wand", "Porch slab mid-clean", "concrete"],
    ["g-gray-siding", "Gray siding, finished", "house"],
    ["g-siding-window", "Siding and window trim, finished", "house"],
    ["g-white-siding-ac", "White siding, finished", "house"],
    ["g-soffit", "Soffit and trim", "house"],
    ["g-siding-gutter", "Siding and gutter line", "house"],
    ["g-cape-cod-front", "Two-story house wash, on the job", "house"],
    ["g-cape-cod-yard", "Two-story house from the yard, mid-job", "house"],
    ["g-cape-cod-close", "Two-story house wash in progress", "house"],
    ["g-rig-setup", "Set up at a two-story home", "house"],
    ["g-whole-house", "Whole-house wash in progress", "house"],
    ["g-gutter-pole", "Cleaning gutters from the ground", "house"],
    ["g-white-siding-walk", "White vinyl siding up close", "house"],
    ["g-siding-ac", "Siding along the AC side", "house"],
    ["g-new-build-porch", "New build front porch", "new"],
    ["g-new-build-side", "New build siding and steps", "new"],
    ["g-new-build-siding", "New build siding", "new"],
    ["g-new-build-mid", "New build porch, mid-wash", "new"],
    ["g-new-build-door", "New build back door and slab", "new"],
    ["g-new-build-front-video", "New build front, cleaned up", "new"],
    // more concrete (added at the end so saved picks keep their place)
    ["c-sc-contrast", "Surface cleaner leaving a clean path", "concrete"],
    ["c-sc-slab", "Surface cleaner, even passes on a slab", "concrete"],
    ["c-sc-back-porch", "Surface cleaner on a back porch", "concrete"],
    ["c-sc-edge", "Surface cleaner up to the porch edge", "concrete"],
    ["c-sc-walkway", "Clean strip along a porch wall", "concrete"],
    ["c-door-line", "Clean line by the porch door", "concrete"],
    ["c-door-stains", "Stains coming off by the door", "concrete"],
    ["c-clean-path", "Clean path through a dirty slab", "concrete"],
    ["c-bright-stripe", "Fresh clean stripe on a slab", "concrete"],
    ["c-stains-spray", "Lifting rust stains off a porch", "concrete"],
    ["c-post-wand", "Cleaning around a porch post", "concrete"],
    ["c-post-edge", "Edging along a porch post", "concrete"],
    ["c-grass-edge", "Edging a slab along the grass", "concrete"],
    ["c-steps-stripe", "Clean stripe across a step", "concrete"],
    ["c-steps-wet", "Front steps mid-clean", "concrete"],
    ["c-wet-patch", "Porch slab, half washed", "concrete"],
    ["c-wand-feet", "Porch slab mid-wash", "concrete"],
    ["c-ac-pad", "AC pad mid-wash", "concrete"],
    ["c-nb-slab", "New build patio slab, cleaned up", "concrete"],
    ["c-drive-new", "New build driveway, on the job", "concrete"],
  ].map(([id, label, cat]) => ({ id, label, cat, alt: label, src: J + id + ".jpg" }));
  // Before/after pairs for the sliders and the scroll scene. "older" = photos from the old site.
  const PAIRS = [
    ["porch", "Porch", "covered porch", J + "before-porch.jpg", J + "after-porch.jpg"],
    ["back-deck", "Back deck", "back deck", J + "before-back-deck.jpg", J + "after-back-deck.jpg"],
    ["deck-rails", "Deck rails", "deck", J + "before-deck-rails.jpg", J + "after-deck-rails.jpg"],
    ["deck-steps", "Deck steps", "deck and steps", J + "before-deck-steps.jpg", J + "after-deck-steps.jpg"],
    ["old-driveway", "Driveway (older photo)", "driveway", "assets/concrete-before.jpg", "assets/concrete-after.jpg"],
    ["old-railing", "Deck railing (older photo)", "deck railing", "assets/deck-before.jpg", "assets/deck-after.jpg"],
    // added later: kept at the end so saved picks keep pointing at the same pairs
    ["back-deck-b", "Back deck (after: rails up close)", "back deck", J + "before-back-deck.jpg", J + "after-back-deck-rails.jpg"],
    ["back-deck-c", "Back deck (after: wide from yard)", "back deck", J + "before-back-deck.jpg", J + "after-back-deck-video.jpg"],
  ].map(([id, label, noun, before, after]) => ({ id, label, noun, before, after }));

  const main = document.querySelector("main") || document.body;
  const slots = [];
  const add = (key, name, opts, host, apply, current) => slots.push({ key, name, opts, host, apply, current });
  const idxOf = (opts, test) => Math.max(0, opts.findIndex(test));
  const file = (el) => (el.getAttribute("src") || "").split("/").pop();
  const handled = new Set();

  // Home hero
  const heroImg = main.querySelector('img[fetchpriority="high"]');
  if (heroImg && PAGE === "index") {
    handled.add(heroImg);
    add("index:hero", "Main photo", HEROES, heroImg.parentElement,
      (o) => { heroImg.src = o.src; heroImg.alt = o.alt; }, idxOf(HEROES, (h) => h.src.endsWith(file(heroImg))));
  }
  // Scroll scene
  const scene = main.querySelector("[data-clean-scene]");
  if (scene) {
    const [b, a] = scene.querySelectorAll("img"); handled.add(b); handled.add(a);
    const p = [...scene.querySelectorAll("p")].find((x) => /real Rapid Wash job/.test(x.textContent));
    add(PAGE + ":scene", "Scroll scene", PAIRS, scene.querySelector(".clean-sticky") || scene, (o) => {
      b.src = o.before; b.alt = "Before cleaning: " + o.noun; a.src = o.after; a.alt = "After cleaning: " + o.noun;
      if (p) p.textContent = "A real Rapid Wash job: this " + o.noun + ", before and after.";
    }, idxOf(PAIRS, (x) => x.before.endsWith(file(b))));
  }
  // Before/after sliders. Tabbed sets (Home + Our Work) share one lock per tab position.
  main.querySelectorAll("[data-ba]").forEach((ba, i) => {
    const after = ba.querySelector("img:not(.ba-before)"), before = ba.querySelector(".ba-before");
    handled.add(after); handled.add(before);
    const group = ba.dataset.baGroup, name = ba.dataset.baName;
    const tabs = group && main.querySelector('[data-ba-tabs="' + group + '"]');
    const tab = tabs && tabs.querySelector('[data-ba-tab="' + name + '"]');
    const pos = tab ? [...tabs.querySelectorAll("[data-ba-tab]")].indexOf(tab) + 1 : i + 1;
    const key = tab ? "slider-tab" + pos : PAGE + ":slider" + pos;
    const range = ba.querySelector("input[type=range]");
    add(key, tab ? "Slider tab " + pos : "Slider", PAIRS, ba, (o) => {
      before.src = o.before; before.alt = o.label.replace(/ \(.*\)$/, "") + " before cleaning";
      after.src = o.after; after.alt = o.label.replace(/ \(.*\)$/, "") + " after cleaning";
      if (tab) tab.textContent = o.label.replace(/ \(.*\)$/, "");
      if (range) range.setAttribute("aria-label", o.label + ": drag to compare before and after");
    }, idxOf(PAIRS, (x) => x.before.endsWith(file(before))));
  });
  // Clips (Home + Our Work share one lock per clip position)
  main.querySelectorAll(".reels .reel").forEach((fig, i) => {
    const v = fig.querySelector("video"), s = v.querySelector("source"), c = fig.querySelector("figcaption");
    add("clip" + (i + 1), "Clip " + (i + 1), CLIPS, fig, (o) => {
      v.poster = J + "clip-" + o.id + ".jpg"; s.src = J + "clip-" + o.id + ".mp4"; v.setAttribute("aria-label", o.cap);
      if (c) c.textContent = o.cap; v.load(); v.play().catch(() => {});
    }, idxOf(CLIPS, (x) => s.getAttribute("src").includes("clip-" + x.id + ".mp4")));
  });
  // Our Work gallery
  main.querySelectorAll("[data-work-grid] figure").forEach((fig, i) => {
    const img = fig.querySelector("img"), c = fig.querySelector("figcaption"); handled.add(img);
    add("our-work:gallery" + (i + 1), "Photo " + (i + 1), PHOTOS, fig, (o) => {
      img.src = o.src; img.alt = o.alt; fig.dataset.cat = o.cat; if (c) c.textContent = o.label;
    }, idxOf(PHOTOS, (x) => x.src.endsWith(file(img))));
  });
  // Services list: one shared photo per service, also used as that service page's photo.
  const peek = main.querySelector("[data-peek-img]");
  if (peek) {
    handled.add(peek);
    // The Christmas row shows a labeled concept image, not a job photo: never swap it.
    const rows = [...main.querySelectorAll("a[data-peek]")].filter((a) => !/christmas/.test(a.dataset.peek));
    const slugOf = (a) => a.getAttribute("href").replace(/\.html.*$/, "");
    let active = rows[0];
    const svcSlots = rows.map((a) => {
      const slug = slugOf(a), nice = (a.querySelector("h3,h2,strong") || a).textContent.trim().split("\n")[0];
      const sl = { key: "svc:" + slug, name: nice, opts: PHOTOS, host: null, current: idxOf(PHOTOS, (x) => x.src === a.dataset.peek),
        apply: (o) => { a.dataset.peek = o.src; if (active === a) peek.src = o.src; } };
      slots.push(sl); return sl;
    });
    // One bar on the photo; it controls whichever service row you last pointed at.
    const proxy = { key: "svc-proxy", proxy: true, name: "", opts: PHOTOS, host: peek.parentElement, apply: () => {} };
    slots.push(proxy);
    const target = () => svcSlots[rows.indexOf(active)];
    proxy.target = target;
    rows.forEach((a) => ["mouseenter", "focus"].forEach((ev) => a.addEventListener(ev, () => { active = a; renderAll(); })));
  }
  // Service page photo (shares its lock with the Services list)
  if (/-cleaning$|^house-washing$/.test(PAGE)) {
    const img = [...main.querySelectorAll("img")].find((im) => !handled.has(im) && !/logo/.test(im.src));
    if (img) {
      handled.add(img);
      add("svc:" + PAGE, "Service photo", PHOTOS, img.parentElement, (o) => { img.src = o.src; },
        idxOf(PHOTOS, (x) => x.src.endsWith(file(img))));
    }
  }
  if (!slots.length) return;

  let state = { idx: {}, locked: {}, pageKeys: {} };
  try { state = Object.assign(state, JSON.parse(localStorage.getItem("rw-picker-v2") || "{}")); } catch (e) {}
  const real = slots.filter((s) => !s.proxy);
  real.forEach((s) => { if (state.idx[s.key] == null) state.idx[s.key] = s.current || 0; });
  state.pageKeys[PAGE] = real.map((s) => s.key);
  const persist = () => { try { localStorage.setItem("rw-picker-v2", JSON.stringify(state)); } catch (e) {} };

  const css = document.createElement("style");
  css.textContent = `
  .pk-bar{position:absolute;top:8px;left:8px;right:8px;z-index:60;display:flex;align-items:center;gap:6px;
    background:rgba(15,23,42,.88);color:#fff;border-radius:999px;padding:4px;font:600 13px/1.2 system-ui,sans-serif;
    box-shadow:0 6px 18px rgba(0,0,0,.25)}
  .clean-sticky > .pk-bar{top:84px}
  .pk-bar button{border:0;border-radius:999px;min-width:36px;min-height:36px;padding:0 10px;font:inherit;cursor:pointer;
    background:rgba(255,255,255,.14);color:#fff}
  .pk-bar button:disabled{opacity:.35;cursor:default}
  .pk-bar .pk-mid{flex:1;min-width:0;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .pk-bar .pk-lock{background:#0ea5e9}
  .pk-bar.is-locked{background:rgba(22,101,52,.92)}
  .pk-bar.is-locked .pk-lock{background:#fff;color:#166534}
  .pk-dock{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:80;
    width:min(560px,calc(100% - 32px));display:flex;gap:8px;align-items:center;background:#0f172a;color:#fff;
    border-radius:16px;padding:10px 12px;font:600 14px/1.3 system-ui,sans-serif;box-shadow:0 12px 30px rgba(0,0,0,.35)}
  .pk-dock .pk-msg{flex:1;min-width:0}
  .pk-dock .pk-todo{display:block;margin-top:4px;font-weight:500;font-size:13px;color:#cbd5e1}
  .pk-dock .pk-todo a{color:#7dd3fc;text-decoration:underline}
  .pk-dock button{border:0;border-radius:10px;min-height:40px;padding:0 14px;font:inherit;cursor:pointer;background:#0ea5e9;color:#fff}
  .pk-dock button:disabled{background:#334155;cursor:default}
  .pk-dock .pk-next{background:#fff;color:#0f172a}
  .pk-dock .pk-next[hidden]{display:none}
  @media (min-width:900px){.pk-dock{bottom:20px}}`;
  document.head.appendChild(css);

  function btn(text, label, fn) {
    const b = document.createElement("button"); b.type = "button"; b.textContent = text; b.setAttribute("aria-label", label);
    b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); fn(); });
    ["pointerdown", "mousedown", "touchstart"].forEach((ev) => b.addEventListener(ev, (e) => e.stopPropagation()));
    return b;
  }
  const dupKey = (sl) => (sl.opts === CLIPS ? "clip" : sl.key.startsWith("slider-tab") ? "tab" : sl.key.includes(":gallery") ? "gal" : null);
  slots.forEach((sl) => {
    if (!sl.host) return;
    if (getComputedStyle(sl.host).position === "static") sl.host.style.position = "relative";
    const bar = document.createElement("div"); bar.className = "pk-bar";
    const mid = document.createElement("span"); mid.className = "pk-mid";
    const tgt = () => (sl.proxy ? sl.target() : sl);
    const step = (d) => { const t = tgt(); if (state.locked[t.key]) return;
      state.idx[t.key] = (state.idx[t.key] + d + t.opts.length) % t.opts.length; t.apply(t.opts[state.idx[t.key]]); renderAll(); };
    const lock = btn("Lock", "Lock this choice", () => { const t = tgt(); state.locked[t.key] = !state.locked[t.key]; renderAll(); });
    lock.className = "pk-lock";
    bar.append(btn("‹", "Previous option", () => step(-1)), mid, btn("›", "Next option", () => step(1)), lock);
    sl.host.appendChild(bar); sl.ui = { bar, mid, lock, tgt };
  });

  const dock = document.createElement("div"); dock.className = "pk-dock"; dock.setAttribute("role", "status");
  const msg = document.createElement("span"); msg.className = "pk-msg";
  const save = btn("Save my picks", "Save my picks", savePicks);
  // Jump to the next unlocked spot on this page; opens a hidden slider tab if that's where it is.
  const next = btn("Show next", "Show the next spot that still needs a lock", () => {
    const sl = real.find((s) => !state.locked[s.key] && s.host);
    if (!sl) return;
    const ba = sl.host.closest("[data-ba]");
    if (ba && ba.hidden) {
      const tab = main.querySelector('[data-ba-tabs="' + ba.dataset.baGroup + '"] [data-ba-tab="' + ba.dataset.baName + '"]');
      if (tab) tab.click();
    }
    sl.host.scrollIntoView({ behavior: "smooth", block: "center" });
    sl.ui.bar.animate([{ boxShadow: "0 0 0 0 #0ea5e9" }, { boxShadow: "0 0 0 8px rgba(14,165,233,0)" }], { duration: 700, iterations: 3 });
  });
  next.className = "pk-next";
  dock.append(msg, next, save); document.body.appendChild(dock);

  let note = "";
  function renderAll() {
    slots.forEach((sl) => {
      if (!sl.ui) return;
      const t = sl.ui.tgt(), i = state.idx[t.key], o = t.opts[i], locked = !!state.locked[t.key];
      const kind = dupKey(t);
      const dup = kind && real.some((s) => s !== t && dupKey(s) === kind && state.idx[s.key] === i) ? " dup" : "";
      const count = (i + 1) + "/" + t.opts.length;
      sl.ui.mid.textContent = t.opts === CLIPS ? count + dup
        : (sl.proxy ? t.name + " " : (t.opts === PHOTOS && !t.key.startsWith("svc:") ? "" : t.name + " ")) + count + dup + ": " + o.label;
      sl.ui.bar.classList.toggle("is-locked", locked);
      sl.ui.bar.querySelectorAll("button:not(.pk-lock)").forEach((b) => (b.disabled = locked));
      sl.ui.lock.textContent = locked ? "Locked" : "Lock";
      sl.ui.lock.setAttribute("aria-pressed", String(locked));
    });
    persist();
    const here = real.filter((s) => state.locked[s.key]).length;
    const done = PAGES.filter((p) => (state.pageKeys[p] || []).length && state.pageKeys[p].every((k) => state.locked[k])).length;
    msg.textContent = note || ("This page: " + here + " of " + real.length + " locked · Pages done: " + done + " of " + PAGES.length);
    note = "";
    // Tappable list of pages that still have unlocked spots (or haven't been opened yet).
    const todo = PAGES.filter((p) => !((state.pageKeys[p] || []).length && state.pageKeys[p].every((k) => state.locked[k])));
    const box = document.createElement("span"); box.className = "pk-todo";
    if (todo.length) {
      box.append("Still to do: ");
      todo.forEach((p, i) => {
        const a = document.createElement("a"); a.href = p + ".html"; a.textContent = PAGE_NAMES[p] + (p === PAGE ? " (this page)" : "");
        box.append(a); if (i < todo.length - 1) box.append(" · ");
      });
    } else box.textContent = "All pages done. Tap Save my picks on the Home page.";
    msg.append(box);
    // List what's still open on this page, so it's clear what "7 of 10" is missing.
    const open = real.filter((s) => !state.locked[s.key]).map((s) => s.name || s.key);
    if (open.length) { const o = document.createElement("span"); o.className = "pk-todo"; o.textContent = "Not locked here: " + open.join(", "); msg.append(o); }
    next.hidden = !open.length;
  }

  function picks() {
    const out = {};
    Object.keys(state.idx).forEach((k) => {
      const pool = k.startsWith("clip") ? CLIPS : k === "index:hero" ? HEROES
        : /scene|slider/.test(k) ? PAIRS : PHOTOS;
      out[k] = { id: pool[state.idx[k]] && pool[state.idx[k]].id, locked: !!state.locked[k] };
    });
    return out;
  }
  let dbRef = null;
  async function savePicks() {
    const data = { picks: picks(), pagesVisited: Object.keys(state.pageKeys), savedAt: new Date().toISOString() };
    if (!dbRef) { note = "Saved on this device. Open the Home page and tap Save there to send them to Claude."; renderAll(); return; }
    save.disabled = true; note = "Saving…"; renderAll();
    try { await dbRef.set(data); note = "Saved. Keep going, or send Claude “Looks Good”."; }
    catch (e) { note = "Save failed (" + ((e && e.code) || "error") + "). Try again from the Home page."; }
    save.disabled = false; renderAll();
  }

  real.forEach((s) => s.apply(s.opts[state.idx[s.key]]));
  renderAll();
  if (window.claude && claude.use) claude.use("db").then((db) => { if (db) dbRef = db.doc("picks/final"); }).catch(() => {});
})();
