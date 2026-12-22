/* DRAWINGS shared by the whole site. You do not need to edit this file. */
window.DRAW = (() => {
  // Natural oyster mushroom colours: [middle of the cap, outer cap, rim]
  const TONES = [["#a08a6d", "#d3c4a9", "#8d785c"], ["#b7a486", "#e4d9c3", "#a08c6e"], ["#87735a", "#bfae92", "#756249"], ["#c9b99c", "#eee5d2", "#b09d7f"]];
  document.body.insertAdjacentHTML("afterbegin", '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + TONES.map((t, i) =>
    `<radialGradient id="cap${i}" cx=".52" cy=".25" r=".75"><stop offset="0" stop-color="${t[0]}"/><stop offset=".55" stop-color="${t[1]}"/><stop offset="1" stop-color="${t[1]}"/></radialGradient>`).join("") + "</defs></svg>");

  // One oyster mushroom. (x, y) is the foot of the stem, w the half width of the cap,
  // h the height, lean moves the cap sideways.
  function cap(x, y, w, h, lean, tone) {
    const edge = TONES[tone][2], cx = x + lean, cy = y - h, k = w * .62;
    let gills = "";
    for (let i = -3; i <= 3; i++) gills += `M${cx + i * w * .27},${cy + w * .1} Q${cx + i * w * .13},${cy + w * .42} ${x + i * w * .03},${cy + w * .85} `;
    return `<path d="M${cx - w * .92},${cy} Q${cx - w * .3},${cy + w * .45} ${x - w * .15},${cy + w * .8} L${x - w * .13},${y} L${x + w * .13},${y} L${x + w * .15},${cy + w * .8} Q${cx + w * .3},${cy + w * .45} ${cx + w * .92},${cy} Z" fill="#f8f3e6"/>` +
      `<path d="${gills}" fill="none" stroke="#cbbb9f" stroke-width="${Math.max(.7, w * .035)}"/>` +
      `<path d="M${cx - w},${cy + w * .06} C${cx - w * 1.02},${cy - k * .8} ${cx - w * .45},${cy - k * 1.1} ${cx + w * .05},${cy - k} C${cx + w * .6},${cy - k * .95} ${cx + w * 1.04},${cy - k * .5} ${cx + w},${cy + w * .05} C${cx + w * .55},${cy + w * .26} ${cx + w * .2},${cy + w * .12} ${cx - w * .1},${cy + w * .2} C${cx - w * .45},${cy + w * .28} ${cx - w * .7},${cy + w * .2} ${cx - w},${cy + w * .06} Z" fill="url(#cap${tone})"/>` +
      `<path d="M${cx - w * .72},${cy - k * .35} C${cx - w * .5},${cy - k * .8} ${cx - w * .1},${cy - k * .86} ${cx + w * .15},${cy - k * .78}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="${w * .07}" stroke-linecap="round"/>` +
      `<path d="M${cx - w},${cy + w * .06} C${cx - w * .7},${cy + w * .2} ${cx - w * .45},${cy + w * .28} ${cx - w * .1},${cy + w * .2} C${cx + w * .2},${cy + w * .12} ${cx + w * .55},${cy + w * .26} ${cx + w},${cy + w * .05}" fill="none" stroke="${edge}" stroke-width="${w * .06}"/>`;
  }
  // [lean, height, width, tone] for each mushroom in a bunch, back ones first
  const BUNCH = {
    pinning: [[-9, 17, 5, 2], [8, 19, 5, 0], [-2, 24, 6, 1], [1, 12, 5, 0]],
    growing: [[-15, 32, 13, 2], [15, 34, 13, 0], [0, 44, 14, 1], [1, 21, 13, 3]],
    ready:   [[-25, 39, 19, 2], [21, 45, 18, 0], [-3, 59, 20, 1], [-12, 24, 17, 3], [17, 19, 14, 0]]
  };
  const bunch = (x, y, stage, s = 1) => BUNCH[stage].map(([l, h, w, t]) => cap(x + l * s * .25, y, w * s, h * s, l * s * .75, t)).join("");
  const blades = (r) => [0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="M0,0 C${r * .1},${-r * .5} ${r * .1},${-r * .9} ${r * .5},${-r * .82} C${r * .62},${-r * .5} ${r * .4},${-r * .2} 0,0Z" fill="#f8f3e6"/>`).join("");
  const node = (x, y) => `<rect x="${x}" y="${y}" width="58" height="42" rx="6" fill="#f8f3e6"/><rect x="${x + 8}" y="${y + 9}" width="18" height="24" rx="2" fill="#22392b"/><circle cx="${x + 42}" cy="${y + 15}" r="5" fill="#e6bb5c"/><path d="M${x + 34},${y + 28}h16M${x + 34},${y + 33}h16" stroke="#22392b" stroke-width="2"/>`;

  const art = {
    sense: () => node(81, 62) + `<path d="M130,62V28" stroke="#f8f3e6" stroke-width="4"/>` +
      [[34, 52], [54, 92], [24, 112], [178, 44], [196, 88], [168, 118]].map(([x, y]) => `<path d="M${x},${y} c-9,12 -8,20 0,20 s9,-8 0,-20Z" fill="#f3f3dc"/>`).join("") +
      `<path d="M62,128 q12,-9 24,0 t24,0 t24,0" fill="none" stroke="#b98d5c" stroke-width="4" stroke-linecap="round"/>`,
    send: () => `<path d="M42,132V66M178,132V58M164,132L178,58L192,132M170,100H186" fill="none" stroke="#f8f3e6" stroke-width="4" stroke-linejoin="round"/><rect x="24" y="100" width="36" height="32" rx="5" fill="#f8f3e6"/>` +
      [18, 34, 50].map((r) => `<path d="M${42 + r * .7},${66 - r * .7} A${r},${r} 0 0 1 ${42 + r * .7},${66 + r * .7}" fill="none" stroke="#e6bb5c" stroke-width="5" stroke-linecap="round"/>`).join("") + `<circle cx="42" cy="66" r="6" fill="#e6bb5c"/><circle cx="178" cy="56" r="6" fill="#e6bb5c"/>`,
    count: () => bunch(40, 124, "pinning", 1.1) + bunch(98, 124, "growing", 1.1) + bunch(172, 124, "ready", 1.05) + [[22, 90, 36, 38], [70, 64, 56, 64], [128, 46, 86, 82]].map((b) => `<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="3" fill="none" stroke="#e6bb5c" stroke-width="3"/>`).join(""),
    decide: () => `<rect x="38" y="22" width="144" height="106" rx="10" fill="#f8f3e6"/>` +
      [[48, .8, 1], [76, .45, 0], [104, .65, 1]].map(([y, f, on]) => `<rect x="54" y="${y - 5}" width="66" height="10" rx="5" fill="#d8c9bd"/><rect x="54" y="${y - 5}" width="${66 * f}" height="10" rx="5" fill="${on ? "#a9794a" : "#22392b"}"/><rect x="134" y="${y - 9}" width="34" height="18" rx="9" fill="${on ? "#e6bb5c" : "#b9c6c1"}"/><circle cx="${on ? 159 : 143}" cy="${y}" r="6.5" fill="#22392b"/>`).join(""),
    control: () => `<path d="M44,34H104L196,128H124Z" fill="#f3f3dc" opacity=".28"/>` +
      [[56, 45, 114], [76, 64, 134], [100, 88, 156]].map(([y, a, b]) => `<path d="M${a},${y}H${b}" stroke="#f3f3dc" stroke-width="7"/>`).join("") +
      `<rect x="36" y="22" width="76" height="13" rx="5" fill="#f8f3e6"/><g transform="translate(160 100)"><circle r="34" fill="#15251b" stroke="#f8f3e6" stroke-width="4"/>${blades(28)}<circle r="5" fill="#b98d5c"/></g>`
  };
  document.querySelectorAll("[data-art]").forEach((s) => (s.innerHTML = art[s.dataset.art]()));

  // The patch of mushrooms above the footer
  {
    const patch = document.querySelector("#patch");
    let out = "";
    const st = ["ready", "growing", "ready", "pinning", "ready", "growing"];
    for (let i = 0; i < 19; i++) out += bunch(20 + i * 78 + (i % 3) * 9, 174, st[(i * 5 + (i >> 2)) % 6], 1.25 + ((i * 7) % 5) * .2);
    patch.innerHTML = out;
  }
  // The mushroom that slowly grows on the branch at the top of the page
  {
    const spot = document.querySelector("#grower"), SECONDS = 45;
    // [foot x, foot y, lean, height, half width, tone, start 0 to 1], back ones first
    const plan = [[132, 172, -34, 92, 30, 2, .1], [152, 172, 36, 104, 31, 0, .2], [142, 173, 2, 136, 38, 1, 0], [128, 175, -44, 48, 27, 3, .3], [158, 175, 34, 56, 28, 1, .36], [143, 177, -4, 66, 31, 0, .16], [88, 180, -8, 30, 13, 2, .5], [74, 182, 5, 19, 9, 1, .58]];
    const paint = (t) => (spot.innerHTML = plan.map(([x, y, lean, h, w, tone, from]) => {
      const f = Math.min(1, Math.max(0, (t - from) / (1 - from))), up = .13 + .87 * f ** .85, wide = .16 + .84 * f ** .75; // stem first, then the cap opens
      return cap(x, y, w * wide, h * up, lean * up, tone);
    }).join(""));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) paint(1);
    else {
      let t = 0, last = 0;
      paint(0);
      const grow = (now) => {
        if (now - last > 45) { if (!window.SCENE_PAUSED) { t += Math.min(100, now - last) / 1000 / SECONDS; paint(Math.min(1, t)); } last = now; }
        if (t < 1) requestAnimationFrame(grow);
      };
      requestAnimationFrame(grow);
    }
  }
  return { cap, bunch, blades, node, BUNCH };
})();
