// Product page: the "How it checks" scene. The rows, the amounts and the letter all come from the real
// rules (match.js) run on the dairy sample (demo.js), so the page can never show a number the tool
// would not. Scrolling through the scene draws the lines between the three papers, marks what does not
// match, adds up the difference and writes the letter. With reduced motion or on small or short screens
// the scene shows its finished state. Without JS, or if anything here fails, the board stays hidden and
// the four steps read as plain text (see home.css: the scroll track exists only under html.motion).
// Load the rules and the sample with the same fresh version as this file, so a cached old copy of
// the rules can never be shown next to new ones.
const version = new URL(import.meta.url).search;
const { DEMOS } = await import(`./demo.js${version}`);
const { checkLine, check, findings } = await import(`./match.js${version}`);

const demo = DEMOS.find((d) => d.id === "overcharged");
const euro = (n) => `${n.toFixed(2).replace(".", ",")} €`;
// Unit prices as match.js writes them: up to 4 decimals, at least 2 (0,285 €, 6,10 €).
const price = (n) => `${n.toFixed(4).replace(/0{1,2}$/, "").replace(".", ",")} €`;
const qty = (n, unit) => `${String(n).replace(".", ",")} ${unit}`;

// If anything fails, leave the page as plain text: no scroll track, no half-built board.
let failed = false;
function fail(err) {
  failed = true;
  document.documentElement.classList.remove("motion");
  document.getElementById("board")?.classList.remove("ready");
  console.error("Nachgezählt scene:", err);
}
const safely = (fn) => () => { try { fn(); } catch (err) { fail(err); } };

try {
  build();
} catch (err) {
  fail(err);
}

function build() {
const result = check(demo);
// The same findings the tool puts in its letter: everything except lines to check by hand.
const found = findings(demo).filter((f) => f.kind !== "by hand");
for (const el of document.querySelectorAll('[data-result="total"]')) el.textContent = euro(result.overcharge);

const rows = document.getElementById("rows");
const board = document.getElementById("board");
const wires = document.getElementById("wires");
const calc = document.getElementById("calc");
const letter = document.getElementById("letter");

if (rows && board && wires && calc && letter) {
  // One row per item: ordered, delivered, billed. A cell turns red only where the rules found money.
  demo.lines.forEach((line, i) => {
    const r = checkLine(line, i);
    const row = document.createElement("div");
    row.className = "row" + (r.quantityCents > 0 || r.priceCents > 0 ? " off" : "");
    row.innerHTML = `
      <div class="cell"><span class="item">${line.item}</span><span>${qty(line.orderedQty, line.orderUnit)}</span><span class="p">${price(line.agreedPrice)}</span></div>
      <div class="cell"><span class="item">${line.item}</span><span>${qty(line.deliveredQty, line.deliveryUnit)}</span></div>
      <div class="cell"><span class="item">${line.item}</span><span class="${r.quantityCents > 0 ? "bad" : ""}">${qty(line.billedQty, line.invoiceUnit)}</span><span class="p ${r.priceCents > 0 ? "bad" : ""}">${price(line.billedPrice)}</span></div>`;
    rows.append(row);
  });

  // The sum, in the order the rules work it out.
  const parts = [];
  if (result.quantityOvercharge > 0) parts.push(`<div><span>Never delivered</span><b>${euro(result.quantityOvercharge)}</b></div>`);
  if (result.priceOvercharge > 0) parts.push(`<div><span>Above the agreed price</span><b>${euro(result.priceOvercharge)}</b></div>`);
  calc.innerHTML = `${parts.join("")}<div class="total"><span>Billed too much</span><b data-count="${result.overcharge}">${euro(result.overcharge)}</b></div>`;

  // The letter, built the same way as in the tool (app.js template()).
  letter.innerHTML = [
    `<p>An: ${demo.supplier}</p>`,
    `<p>Sehr geehrte Damen und Herren,</p>`,
    `<p>beim Abgleich Ihrer Rechnung ${demo.invoiceNumber} mit unserer Bestellung und dem Lieferschein ist uns Folgendes aufgefallen:</p>`,
    `<ul>${found.map((f) => `<li>${f.textDe}</li>`).join("")}</ul>`,
    `<p>Bitte senden Sie uns eine korrigierte Rechnung. Vielen Dank.</p>`,
    `<p>Mit freundlichen Grüßen</p>`,
  ].join("");

  const ns = "http://www.w3.org/2000/svg";
  const scene = document.getElementById("check");
  const steps = [...document.querySelectorAll(".steps li")];
  const counter = calc.querySelector("[data-count]");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  // Scroll mode needs the two-column layout (home.css stacks it at 1080px and below) and room for
  // the whole board in one screen.
  const wide = matchMedia("(min-width: 1081px) and (min-height: 760px)");
  let paths = [];

  // Draw one curve from each cell to the next one in its row.
  function layout() {
    wires.innerHTML = "";
    const box = board.getBoundingClientRect();
    wires.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    paths = [];
    for (const row of rows.children) {
      const cells = [...row.children].map((c) => c.getBoundingClientRect());
      for (let k = 0; k < 2; k++) {
        const a = cells[k], b = cells[k + 1];
        const x1 = a.right - box.left, x2 = b.left - box.left, y = a.top + a.height / 2 - box.top;
        const p = document.createElementNS(ns, "path");
        const mid = (x1 + x2) / 2;
        p.setAttribute("d", `M${x1} ${y} C${mid} ${y - 14}, ${mid} ${y + 14}, ${x2} ${y}`);
        if (row.classList.contains("off") && k === 1) p.classList.add("bad");
        wires.append(p);
        const len = p.getTotalLength();
        p.style.strokeDasharray = `${len}`;
        p.dataset.len = len;
        paths.push(p);
      }
    }
  }

  function show(progress) {
    const clamp = (v) => Math.min(1, Math.max(0, v));
    const step = progress < 0.3 ? 0 : progress < 0.52 ? 1 : progress < 0.74 ? 2 : 3;
    board.dataset.step = String(step);
    steps.forEach((li, i) => li.classList.toggle("on", i === step));
    const drawn = clamp((progress - 0.04) / 0.24);
    paths.forEach((p, i) => {
      const own = clamp(drawn * paths.length - i * 0.6);
      p.style.strokeDashoffset = String(+p.dataset.len * (1 - own));
    });
    const counted = clamp((progress - 0.52) / 0.16);
    if (counter) counter.textContent = euro(Math.round(result.overcharge * counted * 100) / 100);
  }

  function finished() {
    document.documentElement.classList.remove("motion");
    board.dataset.step = "3";
    steps.forEach((li) => li.classList.add("on"));
    if (counter) counter.textContent = euro(result.overcharge);
    board.classList.add("ready");
    requestAnimationFrame(safely(() => { layout(); paths.forEach((p) => (p.style.strokeDashoffset = "0")); }));
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(safely(() => {
      ticking = false;
      const r = scene.getBoundingClientRect();
      show(Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))));
    }));
  }

  function start() {
    if (failed) return;
    removeEventListener("scroll", onScroll);
    if (reduce.matches || !wide.matches) return finished();
    steps.forEach((li) => li.classList.remove("on"));
    document.documentElement.classList.add("motion");
    board.classList.add("ready");
    requestAnimationFrame(safely(() => { layout(); onScroll(); }));
    addEventListener("scroll", onScroll, { passive: true });
  }

  start();
  reduce.addEventListener("change", start);
  wide.addEventListener("change", start);
  // Redraw the lines when the size changes. A finished (static) scene keeps its finished state.
  const redraw = () => { layout(); if (!document.documentElement.classList.contains("motion")) paths.forEach((p) => (p.style.strokeDashoffset = "0")); else onScroll(); };
  addEventListener("resize", safely(redraw));
  document.fonts?.ready.then(safely(redraw));
}
}
