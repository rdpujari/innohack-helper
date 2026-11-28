// The business rules for one admin job: checking a supplier invoice against
// what was ordered and what was delivered, before the owner pays it.
// The AI only reads messy inputs into lines. These rules decide. Every rule has a case.
// Money is exact: quantities in thousandths, unit prices in ten-thousandths of a euro (wholesalers bill
// 0,285 € a piece), multiplied as whole numbers. Each amount is rounded to the cent once, half a cent up.

// Suppliers often round VAT on every line. Allowed difference: 1 cent per invoice line, confirmed by the
// team (cases "VAT off by 1 cent from rounding" and "VAT rounded on each of 10 lines").
export const VAT_ROUNDING_CENTS_PER_LINE = 1;

const isMissing = (value) => value === null || value === undefined;

function cents(euros) {
  return Math.round(euros * 100);
}

function tenThousandths(euros) {
  return BigInt(Math.round(euros * 10000));
}

// Quantity × unit price in whole cents. Thousandths × ten-thousandths of a euro: 100,000 make a cent.
// Half a cent is rounded away from zero, so a credit line rounds like the same amount billed.
function lineCents(qty, price) {
  const product = BigInt(Math.round(qty * 1000)) * tenThousandths(price);
  const size = ((product < 0n ? -product : product) + 50000n) / 100000n;
  return Number(product < 0n ? -size : size);
}

function needNumber(name, value, { negativeAllowed = false } = {}) {
  if (isMissing(value)) return;
  if (typeof value !== "number" || !Number.isFinite(value) || (value < 0 && !negativeAllowed)) {
    throw new Error(`"${name}" must be a number${negativeAllowed ? "" : " of 0 or more"}, got: ${value}`);
  }
}

// One invoice line, with what the order and the delivery note say about the same item.
//   orderUnit / deliveryUnit / invoiceUnit: "kg", "Stück", "Kiste" ...
//   agreedPrice: price per unit agreed when ordering (null if none on record)
//   deliveredQty: from the delivery note (null if there is no delivery note)
//   billedQty / billedPrice / vatRate: from the invoice (null if it could not be read)
export function checkLine(line, index = 0) {
  const label = line.item || `line ${index + 1}`;
  // A credit or deposit-return line is billed with a minus (quantity or price); nothing else may be negative.
  for (const key of ["billedQty", "billedPrice"]) needNumber(`${label}: ${key}`, line[key], { negativeAllowed: true });
  for (const key of ["vatRate", "deliveredQty", "agreedPrice", "orderedQty"]) needNumber(`${label}: ${key}`, line[key]);
  const result = { billedNetCents: null, vatBasisPoints: null, quantityCents: 0, priceCents: 0, byHand: false, reason: null };

  // A number missing from the invoice: never guess, a person checks.
  if (isMissing(line.billedQty) || isMissing(line.billedPrice) || isMissing(line.vatRate)) {
    return { ...result, byHand: true, reason: "missing" };
  }
  result.billedNetCents = lineCents(line.billedQty, line.billedPrice);
  result.vatBasisPoints = Math.round(line.vatRate * 10000);

  // A credit line lowers the bill. It counts in the totals and is taken as billed (team decision,
  // case "Deposit return"). It is not checked against the order or the delivery note.
  // Only a line whose amount is below 0 is a credit. A minus that does not make the amount negative
  // (minus on both quantity and price) is never guessed at: a person checks (case "Minus on both").
  if (line.billedQty < 0 || line.billedPrice < 0) {
    return result.billedNetCents < 0 ? { ...result, credit: true } : { ...result, byHand: true, reason: "signs" };
  }

  // Different units (kg against crates) or no delivery note: never guess, a person checks.
  // A quantity with a blank unit is never compared either (case "Unit left blank on the invoice").
  // A quantity of 0 needs no unit: nothing was delivered (case "Item billed but not on the delivery note").
  const withQty = [
    [line.orderedQty, line.orderUnit],
    [line.deliveredQty, line.deliveryUnit],
    [line.billedQty, line.invoiceUnit],
  ].filter(([qty]) => !isMissing(qty) && qty !== 0);
  if (withQty.some(([, unit]) => typeof unit !== "string" || unit.trim() === "")) {
    return { ...result, byHand: true, reason: "unit missing" };
  }
  if (new Set(withQty.map(([, unit]) => unit.trim())).size > 1) return { ...result, byHand: true, reason: "units" };
  if (isMissing(line.deliveredQty)) return { ...result, byHand: true, reason: "no delivery note" };
  // More delivered than ordered: the owner may have accepted the extra at the door, so a person checks.
  if (!isMissing(line.orderedQty) && line.deliveredQty > line.orderedQty) {
    return { ...result, byHand: true, reason: "more than ordered" };
  }

  const owedQty = Math.min(line.billedQty, line.deliveredQty);
  // No agreed price (or an item never ordered): nobody can say if the billed price is right, so a person
  // checks it. What was billed beyond the delivery is still too much (case "No agreed price in the order").
  if (isMissing(line.agreedPrice)) {
    const quantityCents = result.billedNetCents - lineCents(owedQty, line.billedPrice);
    return { ...result, quantityCents, byHand: true, reason: "no agreed price" };
  }
  // The overcharge is what was billed minus what was owed, each amount rounded to the cent once,
  // and never below 0: a bill under what is owed is no complaint (case "Extra goods at a lower price").
  // Owed: what was delivered (at most what was billed), at the agreed price.
  const owedCents = lineCents(owedQty, line.agreedPrice);
  if (result.billedNetCents <= owedCents) return result;
  const atBilledPrice = lineCents(owedQty, line.billedPrice);
  // Billed more than was delivered: the extra quantity at the billed price.
  result.quantityCents = result.billedNetCents - atBilledPrice;
  // Billed a higher price than agreed: the difference on what was actually delivered.
  result.priceCents = atBilledPrice - owedCents;
  // A lower price on part of it is set against the extra quantity (case "Extra quantity at a lower price").
  if (result.priceCents < 0) {
    result.quantityCents += result.priceCents;
    result.priceCents = 0;
  }
  return result;
}

// The invoice's own maths: lines add up to the net, VAT per rate adds up, net + VAT = gross.
// This does not decide which VAT rate is right, only that the invoice adds up.
// Returns ok: null when it cannot be checked (a line or a total could not be read).
function invoiceMaths(checked, invoice) {
  const totals = invoice || {};
  for (const key of ["net", "vat", "gross"]) needNumber(`invoice.${key}`, totals[key]);
  if (checked.some((l) => l.billedNetCents === null) || ["net", "vat", "gross"].some((k) => isMissing(totals[k]))) {
    return { ok: null };
  }
  const netCents = checked.reduce((sum, l) => sum + l.billedNetCents, 0);
  const byRate = new Map();
  for (const l of checked) byRate.set(l.vatBasisPoints, (byRate.get(l.vatBasisPoints) || 0) + l.billedNetCents);
  const vatOf = (net, bp) => Math.sign(net) * Math.round((Math.abs(net) * bp) / 10000);
  const vatCents = [...byRate].reduce((sum, [bp, net]) => sum + vatOf(net, bp), 0);
  const stated = { net: cents(totals.net), vat: cents(totals.vat), gross: cents(totals.gross) };
  const ok =
    netCents === stated.net &&
    Math.abs(vatCents - stated.vat) <= VAT_ROUNDING_CENTS_PER_LINE * checked.length &&
    stated.net + stated.vat === stated.gross;
  return { ok, netCents, vatCents, stated };
}

function analyse({ lines, invoice }) {
  if (!Array.isArray(lines) || lines.length === 0) {
    throw new Error(`"lines" must be a list with at least one invoice line`);
  }
  const checked = lines.map(checkLine);
  const maths = invoiceMaths(checked, invoice);
  return { checked, maths };
}

export function check(input) {
  const { checked, maths } = analyse(input);
  const quantityCents = checked.reduce((sum, l) => sum + l.quantityCents, 0);
  const priceCents = checked.reduce((sum, l) => sum + l.priceCents, 0);
  const overchargeCents = quantityCents + priceCents;
  const linesToCheckByHand = checked.filter((l) => l.byHand).length;

  let status = "ok";
  if (overchargeCents > 0) status = "overcharged";
  else if (maths.ok === false) status = "invoice maths wrong";
  else if (linesToCheckByHand > 0 || maths.ok === null) status = "check by hand";

  return {
    status,
    overcharge: overchargeCents / 100,
    quantityOvercharge: quantityCents / 100,
    priceOvercharge: priceCents / 100,
    invoiceMathsOk: maths.ok,
    linesToCheckByHand,
  };
}

// Plain-language findings, for the screen and for the letter to the supplier.
// Built only from the numbers the rules worked out, so the letter never says more than the check.
export function findings(input) {
  const { checked, maths } = analyse(input);
  const euro = (c) => `${(c / 100).toFixed(2).replace(".", ",")} €`;
  const unitPrice = (e) => `${e.toFixed(4).replace(/0{1,2}$/, "").replace(".", ",")} €`;
  const qtyDe = (q) => String(q).replace(".", ",");
  const out = [];
  input.lines.forEach((line, i) => {
    const r = checked[i];
    const item = line.item || `Position ${i + 1}`;
    const unit = line.invoiceUnit || line.orderUnit || "";
    if (r.byHand) {
      const why = {
        missing: ["a number on the invoice could not be read", "eine Angabe auf der Rechnung fehlt oder ist unleserlich"],
        units: ["the units differ", "die Einheiten passen nicht zusammen"],
        "unit missing": ["a quantity has no unit", "bei einer Menge fehlt die Einheit"],
        "no delivery note": ["there is no delivery note", "es liegt kein Lieferschein vor"],
        signs: ["a minus sign on this line does not make sense", "das Vorzeichen dieser Position ist unklar"],
        "no agreed price": ["there is no agreed price for it in the order", "für diese Position ist kein Preis vereinbart"],
        "more than ordered": [
          `more was delivered (${line.deliveredQty} ${unit}) than ordered (${line.orderedQty} ${unit})`,
          `laut Lieferschein mehr geliefert als bestellt`,
        ],
      }[r.reason];
      out.push({ item, kind: "by hand", text: `${item}: ${why[0]}. Check this line by hand.`, textDe: `${item}: ${why[1]}. Bitte prüfen.` });
    }
    if (r.quantityCents > 0) {
      out.push({
        item,
        kind: "quantity",
        text: `${item}: ${line.billedQty} ${unit} billed, ${line.deliveredQty} ${unit} delivered. ${euro(r.quantityCents)} too much.`,
        textDe: `${item}: ${qtyDe(line.billedQty)} ${unit} berechnet, laut Lieferschein ${qtyDe(line.deliveredQty)} ${unit} geliefert. Differenz ${euro(r.quantityCents)} netto.`,
      });
    }
    if (r.priceCents > 0) {
      out.push({
        item,
        kind: "price",
        text: `${item}: ${unitPrice(line.billedPrice)} per ${unit} billed, ${unitPrice(line.agreedPrice)} agreed. ${euro(r.priceCents)} too much.`,
        textDe: `${item}: ${unitPrice(line.billedPrice)} pro ${unit} berechnet, vereinbart waren ${unitPrice(line.agreedPrice)}. Differenz ${euro(r.priceCents)} netto.`,
      });
    }
  });
  if (maths.ok === null && checked.every((l) => l.billedNetCents !== null)) {
    out.push({
      item: null,
      kind: "by hand",
      text: "The invoice totals (net, VAT, total) could not be read. Check them by hand.",
      textDe: "Die Rechnungssummen fehlen oder sind unleserlich. Bitte prüfen.",
    });
  }
  if (maths.ok === false) {
    const { netCents, vatCents, stated } = maths;
    out.push({
      item: null,
      kind: "maths",
      text: `Invoice totals do not add up. From the lines: net ${euro(netCents)}, VAT ${euro(vatCents)}. On the invoice: net ${euro(stated.net)}, VAT ${euro(stated.vat)}, total ${euro(stated.gross)}.`,
      textDe: `Die Summen stimmen nicht. Aus den Positionen ergeben sich netto ${euro(netCents)} und USt ${euro(vatCents)}. Auf der Rechnung stehen netto ${euro(stated.net)}, USt ${euro(stated.vat)} und brutto ${euro(stated.gross)}.`,
    });
  }
  return out;
}
