(() => {
  const D = window.PORTFOLIO, I = window.ICONS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const icon = id => I[id] ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[id]}"/></svg>` : "";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const levelName = n => D.levels[n].name;

  /* Socials (header, footer, video links) */
  $("[data-socials]").innerHTML = D.socials.map(s =>
    `<a href="${s.url}" aria-label="${s.label}" rel="me noopener" target="_blank">${icon(s.id)}</a>`).join("");
  $("[data-handles]").innerHTML = D.socials.map(s =>
    `<a class="handle px" href="${s.url}" rel="me noopener" target="_blank">${icon(s.id)}<span>${esc(s.handle)}</span><span class="vh"> on ${s.label}</span></a>`).join("");
  $("[data-video-links]").innerHTML = D.videos.map(v => `
    <a class="vcard px" href="${v.url}" rel="noopener" target="_blank">
      <span class="vcard-icon">${icon(v.id)}</span>
      <span class="vcard-name">${esc(v.label)}</span>
      <span class="vcard-handle">${esc(v.handle)}</span>
      ${v.text ? `<span class="vcard-text">${esc(v.text)}</span>` : ""}
      <span class="vcard-go">Watch on ${esc(v.label)}</span>
    </a>`).join("");

  /* Case studies */
  $("[data-cases]").innerHTML = D.cases.map(c => `
    <li class="case px" data-level="${c.level}">
      <div class="case-metric">
        <span class="case-value">${esc(c.metric.value)}</span>
        <span class="case-label">${esc(c.metric.label)}</span>
        <span class="case-lv"><span class="meter" aria-hidden="true">${[0,1,2,3,4].map(k => `<i${k <= c.level ? ' class="on"' : ""}></i>`).join("")}</span>LV${c.level} ${esc(levelName(c.level))}</span>
      </div>
      <div class="case-body">
        <p class="case-meta">${esc(c.short)}${c.years ? ", " + esc(c.years) : ""}</p>
        <h3>${esc(c.title)}</h3>
        <dl>
          <dt>Problem</dt><dd>${esc(c.problem)}</dd>
          <dt>Built</dt><dd>${esc(c.built)}</dd>
          <dt>Impact</dt><dd class="impact">${esc(c.impact)}</dd>
        </dl>
        <div class="tags">${c.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      </div>
    </li>`).join("") + `<li class="empty" hidden data-empty></li>`;

  /* Ladder */
  const ladder = $(".ladder"), hero = $(".ladder-hero");
  const heights = [96, 140, 184, 228, 272];
  D.levels.forEach((L, i) => {
    const n = D.cases.filter(c => c.level === L.lv).length;
    const b = document.createElement("button");
    b.type = "button"; b.className = "step"; b.setAttribute("role", "tab");
    b.style.setProperty("--h", heights[i] + "px"); b.style.setProperty("--i", i);
    b.dataset.lv = L.lv;
    b.innerHTML = `<span class="step-lv">LV${L.lv}</span><span class="step-name">${esc(L.name)}</span>
      <span class="step-count">${L.lv === 0 ? "every project" : n + (n === 1 ? " project" : " projects")}</span>`;
    b.addEventListener("click", () => selectLevel(L.lv));
    ladder.appendChild(b);
  });
  ladder.addEventListener("keydown", e => {
    const cur = +($(".step[aria-selected=true]")?.dataset.lv || 0);
    const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (k) { e.preventDefault(); const n = Math.max(0, Math.min(4, cur + k)); selectLevel(n); $$(".step")[n].focus(); }
  });

  function placeHero(lv) {
    const st = $$(".step")[lv];
    if (!st || !hero.complete || getComputedStyle(hero).display === "none") return;
    const x = st.offsetLeft + st.offsetWidth / 2 - hero.offsetWidth / 2;
    const y = -(st.offsetHeight);
    hero.style.transform = `translate(${x}px, ${y}px)`;
  }

  function selectLevel(lv) {
    const L = D.levels[lv];
    $$(".step").forEach(s => {
      const on = +s.dataset.lv === lv;
      s.setAttribute("aria-selected", on); s.tabIndex = on ? 0 : -1;
    });
    hero.src = `assets/sprites/${L.sprite}.png`;
    hero.onload = () => placeHero(lv);
    placeHero(lv);
    $("[data-level-tag]").textContent = `LV${lv} ${L.name}`;
    $("[data-level-text]").textContent = L.text;
    let shown = 0;
    $$(".case").forEach(c => { const on = lv === 0 || +c.dataset.level === lv; c.hidden = !on; shown += on; });
    $("[data-work-caption]").textContent = lv === 0
      ? "Projects from CST, Vodafone and earlier roles, most of them built on Google Cloud. The code belongs to those teams, so here is the problem, what I built, and what changed."
      : `Showing the ${shown} ${shown === 1 ? "project" : "projects"} that stopped at LV${lv} ${L.name}. Choose LV0 on the ladder to see everything.`;
    const empty = $("[data-empty]"); empty.hidden = shown > 0;
    empty.textContent = "No work project stopped here yet.";
    ladder.dataset.last = lv;
  }
  selectLevel(0);
  addEventListener("resize", () => placeHero(+(ladder.dataset.last || 0)));
  addEventListener("load", () => placeHero(+(ladder.dataset.last || 0)));

  /* Projects */
  const langColor = { Python: "#3572A5", TypeScript: "#3178C6", Jupyter: "#DA5B0B" };
  $("[data-projects]").innerHTML = D.projects.map(p => `
    <article class="proj px" data-group="${p.group}">
      <div class="proj-top"><span>${esc(p.kind)}</span><span class="lang" style="--c:${langColor[p.lang] || "#888"}">${esc(p.lang)}</span></div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.text)}</p>
      <div class="tags">${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <div class="proj-links">
        <a href="https://github.com/m-elgebaly/${p.repo}" target="_blank" rel="noopener">${icon("github")}Code<span class="vh"> for ${esc(p.title)}</span></a>
        ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">Live demo<span class="vh"> of ${esc(p.title)}</span></a>` : ""}
      </div>
    </article>`).join("");
  $$(".chip").forEach(ch => ch.addEventListener("click", () => {
    $$(".chip").forEach(c => c.setAttribute("aria-pressed", c === ch));
    const f = ch.dataset.filter;
    $$(".proj").forEach(p => p.hidden = !(f === "all" || p.dataset.group === f));
  }));

  /* About */
  $("[data-exp]").innerHTML = D.experience.map(e => `
    <li class="tl"><h3>${esc(e.org)}</h3><p class="tl-place">${esc(e.place)}</p>
      ${e.roles.map(r => `<div class="role"><span class="role-when">${esc(r.when)}</span><span class="role-title">${esc(r.title)}</span><span class="role-note">${esc(r.note)}</span></div>`).join("")}
    </li>`).join("");
  $("[data-edu]").innerHTML = D.education.map(e => `<li><strong>${esc(e.what)}</strong><span>${esc(e.school)}, ${esc(e.when)}</span></li>`).join("");
  $("[data-skills]").innerHTML = D.skills.map(g => `<div class="skill-g"><p>${esc(g.group)}</p><div class="tags">${g.items.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div></div>`).join("");
  $("[data-extras]").innerHTML = D.extras.map(x => `<li>${esc(x)}</li>`).join("");
  $("[data-year]").textContent = new Date().getFullYear();

  /* Hero dialogue types out once, like the dialogue box in the videos */
  const box = $("[data-type]");
  if (box && !reduced) {
    const full = box.textContent.trim();
    box.setAttribute("aria-label", full);
    box.innerHTML = `<span aria-hidden="true"></span><span class="caret" aria-hidden="true"></span>`;
    const out = box.firstChild; let i = 0;
    setTimeout(function tick() {
      i += 2; out.textContent = full.slice(0, i);
      if (i < full.length) setTimeout(tick, 22);
      else setTimeout(() => box.lastChild.remove(), 2500);
    }, 650);
  }

  /* Current section in the nav */
  const links = $$(".top nav a");
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.toggleAttribute("aria-current", a.hash === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => io.observe(s));
})();
