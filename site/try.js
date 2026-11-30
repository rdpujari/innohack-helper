// Product page: "Try it on this invoice". The visitor changes what the dairy billed for butter and the
// real rules (match.js) check the dairy sample (demo.js) again. The invoice totals are worked out from the
// edited lines with the rules' own line amounts, as a correct invoice would print them, so the result is
// about the butter line only. Without JS, or if anything here fails, the section keeps the sample's result
// from the HTML and the inputs stay disabled.
const version = new URL(import.meta.url).search;
const { DEMOS } = await import(`./demo.js${version}`);
const { checkLine, check, findings } = await import(`./match.js${version}`);

const demo = DEMOS.find((d) => d.id === "overcharged");
if (!demo) throw new Error("Nachgezählt try-it: the dairy sample is missing");
const byId = (id) => document.getElementById(id);
const euro = (n) => `${n.toFixed(2).replace(".", ",")} €`;

// Whole kilos and euro prices with up to 2 decimals, 0 to 99. Anything else is not a number here.
const FORMATS = { tryQty: { pattern: /^\d{1,2}$/, decimals: 0 }, tryPrice: { pattern: /^\d{1,2}([.,]\d{1,2})?$/, decimals: 2 } };
const parse = (input) => {
  const text = input.value.trim();
  return FORMATS[input.id].pattern.test(text) ? Number(text.replace(",", ".")) : null;
};

// What a correct invoice would print for these lines: the rules' net per line, VAT per rate.
function totals(lines) {
  const netByRate = new Map();
  for (const [i, l] of lines.entries()) netByRate.set(l.vatRate, (netByRate.get(l.vatRate) || 0) + checkLine(l, i).billedNetCents);
  let net = 0, vat = 0;
  for (const [rate, cents] of netByRate) { net += cents; vat += Math.round(cents * rate); }
  return { net: net / 100, vat: vat / 100, gross: (net + vat) / 100 };
}

const HEADINGS = { overcharged: "Billed too much", "invoice maths wrong": "Totals do not add up", "check by hand": "Check by hand", ok: "Nothing to claim back" };
const qtyInput = byId("tryQty");
const priceInput = byId("tryPrice");
const panel = byId("tryResult");

function run() {
  const billedQty = parse(qtyInput);
  const billedPrice = parse(priceInput);
  panel.classList.remove("ok", "idle");
  if (billedQty === null || billedPrice === null) {
    panel.classList.add("idle");
    byId("tryKicker").textContent = billedQty === null ? "Enter whole kilos from 0 to 99" : "Enter a price from 0 to 99 €";
    byId("tryAmount").textContent = "…";
    byId("tryFindings").replaceChildren();
    return;
  }
  const lines = demo.lines.map((l, i) => (i === 0 ? { ...l, billedQty, billedPrice } : l));
  const input = { lines, invoice: totals(lines) };
  const result = check(input);
  // Each finding keeps its German text from the rules for the DE view (i18n.js). Only butter changes here,
  // so the item name the rules put in front ("Butter: ") is left out.
  const bare = (f, text) => text && text.startsWith(`${f.item}: `) ? text.slice(f.item.length + 2) : text;
  const found = findings(input).map((f) => [bare(f, f.text), bare(f, f.textDe)]);
  if (result.status === "ok") panel.classList.add("ok");
  byId("tryKicker").textContent = HEADINGS[result.status] || "Check by hand";
  byId("tryAmount").textContent = euro(result.overcharge);
  const items = found.length ? found : [["Nothing on this invoice is billed too much."]];
  byId("tryFindings").replaceChildren(...items.map(([text, de]) => {
    const li = Object.assign(document.createElement("li"), { textContent: text });
    if (de) li.dataset.de = de;
    return li;
  }));
}

for (const button of document.querySelectorAll("#try [data-for]")) {
  button.addEventListener("click", () => {
    const input = byId(button.dataset.for);
    const { decimals } = FORMATS[input.id];
    // Start from what is typed, kept inside 0 to 99, so a typed 150 steps down from 99, not from 0.
    const typed = Number(input.value.trim().replace(",", "."));
    const now = Number.isFinite(typed) ? Math.min(99, Math.max(0, typed)) : 0;
    const next = Math.min(99, Math.max(0, Math.round((now + Number(button.dataset.step)) * 100) / 100));
    input.value = next.toFixed(decimals).replace(".", ",");
    run();
  });
}
for (const input of [qtyInput, priceInput]) input.addEventListener("input", run);
run();
for (const el of document.querySelectorAll("#try [disabled]")) el.disabled = false;
