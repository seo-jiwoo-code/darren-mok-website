(function () {
  const projects = window.PROJECTS;
  const cats = window.CATEGORIES;
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // Short client line for captions: the first client named.
  projects.forEach((p) => (p.client = (p.details.clients || "").split(",")[0].trim()));

  // Full-screen stack
  const stack = document.getElementById("stack");
  stack.innerHTML = window.STACK.map((s, i) => {
    const p = byId[s.id];
    return `
    <button class="slide${s.intro ? " is-intro" : ""}" data-id="${p.id}" style="z-index:${i + 1}">
      <img class="slide-bg" src="img/work/${s.image}" alt="" aria-hidden="true" ${i ? 'loading="lazy"' : ""}>
      <img class="slide-fg" src="img/work/${s.image}" alt="${p.title}, ${p.client}" ${i ? 'loading="lazy"' : ""}>
      ${s.intro ? `<div class="intro"><p class="label">Design fabrication · Singapore</p><h1>We make the<br><em>difficult</em> happen.</h1></div><span class="scroll-cue" aria-hidden="true"></span>` : ""}
      <div class="slide-caption">
        <div><h3>${p.title}</h3><p>${p.client}</p></div>
        <span class="slide-count">${pad(i + 1)} / ${pad(window.STACK.length)}</span>
      </div>
    </button>`;
  }).join("");

  // Fill the screen only when little of the photo is lost; otherwise show it whole.
  const slides = [...stack.querySelectorAll(".slide")];
  function fit() {
    const vr = innerWidth / innerHeight;
    slides.forEach((sl) => {
      const img = sl.querySelector(".slide-fg");
      if (!img.naturalWidth) return;
      const ir = img.naturalWidth / img.naturalHeight;
      const kept = Math.min(ir / vr, vr / ir); // share of the photo still visible when filling
      const whole = kept < 0.8;
      sl.classList.toggle("is-whole", whole);
      // In "whole" mode, show the photo in a frame no narrower than 4:5 (portraits)
      // and no flatter than 16:10 (landscapes): trims top/bottom so it appears larger.
      if (whole) {
        const frame = Math.min(Math.max(ir, 0.8), 1.6);
        sl.style.setProperty("--frame", frame);
      }
    });
  }
  slides.forEach((sl) => sl.querySelector(".slide-fg").addEventListener("load", fit));
  addEventListener("resize", fit);
  fit();

  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle("in-view", e.isIntersecting)),
    { threshold: 0.35 }
  );
  stack.querySelectorAll(".slide").forEach((s) => io.observe(s));

  // What we make
  const counts = {};
  projects.forEach((p) => (counts[p.category] = (counts[p.category] || 0) + 1));
  document.getElementById("make-list").innerHTML = Object.keys(cats).map((k, i) => `
    <li><button class="make-item" data-jump="${k}">
      <span class="make-no">${pad(i + 1)}</span>
      <span class="make-name">${cats[k]}</span>
      <span class="make-text">${window.CATEGORY_TEXT[k]}</span>
      <span class="make-count">${counts[k] || 0} projects &rarr;</span>
    </button></li>`).join("");

  // Index grid
  const grid = document.getElementById("grid");
  grid.innerHTML = projects.map((p) => `
    <button class="card" data-cat="${p.category}" data-id="${p.id}">
      <div class="card-img"><img src="img/work/${p.images[0]}" alt="${p.title}, ${p.client}" loading="lazy"></div>
      <div class="card-meta"><h3>${p.title}</h3><span>${cats[p.category]}</span></div>
    </button>`).join("");

  const filters = document.querySelectorAll(".filter");
  filters.forEach((f) =>
    f.addEventListener("click", () => {
      const cat = f.dataset.filter;
      filters.forEach((x) => {
        x.classList.toggle("is-active", x === f);
        x.setAttribute("aria-selected", x === f);
      });
      grid.querySelectorAll(".card").forEach((c) =>
        c.classList.toggle("is-hidden", cat !== "all" && c.dataset.cat !== cat)
      );
    })
  );

  document.querySelectorAll("[data-jump]").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelector(`.filter[data-filter="${b.dataset.jump}"]`).click();
      document.getElementById("index").scrollIntoView();
    })
  );

  // From the workshop
  document.getElementById("process-strip").innerHTML = window.PROCESS.map((w) => `
    <button class="process-item" ${w.project ? `data-id="${w.project}"` : ""}>
      <img src="img/work/${w.image}" alt="${esc(w.caption)}" loading="lazy">
      <span>${esc(w.caption)}</span>
    </button>`).join("");

  // Map
  if (window.L) {
    const here = [1.34005, 103.9112];
    const map = L.map("map", { scrollWheelZoom: false, zoomControl: false, attributionControl: true }).setView(here, 16);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);
    L.control.zoom({ position: "bottomright" }).addTo(map);
    L.marker(here, {
      icon: L.divIcon({ className: "map-pin", html: "<span></span>", iconSize: [18, 18], iconAnchor: [9, 9] }),
    }).addTo(map);
  }

  // Viewer
  const viewer = document.getElementById("viewer");
  function open(id) {
    const p = byId[id];
    if (!p) return;
    document.getElementById("viewer-media").innerHTML = p.images
      .map((src) => `<img src="img/work/${src}" alt="${p.title}">`).join("");
    document.getElementById("viewer-title").textContent = p.title;
    const labels = window.DETAIL_LABELS;
    document.getElementById("viewer-details").innerHTML = Object.keys(labels)
      .filter((k) => p.details[k])
      .map((k) => `<div><dt>${labels[k]}</dt><dd>${esc(p.details[k])}</dd></div>`)
      .join("");
    document.getElementById("viewer-body").innerHTML = p.body.map((t) => `<p>${esc(t)}</p>`).join("");
    viewer.showModal();
    viewer.querySelector(".viewer-media").scrollTop = 0;
    history.replaceState(null, "", "#" + p.id);
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest(".slide, .card, .process-item");
    if (t && t.dataset.id) open(t.dataset.id);
  });
  viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("close", () => history.replaceState(null, "", location.pathname));
  if (byId[location.hash.slice(1)]) open(location.hash.slice(1));

  // Dark nav text while the light About section is under it
  const nav = document.querySelector(".nav");
  const about = document.getElementById("about");
  const navCheck = () => {
    const r = about.getBoundingClientRect();
    nav.classList.toggle("on-light", r.top < 40 && r.bottom > 40);
  };
  addEventListener("scroll", navCheck, { passive: true });
  navCheck();

  document.getElementById("year").textContent = new Date().getFullYear();
})();
