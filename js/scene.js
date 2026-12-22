/* THE WORKING MUSHROOM HOUSE at the top of the page.
   A small simulation: the air changes, the five steps run in a loop,
   and the fan and the mister bring the air back to normal.
   The numbers are example values for the demo. */
{
  const D = window.DRAW, $ = (s) => document.querySelector(s);
  const svg = $("#scene");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = matchMedia("(max-width: 1119px)");

  /* ---------- drawing ---------- */
  const stages = ["growing", "ready", "pinning", "ready", "ready", "growing", "ready", "growing"];
  const bags = stages.map((stage, i) => ({ stage, x: 152 + (i % 4) * 94, y: i < 4 ? 278 : 410 }));
  const count = { pinning: 0, growing: 0, ready: 0 };
  bags.forEach((b) => (count[b.stage] += D.BUNCH[b.stage].length));
  const total = count.pinning + count.growing + count.ready;
  const size = { pinning: [36, 40], growing: [64, 62], ready: [94, 80] };
  const bag = (b) => `<rect x="${b.x - 40}" y="${b.y - 34}" width="80" height="34" rx="12" fill="#c89a63"/><path d="M${b.x - 30},${b.y - 25}h20M${b.x + 2},${b.y - 15}h26M${b.x - 24},${b.y - 10}h14" stroke="#a57a47" stroke-width="3" stroke-linecap="round"/><path d="M${b.x - 32},${b.y - 30}h64" stroke="#fff" stroke-opacity=".35" stroke-width="2.5" stroke-linecap="round"/>`;
  let bands = "";
  for (let i = 0; i < 7; i++) bands += `<path class="band" stroke="#f3f3dc" stroke-width="9"/>`;
  let drops = "";
  for (let i = 0; i < 26; i++) drops += `<circle class="drop" r="${2 + (i % 3)}" fill="#f3f3dc"/>`;

  svg.innerHTML = `
    <defs>
      <linearGradient id="lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f3dc" stop-opacity=".42"/><stop offset="1" stop-color="#f3f3dc" stop-opacity=".04"/></linearGradient>
      <clipPath id="room"><rect x="72" y="126" width="636" height="304"/></clipPath>
    </defs>
    <g class="far">
      <path d="M760,430 C850,392 930,402 1010,384 C1120,358 1230,386 1440,352 V430Z" fill="#2e4a37"/>
      <path d="M860,430L884,196L908,430M867,362H901M873,300H895M879,246H889M867,362L895,300M901,362L873,300" fill="none" stroke="#f8f3e6" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="884" cy="190" r="7" fill="#e6bb5c"/>
      <circle class="radio-wave" id="wave2" cx="884" cy="190"/>
    </g>
    <rect x="0" y="430" width="1440" height="60" fill="#15251b"/>
    <g class="far"><rect x="1175" y="400" width="48" height="30" fill="#5d7a61"/>
      <text class="s-lbl" x="884" y="453" text-anchor="middle">LoRa receiver, far away</text>
      <text class="s-lbl" x="862" y="62" style="fill:#e6bb5c">Readings by LoRa</text>
      <text class="s-lbl" x="706" y="88" style="fill:#b9d59a">Photos by Wi-Fi</text>
      <text class="s-lbl" x="964" y="292" text-anchor="middle">Command</text></g>
    <rect x="60" y="116" width="660" height="314" fill="#15251b"/>
    <rect x="72" y="126" width="636" height="304" fill="#456349"/>
    <path d="M72,190H708M72,254H708M72,318H708M72,382H708" stroke="#3d5941" stroke-width="3"/>
    <g clip-path="url(#room)">
      <polygon class="glow" points="200,140 420,140 640,430 40,430" fill="url(#lit)"/>
      <g id="bands">${bands}</g>
    </g>
    <path d="M98,278H488M98,410H488" stroke="#f8f3e6" stroke-width="7" stroke-linecap="round"/>
    <path d="M108,226V430M478,226V430" stroke="#f8f3e6" stroke-width="6"/>
    ${bags.map((b) => bag(b) + D.bunch(b.x, b.y - 24, b.stage, .98)).join("")}
    ${bags.map((b) => { const [w, h] = size[b.stage]; return `<rect class="box" x="${b.x - w / 2}" y="${b.y - 19 - h}" width="${w}" height="${h}" rx="3"/>`; }).join("")}
    <path d="M28,124L390,26L752,124V138H28Z" fill="#15251b"/>
    <path d="M28,124L390,26L752,124" fill="none" stroke="#b98d5c" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
    <text class="s-lbl" x="390" y="104" text-anchor="middle">Mushroom house</text>
    <path d="M640,96V34" stroke="#f8f3e6" stroke-width="5"/><circle cx="640" cy="30" r="7" fill="#e6bb5c"/>
    <circle class="radio-wave" id="wave1" cx="640" cy="30"/>
    <path d="M582,372H640V138" fill="none" stroke="#f8f3e6" stroke-opacity=".5" stroke-width="2.5"/>
    <rect x="200" y="138" width="220" height="14" rx="5" fill="#f8f3e6"/>
    <text class="s-lbl" x="310" y="172" text-anchor="middle">LED light</text>
    <g><rect x="78" y="150" width="44" height="28" rx="5" fill="#f8f3e6"/><circle cx="122" cy="164" r="10" fill="#15251b" stroke="#f8f3e6" stroke-width="4"/><circle id="shutter" cx="122" cy="164" r="5" fill="#e6bb5c"/></g>
    <text class="s-lbl" x="80" y="198" id="l-cam">Camera</text>
    <rect x="500" y="138" width="96" height="9" rx="4" fill="#f8f3e6"/>
    <path d="M516,147v8M548,147v8M580,147v8" stroke="#f8f3e6" stroke-width="6"/>
    <text class="s-lbl" x="548" y="176" text-anchor="middle" id="l-mist"></text>
    <g id="drops">${drops}</g>
    <g transform="translate(654 236)"><circle r="42" fill="#15251b" stroke="#f8f3e6" stroke-width="5"/><g id="fan">${D.blades(35)}</g><circle r="6" fill="#b98d5c"/></g>
    <text class="s-lbl" x="654" y="302" text-anchor="middle" id="l-fan"></text>
    ${D.node(528, 344)}
    <text class="s-lbl live" x="696" y="0" id="l-air"></text>
    <path id="r-lora" fill="none" stroke="#e6bb5c" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>
    <path id="r-cmd" fill="none" stroke="#f3f3dc" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" opacity=".55"/>
    <path id="r-cam" fill="none" stroke="#b9d59a" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>
    <circle class="radio-wave" id="flash" cx="122" cy="164" style="stroke:#f8f3e6"/>
    <g id="p-cam"><rect x="-21" y="-16" width="42" height="32" rx="4" fill="#f8f3e6"/><rect x="-17" y="-12" width="34" height="24" rx="2" fill="#456349"/>${D.bunch(0, 13, "pinning", .95)}</g>
    <circle id="p-lora" r="9" fill="#e6bb5c"/><circle id="p-cmd" r="9" fill="#f3f3dc"/>`;

  const id = (n) => svg.querySelector("#" + n);
  const rLora = id("r-lora"), rCmd = id("r-cmd"), pLora = id("p-lora"), pCmd = id("p-cmd"), rCam = id("r-cam"), pCam = id("p-cam"), fan = id("fan");
  const lFan = id("l-fan"), lMist = id("l-mist"), lAir = id("l-air");
  const boxes = [...svg.querySelectorAll(".box")], bandEls = [...svg.querySelectorAll(".band")], dropEls = [...svg.querySelectorAll(".drop")];

  function layout() {
    const s = small.matches;
    svg.setAttribute("viewBox", s ? "20 0 740 440" : "0 0 1440 470");
    svg.querySelectorAll(".far").forEach((g) => (g.style.display = s ? "none" : ""));
    rLora.setAttribute("d", s ? "M640,30 Q690,4 760,2" : "M640,30 C700,-14 850,20 884,190");
    rCmd.setAttribute("d", s ? "M760,150 L714,150 Q560,120 420,145" : "M1016,262 C930,300 800,170 716,150 Q560,120 420,145");
    rCam.setAttribute("d", "M100,150 V130 Q100,119 112,119 H" + (s ? "760" : "740 C860,119 950,130 1016,200"));
    lAir.setAttribute("text-anchor", "end");
    lAir.setAttribute("y", s ? 420 : 412);
    id("l-cam").style.display = s ? "none" : "";
  }
  small.addEventListener("change", layout);
  layout();

  /* ---------- simulation ---------- */
  const air = { co2: 1450, rh: 78, fan: false, mist: false };
  const got = { co2: 0, rh: 0 };
  const STEP = [["Sensors read the air", 0], ["LoRa carries the readings", 1200], ["The camera sends photos", 3200], ["The server decides", 7000], ["Light carries the command", 8000]];
  const CYCLE = 14300;
  const el = { no: $("#stepno"), name: $("#stepname"), co2: $("#v-co2"), rh: $("#v-rh"), n: $("#v-n"), dec: $("#decision") };
  const set = (n, v) => { if (n.textContent !== v) n.textContent = v; };
  let t = 0, last = 0, raf = 0, step = -1, done = new Set(), paused = false, seen = true, angle = 0, speed = 0, wet = 0, want = null;
  const once = (k, f) => { if (!done.has(k)) { done.add(k); f(); } };

  function receive() {
    got.co2 = air.co2; got.rh = air.rh;
    set(el.co2, Math.round(got.co2 / 10) * 10 + " ppm" + (got.co2 > 1200 ? ", high" : ""));
    set(el.rh, Math.round(got.rh) + "%" + (got.rh < 80 ? ", low" : ""));
    el.co2.classList.toggle("bad", got.co2 > 1200);
    el.rh.classList.toggle("bad", got.rh < 80);
  }
  function decide() {
    want = { fan: got.co2 > (air.fan ? 1000 : 1200), mist: got.rh < (air.mist ? 87 : 80) };
    const why = got.co2 > 1200 && got.rh < 80 ? "The air is stale and dry." : got.co2 > 1200 ? "The air is stale." : got.rh < 80 ? "The air is dry." : "The air is good.";
    const act = want.fan && want.mist ? "Fan on, mister on." : want.fan ? "Fan on." : want.mist ? "Mister on." : air.fan || air.mist ? "Switch everything off." : "Nothing to change.";
    set(el.dec, why + " " + act);
    el.dec.classList.toggle("act", want.fan || want.mist);
  }
  const apply = () => { air.fan = want.fan; air.mist = want.mist; };
  const counted = () => set(el.n, total + ", " + count.ready + " ready");
  const move = (dot, path, f) => {
    const on = f > 0 && f < 1;
    dot.style.display = on ? "" : "none";
    if (on) { const p = path.getPointAtLength(path.getTotalLength() * f); dot.setAttribute("cx", p.x); dot.setAttribute("cy", p.y); }
  };
  const wave = (n, f) => { const on = f > 0 && f < 1; n.style.opacity = on ? 1 - f : 0; if (on) n.setAttribute("r", 10 + f * 42); };
  function labels() {
    set(lAir, Math.round(air.co2 / 10) * 10 + " ppm, " + Math.round(air.rh) + "%");
    set(lFan, air.fan ? "Fan on" : "Fan off");
    set(lMist, air.mist ? "Mister on" : "Mister off");
  }

  function draw(dt) {
    // the air: the fan clears CO2, the mister adds moisture, both drift back
    air.co2 = air.fan ? Math.max(850, air.co2 - dt * .075) : Math.min(1900, air.co2 + dt * .011);
    air.rh = air.mist ? Math.min(90, air.rh + dt * .0016) : Math.max(62, air.rh - dt * .00018);

    let s = 0;
    STEP.forEach((x, i) => { if (t >= x[1]) s = i; });
    if (s !== step) { step = s; set(el.no, "Step " + (s + 1) + " of 5"); set(el.name, STEP[s][0]); }
    if (s === 2) set(el.name, t < 5300 ? STEP[2][0] : "The server counts mushrooms");

    wave(id("wave1"), (t - 1000) / 900);
    move(pLora, rLora, (t - 1200) / 1700);
    wave(id("wave2"), (t - 2800) / 900);
    if (t > 2900) once("rx", receive);
    const k = Math.floor((t - 5400) / 150);
    // the camera takes a photo and sends it to the server
    wave(id("flash"), (t - 3200) / 600);
    {
      const f = (t - 3500) / 1800, on = f > 0 && f < 1;
      pCam.style.display = on ? "" : "none";
      if (on) { const p = rCam.getPointAtLength(rCam.getTotalLength() * f); pCam.setAttribute("transform", `translate(${p.x} ${p.y})`); }
      if (t > 5300) once("photo", () => set(el.n, "Photo received"));
    }
    boxes.forEach((b, i) => b.classList.toggle("on", t > 5400 && t < 10800 && i <= k));
    if (t > 6600) once("n", counted);
    if (t > 7100) once("dec", decide);
    move(pCmd, rCmd, (t - 8100) / 1100);
    // light bands travel down the beam and carry the command
    const lit = t > 9200 && t < 11400;
    bandEls.forEach((b, i) => {
      const f = ((t - 9200) / 1500 + i / 7) % 1, y = 152 + f * 278, q = (y - 140) / 290;
      b.style.opacity = lit ? .75 * (1 - f) : 0;
      if (lit) b.setAttribute("d", `M${200 - 160 * q},${y}H${420 + 220 * q}`);
    });
    if (t > 10700) once("go", apply);

    speed += ((air.fan ? .6 : 0) - speed) * Math.min(1, dt / 500);
    angle = (angle + speed * dt) % 360;
    fan.setAttribute("transform", "rotate(" + angle.toFixed(1) + ")");
    wet += ((air.mist ? 1 : 0) - wet) * Math.min(1, dt / 400);
    const clock = performance.now() / 1800;
    dropEls.forEach((d, i) => {
      const f = (clock + i * .381) % 1, n = 516 + (i % 3) * 32;
      d.style.opacity = wet * (1 - f) * .85;
      if (wet > .02) { d.setAttribute("cx", n + ((i * 37) % 60 - 30) * f); d.setAttribute("cy", 186 + f * 140); }
    });
    labels();
  }
  function frame(now) {
    const dt = Math.min(60, now - last); last = now; t += dt;
    if (t >= CYCLE) { t = 0; done = new Set(); }
    draw(dt);
    raf = requestAnimationFrame(frame);
  }
  const go = () => { cancelAnimationFrame(raf); if (!paused && seen && !calm) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  // With reduced motion there is no animation: show the finished state
  function settle() { receive(); counted(); decide(); apply(); boxes.forEach((b) => b.classList.add("on")); pLora.style.display = pCam.style.display = pCmd.style.display = "none"; set(el.no, "Step 5 of 5"); set(el.name, STEP[4][0]); labels(); dropEls.forEach((d, i) => { d.setAttribute("cx", 500 + (i * 37) % 96); d.setAttribute("cy", 188 + (i * 53) % 130); d.style.opacity = air.mist ? .6 : 0; }); }

  svg.classList.add("lamp-on");
  const btn = $("#pause");
  btn.addEventListener("click", () => { paused = window.SCENE_PAUSED = !paused; btn.textContent = paused ? "Play" : "Pause"; go(); });
  const change = (f) => () => {
    f(); t = 0; done = new Set();
    if (calm) { settle(); return; }
    paused = window.SCENE_PAUSED = false; btn.textContent = "Pause"; go();
  };
  $("#do-co2").addEventListener("click", change(() => { air.co2 = 1800; air.fan = false; }));
  $("#do-dry").addEventListener("click", change(() => { air.rh = 66; air.mist = false; }));
  if (calm) { btn.hidden = true; settle(); }
  else {
    draw(0); go();
    const io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; go(); });
    io.observe(svg.parentNode);
  }
}
