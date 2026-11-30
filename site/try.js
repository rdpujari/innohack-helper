// Product page: "Try it on this invoice". The visitor changes what the dairy billed for butter and the
// real rules (match.js) check the dairy sample (demo.js) again. The invoice totals are worked out from the
// edited lines, as a correct invoice would show them, so the result is about the butter line only.
// Without JS the section shows the sample's result and the inputs stay disabled.
const version = new URL(import.meta.url).search;
const { DEMOS } = await import(`./demo.js${version}`);
const { check, findings } = await import(`./match.js${version}`);

const demo = DEMOS.find((d) => d.id === "overcharged");
const byId = (id) => document.getElementById(id);
const euro = (n) => `${n.toFixed(2).replace(".", ",")} €`;
const shown = (n, decimals) => n.toFixed(decimals).replace(".", ",");
const parse = (text) => {
  const value = Number(String(text).trim().replace(",", "."));
  return String(text).trim() !== "" && Number.isFinite(value) && value >= 0 && value <= 99 ? value : null;
};

// What a correct invoice would print for these lines: net per line in cents, VAT per rate.
function totals(lines) {
  const netByRate = new Map();
  for (const l of lines) netByRate.set(l.vatRate, (netByRate.get(l.vatRate) || 0) + Math.round(l.billedQty * l.billedPrice * 100));
  let net = 0, vat = 0;
  for (const [rate, cents] of netByRate) { net += cents; vat += Math.round(cents * rate); }
  return { net: net / 100, vat: vat / 100, gross: (net + vat) / 100 };
}

const qtyInput = byId("tryQty");
const priceInput = byId("tryPrice");
const panel = byId("tryResult");

function run() {
  const billedQty = parse(qtyInput.value);
  const billedPrice = parse(priceInput.value);
  panel.classList.remove("ok", "idle");
  if (billedQty === null || billedPrice === null) {
    panel.classList.add("idle");
    byId("tryKicker").textContent = "Enter a number from 0 to 99";
    byId("tryAmount").textContent = "…";
    byId("tryFindings").replaceChildren();
    return;
  }
  const lines = demo.lines.map((l, i) => (i === 0 ? { ...l, billedQty, billedPrice } : l));
  const input = { lines, invoice: totals(lines) };
  const result = check(input);
  const found = findings(input);
  const items = found.length ? found.map((f) => f.text) : ["This invoice matches the order and the delivery note."];
  if (result.status === "ok") panel.classList.add("ok");
  byId("tryKicker").textContent = result.status === "ok" ? "Nothing to claim back" : "Billed too much";
  byId("tryAmount").textContent = euro(result.overcharge);
  byId("tryFindings").replaceChildren(...items.map((t) => Object.assign(document.createElement("li"), { textContent: t })));
}

for (const button of document.querySelectorAll("#try [data-for]")) {
  button.addEventListener("click", () => {
    const input = byId(button.dataset.for);
    const step = Number(button.dataset.step);
    const decimals = input === priceInput ? 2 : 0;
    const now = parse(input.value) ?? 0;
    const next = Math.min(99, Math.max(0, Math.round((now + step) * 100) / 100));
    input.value = shown(next, decimals);
    run();
  });
}
for (const input of [qtyInput, priceInput]) input.addEventListener("input", run);
for (const el of document.querySelectorAll("#try [disabled]")) el.disabled = false;
run();
