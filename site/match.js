// The business rules for one admin job: checking a supplier invoice against
// what was ordered and what was delivered, before the owner pays it.
// The AI only reads messy inputs into lines. These rules decide. Every rule has a case.
// Money is handled in cents so that totals never drift by a cent.

function cents(euros) {
  return Math.round(euros * 100);
}

function needNumber(name, value, { optional = false } = {}) {
  if (optional && (value === null || value === undefined)) return;
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    throw new Error(`"${name}" must be a number of 0 or more, got: ${value}`);
  }
}

// One invoice line, with what the order and the delivery note say about the same item.
//   orderUnit / deliveryUnit / invoiceUnit: "kg", "piece", "crate" ...
//   agreedPrice: price per unit agreed when ordering (null if none on record)
//   deliveredQty: from the delivery note (null if there is no delivery note)
export function checkLine(line, index = 0) {
  const label = line.item || `line ${index + 1}`;
  needNumber(`${label}: billedQty`, line.billedQty);
  needNumber(`${label}: billedPrice`, line.billedPrice);
  needNumber(`${label}: vatRate`, line.vatRate);
  needNumber(`${label}: deliveredQty`, line.deliveredQty, { optional: true });
  needNumber(`${label}: agreedPrice`, line.agreedPrice, { optional: true });

  const billedNetCents = Math.round(line.billedQty * cents(line.billedPrice));
  const result = { billedNetCents, vatRate: line.vatRate, quantityCents: 0, priceCents: 0, byHand: false };

  const units = [line.orderUnit, line.deliveryUnit, line.invoiceUnit].filter(Boolean);
  if (new Set(units).size > 1 || line.deliveredQty === null || line.deliveredQty === undefined) {
    // Different units (kg against crates) or no delivery note: never guess, a person checks.
    result.byHand = true;
    return result;
  }

  // Billed more than was delivered: the extra quantity at the billed price.
  if (line.billedQty > line.deliveredQty) {
    result.quantityCents = Math.round((line.billedQty - line.deliveredQty) * cents(line.billedPrice));
  }
  // Billed a higher price than agreed: the difference on what was actually delivered.
  if (line.agreedPrice !== null && line.agreedPrice !== undefined && line.billedPrice > line.agreedPrice) {
    const qty = Math.min(line.billedQty, line.deliveredQty);
    result.priceCents = Math.round(qty * (cents(line.billedPrice) - cents(line.agreedPrice)));
  }
  return result;
}

export function check({ lines, invoice }) {
  if (!Array.isArray(lines) || lines.length === 0) {
    throw new Error(`"lines" must be a list with at least one invoice line`);
  }
  if (!invoice || typeof invoice !== "object") throw new Error(`"invoice" is missing`);
  needNumber("invoice.net", invoice.net);
  needNumber("invoice.vat", invoice.vat);
  needNumber("invoice.gross", invoice.gross);

  const checked = lines.map(checkLine);
  const quantityCents = checked.reduce((sum, l) => sum + l.quantityCents, 0);
  const priceCents = checked.reduce((sum, l) => sum + l.priceCents, 0);
  const overchargeCents = quantityCents + priceCents;
  const linesToCheckByHand = checked.filter((l) => l.byHand).length;

  // The invoice's own maths: lines add up to the net, VAT per rate adds up, net + VAT = gross.
  // This does not decide which VAT rate is right, only that the invoice adds up.
  const netCents = checked.reduce((sum, l) => sum + l.billedNetCents, 0);
  const byRate = new Map();
  for (const l of checked) byRate.set(l.vatRate, (byRate.get(l.vatRate) || 0) + l.billedNetCents);
  const vatCents = [...byRate].reduce((sum, [rate, net]) => sum + Math.round(net * rate), 0);
  const invoiceMathsOk =
    netCents === cents(invoice.net) &&
    vatCents === cents(invoice.vat) &&
    cents(invoice.net) + cents(invoice.vat) === cents(invoice.gross);

  let status = "ok";
  if (overchargeCents > 0) status = "overcharged";
  else if (!invoiceMathsOk) status = "invoice maths wrong";
  else if (linesToCheckByHand > 0) status = "check by hand";

  return {
    status,
    overcharge: overchargeCents / 100,
    quantityOvercharge: quantityCents / 100,
    priceOvercharge: priceCents / 100,
    invoiceMathsOk,
    linesToCheckByHand,
  };
}

// Plain-language findings per line, for the screen and for the complaint email.
// Built only from the numbers the rules worked out, so the email never says more than the check.
export function findings({ lines }) {
  const euro = (c) => `${(c / 100).toFixed(2).replace(".", ",")} €`;
  const out = [];
  lines.forEach((line, i) => {
    const r = checkLine(line, i);
    const unit = line.invoiceUnit || line.orderUnit || "";
    if (r.byHand) {
      out.push({
        item: line.item,
        kind: "by hand",
        text: `${line.item}: units differ or there is no delivery note. Check this line by hand.`,
        textDe: `${line.item}: Einheiten passen nicht zusammen oder es gibt keinen Lieferschein. Bitte von Hand prüfen.`,
      });
      return;
    }
    if (r.quantityCents > 0) {
      out.push({
        item: line.item,
        kind: "quantity",
        text: `${line.item}: ${line.billedQty} ${unit} billed, ${line.deliveredQty} ${unit} delivered. ${euro(r.quantityCents)} too much.`,
        textDe: `${line.item}: ${line.billedQty} ${unit} berechnet, laut Lieferschein ${line.deliveredQty} ${unit} geliefert. Differenz ${euro(r.quantityCents)} netto.`,
      });
    }
    if (r.priceCents > 0) {
      out.push({
        item: line.item,
        kind: "price",
        text: `${line.item}: ${euro(Math.round(line.billedPrice * 100))} per ${unit} billed, ${euro(Math.round(line.agreedPrice * 100))} agreed. ${euro(r.priceCents)} too much.`,
        textDe: `${line.item}: ${euro(Math.round(line.billedPrice * 100))} pro ${unit} berechnet, vereinbart waren ${euro(Math.round(line.agreedPrice * 100))}. Differenz ${euro(r.priceCents)} netto.`,
      });
    }
  });
  return out;
}
