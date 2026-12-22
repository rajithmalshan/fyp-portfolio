/* SYSTEM DESIGN, WEEKS, PHOTOS, RESULTS, PICTURE VIEWER AND MENU.
   You do not need to edit this file. Everything you add each week
   lives in data/content.js, and the design section in data/system.js. */
{
  const $ = (s) => document.querySelector(s);
  const data = window.PORTFOLIO || {};
  if (!window.PORTFOLIO) console.error("data/content.js has a mistake. Check for a missing quote or comma.");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const D = window.DRAW;
  const pic = (src, alt, cap, extra = "") =>
    `<button type="button" class="pic" data-src="${esc(src)}" data-alt="${esc(alt)}" data-cap="${esc(cap)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">${extra}</button>`;

  const href = (u) => (/^\s*(javascript|data|vbscript):/i.test(u) ? "#" : esc(u));

  // A video: a YouTube link, a Google Drive link, or a file in the videos folder
  const video = (src, title) => {
    const yt = String(src).match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/);
    const gd = String(src).match(/drive\.google\.com\/(?:file\/d\/|open\?(?:.*&)?id=|uc\?(?:.*&)?id=)([\w-]{20,})/);
    if (!yt && !gd) return `<video controls preload="metadata" src="${href(src)}"></video>`;
    const play = yt ? "https://www.youtube-nocookie.com/embed/" + yt[1] : "https://drive.google.com/file/d/" + gd[1] + "/preview";
    const page = yt ? "https://www.youtube.com/watch?v=" + yt[1] : "https://drive.google.com/file/d/" + gd[1] + "/view";
    return `<iframe class="yt" src="${play}" title="${esc(title)}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>` +
      `<p class="cap"><a href="${page}" target="_blank" rel="noopener">${yt ? "Watch on YouTube" : "Watch on Google Drive"}</a></p>`;
  };

  /* ---------- building blocks, used by weeks, system parts and circuits ---------- */
  const list = (v) => (v == null || v === "" ? [] : Array.isArray(v) ? v : [v]);
  const paras = (t) => list(t).map((p) => `<p>${esc(p)}</p>`).join("");
  const bullets = (pts) => list(pts).length ? `<ul>${list(pts).map((p) => typeof p === "string" ? `<li>${esc(p)}</li>` : `<li>${p.name ? `<b>${esc(p.name)}.</b> ` : ""}${esc(p.text)}${bullets(p.points)}</li>`).join("")}</ul>` : "";
  const figures = (o, title) => {
    const all = (o.image ? [{ src: o.image, caption: o.caption }] : []).concat(list(o.images).map((i) => (typeof i === "string" ? { src: i } : i)));
    return all.length ? `<div class="figs${all.length > 1 ? " many" : ""}">${all.map((i) => `<figure>${pic(i.src, i.caption || title, i.caption)}${i.caption ? `<figcaption>${esc(i.caption)}</figcaption>` : ""}</figure>`).join("")}</div>` : "";
  };
  const table = (rows) => list(rows).length ? `<div class="scroll"><table class="data"><thead><tr>${rows[0].map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${rows.slice(1).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
  const block = (o, title) => paras(o.text) + bullets(o.points) + table(o.table) + (o.code ? `<pre><code>${esc(o.code)}</code></pre>` : "") + figures(o, title) + (o.video ? `<div class="clip">${video(o.video, title)}</div>` : "");
  const row = (title, body) => (body ? `<section class="row"><h2>${esc(title)}</h2><div class="body">${body}</div></section>` : "");

  /* ---------- system design and circuits ---------- */
  {
    const sys = window.SYSTEM || {};
    const parts = list(sys.parts), boards = list(sys.boards);
    if (parts.length || boards.length || sys.architecture) {
      $("#design").hidden = false;
      $("#architecture").innerHTML = figures({ image: sys.architecture, caption: sys.architectureCaption }, "System architecture");
      $("#parts").innerHTML = parts.map((p) => `<div class="part"><h3>${esc(p.title)}</h3><div class="body">${block(p, p.title)}</div></div>`).join("");
      $("#boards-title").hidden = !boards.length;
      $("#boards").innerHTML = boards.map((b) => `<div class="body">${figures(b, b.title)}<h3>${esc(b.title)}</h3>${block({ ...b, image: "", images: [] }, b.title)}</div>`).join("");
    } else $('[data-needs="design"]').hidden = true;
  }

  /* ---------- weeks: the list on the main page ---------- */
  const weeks = list(data.weeks).slice().sort((a, b) => b.week - a.week);
  {
    const total = Math.max(data.totalWeeks || 15, ...weeks.map((w) => +w.week || 0));
    const has = new Set(weeks.map((w) => +w.week));
    const latest = weeks.length ? +weeks[0].week : 0;
    let bed = "";
    for (let n = 1; n <= total; n++) {
      bed += has.has(n)
        ? `<a href="#week-${n}" class="${n === latest ? "now" : ""}" aria-label="Open week ${n}"><svg viewBox="0 0 80 104" aria-hidden="true">${D.bunch(40, 108, n % 3 ? "ready" : "growing", n % 3 ? .94 : 1.3)}</svg><span>${n}</span></a>`
        : `<div><svg viewBox="${weeks.length ? "0 0 80 104" : "0 70 80 34"}" aria-hidden="true">${D.bunch(40, 107, "pinning", 1.1)}</svg><span>${n}</span></div>`;
    }
    $("#bed").innerHTML = bed;
    $("#bed").classList.toggle("empty", !weeks.length);
    if (!weeks.length) {
      $("#progress-note").textContent = "A mushroom grows here for every week we finish.";
      $("#weeks").innerHTML = '<li class="none">The first weekly update will be posted here.</li>';
    } else {
      $("#weeks").innerHTML = weeks.map((w) =>
        `<li class="week"><a href="#week-${+w.week}"><span class="no">Week ${+w.week}<small>${esc(w.tag)}</small></span><span><b>${esc(w.title)}</b><span class="sum">${esc(w.objective || w.summary)}</span></span></a></li>`).join("");
    }
  }

  /* ---------- weeks: one week on its own page, address #week-5 ---------- */
  const reader = $("#reader"), main = $("#main"), siteTitle = document.title;
  function weekPage(w) {
    const i = weeks.indexOf(w), older = weeks[i + 1], newer = weeks[i - 1];
    const tasks = list(w.tasks).map((t) => `<div class="task"><h3>${esc(t.name)}</h3>${block(t, t.name)}</div>`).join("");
    const nums = list(w.numbers).map((n) => `<div><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join("");
    const files = list(w.files).map((f) => `<li><a href="${href(f.link)}" target="_blank" rel="noopener">${esc(f.name)}</a></li>`).join("");
    return `<header class="reader-head"><div class="wrap">
        <p class="crumb"><a href="#progress">All weeks</a><span>Week ${+w.week}${w.tag ? ", " + esc(w.tag) : ""}</span></p>
        <h1>${esc(w.title)}</h1>
        ${w.objective || w.summary ? `<p class="goal">${w.objective ? "<b>Objective.</b> " : ""}${esc(w.objective || w.summary)}</p>` : ""}
      </div></header>
      <div class="wrap rows">` +
      row("What we did", tasks + block({ points: w.points, image: w.image, caption: w.caption, images: w.images }, w.title)) +
      row("Main numbers", nums && `<div class="nums">${nums}</div>`) +
      list(w.sections).map((s) => row(s.title, block(s, s.title))).join("") +
      row("Video", w.video && video(w.video, w.title) + (w.videoCaption ? `<p class="cap">${esc(w.videoCaption)}</p>` : "")) +
      row("Papers and files", files && `<ul class="files">${files}</ul>`) +
      row("Outcome", w.outcome && `<div class="outcome">${paras(w.outcome)}</div>`) +
      `</div>
      <nav class="wrap turn" aria-label="Other weeks">` +
      (older ? `<a href="#week-${+older.week}"><small>Previous, week ${+older.week}</small>${esc(older.title)}</a>` : "<span></span>") +
      (newer ? `<a class="next" href="#week-${+newer.week}"><small>Next, week ${+newer.week}</small>${esc(newer.title)}</a>` : "<span></span>") + "</nav>";
  }
  const weekIn = (hash) => { const m = /^#week-(\d+)$/.exec(hash); return m && weeks.find((w) => +w.week === +m[1]); };
  function route() {
    const w = weekIn(location.hash);
    if (w) {
      reader.innerHTML = weekPage(w);
      reader.hidden = false; main.hidden = true;
      document.title = "Week " + +w.week + ": " + w.title;
      scrollTo({ top: 0, behavior: "instant" });
      reader.focus({ preventScroll: true });
    } else if (!reader.hidden) {
      closeWeek();
      ($(/^#[a-z]+$/.test(location.hash) ? location.hash : "#progress") || main).scrollIntoView({ behavior: "instant" });
    }
  }
  function closeWeek() { reader.hidden = true; reader.innerHTML = ""; main.hidden = false; document.title = siteTitle; }
  addEventListener("hashchange", route);

  /* ---------- photos: the section shows once there is a photo ---------- */
  const photos = data.photos || [];
  if (photos.length) {
    $("#photos").hidden = false;
    $("#photo-grid").innerHTML = photos.map((p) => pic(p.src, p.title, p.cap, `<span>${esc(p.title)}<small>${esc(p.tag)}</small></span>`)).join("");
  } else $('[data-needs="photos"]').hidden = true;

  /* ---------- results and demo video ---------- */
  $("#result-list").innerHTML = list(data.results).map((r) =>
    `<div class="result"><div><h3>${esc(r.title)}</h3><p>${esc(r.question)}</p></div><div>` +
    (r.value ? `<p class="val">${esc(r.value)}</p>` : "") + (r.note ? `<p>${esc(r.note)}</p>` : "") +
    (r.image ? pic(r.image, r.title, r.note) : "") +
    (!r.value && !r.note && !r.image ? '<p class="todo">Result to come</p>' : "") + "</div></div>").join("");
  if (data.demoVideo) {
    $("#demo").hidden = false;
    $("#demo").innerHTML = video(data.demoVideo, data.demoCaption || "Demo video") + (data.demoCaption ? `<p class="cap">${esc(data.demoCaption)}</p>` : "");
  }

  /* ---------- picture viewer ---------- */
  const viewer = $("#viewer");
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".pic");
    if (!b) return;
    const d = b.dataset;
    $("#viewer-body").innerHTML = `<img src="${esc(d.src)}" alt="${esc(d.alt)}">` + (d.cap ? `<p>${esc(d.cap)}</p>` : "");
    viewer.showModal();
  });
  $("#close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });

  /* ---------- menu: mark the section on screen ---------- */
  const links = [...document.querySelectorAll('.menu a:not([hidden])')];
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    const a = links.find((l) => l.hash === "#" + e.target.id);
    if (!a) return;
    if (e.isIntersecting) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
  }), { rootMargin: "-45% 0px -54% 0px" });
  links.forEach((a) => spy.observe($(a.hash)));

  /* ---------- mushrooms pop up while the page moves to a section ---------- */
  function sprout() {
    document.querySelectorAll(".sprout").forEach((n) => n.remove());
    const w = innerWidth, n = Math.max(5, Math.round(w / 130)), box = document.createElement("div");
    box.className = "sprout";
    box.setAttribute("aria-hidden", "true");
    let g = "";
    for (let i = 0; i < n; i++) g += `<g class="up" style="--d:${Math.round(Math.random() * 200)}ms">${D.bunch((i + .5) * w / n + Math.random() * 30 - 15, 126, i % 3 ? "ready" : "growing", 1.1 + Math.random() * .5)}</g>`;
    box.innerHTML = `<svg viewBox="0 0 ${w} 120">${g}</svg>`;
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 1700);
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains("skip") || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (weekIn(a.hash)) { if (!calm) sprout(); return; } // the address changes and route() opens the week
    const target = document.getElementById(a.hash.slice(1));
    if (!target) return;
    e.preventDefault();
    if (!calm) sprout();
    const wasReading = !reader.hidden;
    if (wasReading) { closeWeek(); history.pushState(null, "", a.hash); }
    if (target.id === "main") scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
    else target.scrollIntoView({ behavior: calm || wasReading ? "instant" : "smooth" });
    if (!wasReading) history.replaceState(null, "", a.hash);
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  });

  route(); // open a week straight away if the address asks for one
}
