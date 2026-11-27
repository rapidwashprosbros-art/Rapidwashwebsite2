// PREVIEW ONLY: flip through candidate photos/clips, lock favorites, save picks.
// Removed from the site once picks are final. Picks are saved to the artifact's db (doc picks/final)
// so Claude can read them; localStorage only remembers your place between visits.
(function () {
  const J = "assets/jobs/";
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
  ].map(([id, label, alt]) => ({ id, label, alt }));
  const SCENES = [
    { id: "porch", label: "Covered porch", noun: "covered porch" },
    { id: "back-deck", label: "Back deck", noun: "back deck" },
  ];

  const heroImg = document.querySelector('img[fetchpriority="high"]');
  const scene = document.querySelector("[data-clean-scene]");
  const reels = [...document.querySelectorAll(".reels")][0];
  if (!heroImg || !scene || !reels) return;
  const reelFigs = [...reels.querySelectorAll(".reel")];
  const sceneImgs = scene.querySelectorAll("img");
  const sceneP = [...scene.querySelectorAll("p")].find((p) => /real Rapid Wash job/.test(p.textContent));

  const slots = [
    { key: "hero", name: "Main photo", opts: HEROES, host: heroImg.parentElement,
      apply: (o) => { heroImg.src = J + o.id + ".jpg"; heroImg.alt = o.alt; } },
    { key: "scene", name: "Scroll scene", opts: SCENES, host: scene.querySelector(".clean-sticky") || scene,
      apply: (o) => {
        sceneImgs[0].src = J + "before-" + o.id + ".jpg"; sceneImgs[0].alt = "Before cleaning: " + o.noun;
        sceneImgs[1].src = J + "after-" + o.id + ".jpg"; sceneImgs[1].alt = "After cleaning: " + o.noun;
        if (sceneP) sceneP.textContent = "A real Rapid Wash job: this " + o.noun + ", before and after.";
      } },
    ...reelFigs.map((fig, i) => ({ key: "clip" + (i + 1), name: "Clip " + (i + 1), opts: CLIPS, host: fig,
      apply: (o) => {
        const v = fig.querySelector("video"), s = v.querySelector("source"), c = fig.querySelector("figcaption");
        v.poster = J + "clip-" + o.id + ".jpg"; s.src = J + "clip-" + o.id + ".mp4"; v.setAttribute("aria-label", o.cap);
        if (c) c.textContent = o.cap;
        v.load(); v.play().catch(() => {});
      } })),
  ];

  // Start each slot on what the page already shows.
  const state = { idx: {}, locked: {} };
  state.idx.hero = Math.max(0, HEROES.findIndex((h) => heroImg.src.includes(h.id + ".jpg")));
  state.idx.scene = 0;
  reelFigs.forEach((fig, i) => {
    const src = fig.querySelector("source").getAttribute("src");
    state.idx["clip" + (i + 1)] = Math.max(0, CLIPS.findIndex((c) => src.includes("clip-" + c.id + ".mp4")));
  });
  try { Object.assign(state, JSON.parse(localStorage.getItem("rw-picker") || "{}")); } catch (e) {}

  const css = document.createElement("style");
  css.textContent = `
  .pk-bar{position:absolute;top:8px;left:8px;right:8px;z-index:60;display:flex;align-items:center;gap:6px;
    background:rgba(15,23,42,.88);color:#fff;border-radius:999px;padding:4px;font:600 13px/1.2 system-ui,sans-serif;
    box-shadow:0 6px 18px rgba(0,0,0,.25)}
  .pk-bar button{border:0;border-radius:999px;min-width:36px;min-height:36px;padding:0 10px;font:inherit;cursor:pointer;
    background:rgba(255,255,255,.14);color:#fff}
  .pk-bar button:disabled{opacity:.35;cursor:default}
  .pk-bar .pk-mid{flex:1;min-width:0;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .pk-bar .pk-lock{background:#0ea5e9}
  .clean-sticky > .pk-bar{top:84px}
  .pk-bar.is-locked{background:rgba(22,101,52,.92)}
  .pk-bar.is-locked .pk-lock{background:#fff;color:#166534}
  .pk-dock{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:80;
    width:min(560px,calc(100% - 32px));display:flex;gap:8px;align-items:center;background:#0f172a;color:#fff;
    border-radius:16px;padding:10px 12px;font:600 14px/1.3 system-ui,sans-serif;box-shadow:0 12px 30px rgba(0,0,0,.35)}
  .pk-dock .pk-msg{flex:1;min-width:0}
  .pk-dock button{border:0;border-radius:10px;min-height:40px;padding:0 14px;font:inherit;cursor:pointer;background:#0ea5e9;color:#fff}
  .pk-dock button:disabled{background:#334155;cursor:default}
  @media (min-width:900px){.pk-dock{bottom:20px}}`;
  document.head.appendChild(css);

  function btn(text, label, fn) {
    const b = document.createElement("button"); b.type = "button"; b.textContent = text; b.setAttribute("aria-label", label);
    b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); fn(); }); return b;
  }
  const bars = {};
  slots.forEach((sl) => {
    if (getComputedStyle(sl.host).position === "static") sl.host.style.position = "relative";
    const bar = document.createElement("div"); bar.className = "pk-bar";
    const mid = document.createElement("span"); mid.className = "pk-mid";
    const step = (d) => { if (state.locked[sl.key]) return; state.idx[sl.key] = (state.idx[sl.key] + d + sl.opts.length) % sl.opts.length; render(sl, true); };
    const prev = btn("‹", sl.name + ": previous option", () => step(-1));
    const next = btn("›", sl.name + ": next option", () => step(1));
    const lock = btn("Lock", sl.name + ": lock this choice", () => { state.locked[sl.key] = !state.locked[sl.key]; render(sl, false); });
    lock.className = "pk-lock";
    bar.append(prev, mid, next, lock); sl.host.appendChild(bar);
    bars[sl.key] = { bar, mid, prev, next, lock };
  });

  const dock = document.createElement("div"); dock.className = "pk-dock"; dock.setAttribute("role", "status");
  const msg = document.createElement("span"); msg.className = "pk-msg";
  const save = btn("Save my picks", "Save my picks", savePicks);
  dock.append(msg, save); document.body.appendChild(dock);

  function render(sl, changed) {
    const i = state.idx[sl.key], o = sl.opts[i], b = bars[sl.key], locked = !!state.locked[sl.key];
    if (changed) sl.apply(o);
    let dup = "";
    if (sl.opts === CLIPS) {
      const other = slots.find((s) => s !== sl && s.opts === CLIPS && state.idx[s.key] === i);
      if (other) dup = " dup";
    }
    // Clip cards are narrow on phones: show only the count; the caption under the clip names it.
    b.mid.textContent = sl.opts === CLIPS ? (i + 1) + "/" + sl.opts.length + dup
      : sl.name + " " + (i + 1) + "/" + sl.opts.length + ": " + o.label;
    b.bar.classList.toggle("is-locked", locked);
    b.prev.disabled = b.next.disabled = locked;
    b.lock.textContent = locked ? "Locked" : "Lock";
    b.lock.setAttribute("aria-pressed", String(locked));
    try { localStorage.setItem("rw-picker", JSON.stringify(state)); } catch (e) {}
    updateDock();
  }
  let saved = false;
  function updateDock(note) {
    const n = slots.filter((s) => state.locked[s.key]).length;
    const clipIds = slots.filter((s) => s.opts === CLIPS).map((s) => state.idx[s.key]);
    const dupes = new Set(clipIds).size !== clipIds.length;
    save.disabled = n !== slots.length || dupes;
    msg.textContent = note || (dupes ? "Two clip spots show the same clip. Pick different ones."
      : n === slots.length ? (saved ? "Saved. Send Claude “Looks Good”." : "All locked. Tap Save my picks.")
      : "Locked " + n + " of " + slots.length + ". Flip with ‹ › and tap Lock.");
  }

  function picks() {
    const out = {};
    slots.forEach((s) => { out[s.key] = s.opts[state.idx[s.key]].id; });
    return out;
  }
  let dbRef = null;
  async function savePicks() {
    const data = { picks: picks(), savedAt: new Date().toISOString() };
    if (!dbRef) { updateDock("Couldn’t reach saving here. Tell Claude: " + Object.values(data.picks).join(", ")); return; }
    save.disabled = true; updateDock("Saving…");
    try { await dbRef.set(data); saved = true; updateDock(); }
    catch (e) { save.disabled = false; updateDock("Save failed (" + ((e && e.code) || "error") + "). Tell Claude: " + Object.values(data.picks).join(", ")); }
  }

  slots.forEach((s) => render(s, true));
  // db is optional: on the local preview there is no claude.use, and picks are read off the screen instead.
  if (window.claude && claude.use) claude.use("db").then((db) => { if (db) dbRef = db.doc("picks/final"); }).catch(() => {});
})();
