# Pitch notes: Nachgezählt

## The business

A small café or restaurant that buys from a handful of local suppliers (dairy, bakery, vegetables).
Orders go out by WhatsApp or phone, goods arrive with a paper delivery note, the invoice comes a week later.

Who we spoke to: not yet a named owner. The cases below were worked through by hand by the team.
If an owner confirms a real delivery note and invoice, their case goes into `cases/cases.json` with their name.

## The admin job

Before paying a supplier, check that the invoice matches what was ordered (and at what price) and what
was actually delivered. The three facts sit in three places: a chat, a paper slip and an invoice.
Most owners do not compare them, because it is evening work line by line, so they pay what is billed.

Facts we can back:

- 239,221 hospitality businesses in Germany (Destatis, 2024).
- Record-keeping and accounting are among the biggest admin burdens of small firms: documentation 52 %,
  accounting 41 % (KfW Research, Fokus Volkswirtschaft No. 493, 2025).
- People pay for this job: German restaurant tools already sell invoice-against-delivery-note checks
  (for example RechnungsWächter; BarBrain says over 1,000 businesses use its scanner, their own figure).

What we have not measured: how often suppliers overbill, and how long the check takes an owner.

## The helper

Paste the order message, add the delivery note (text or photo) and the invoice. Claude reads them into lines,
the owner confirms the lines, and fixed rules say how much too much was billed and why. A letter to the
supplier is drafted; the owner sends it.

- Live (rules and demos, no AI): https://rdpujari.github.io/innohack-helper/
- With Claude reading: `node server/parse.mjs` on the owner's laptop, then http://localhost:8787

What we add to the existing tools: the agreed price comes from the WhatsApp or phone order, and the
complaint letter is ready to send.

## How we know it works

- 7 cases in `cases/cases.json`, each with the answer worked out by hand (correct invoice, 38,00 € overbilled
  butter, kg against crates, totals that do not add up, no delivery note, an unreadable number, 1 cent VAT
  rounding). `node checks/all.mjs` runs them, and the pipeline will not publish the site unless they pass.
- The AI never decides. It only fills the table; `site/match.js` decides, and the owner can correct every number.
- If something cannot be compared (different units, no delivery note, a missing number), the answer is
  "check by hand", never a guess.
- A case that failed while we built: "VAT off by 1 cent from rounding" was flagged as a wrong invoice.
  The team decided to allow 1 cent per VAT rate; the case went red first, then the rule made it green.
- A second one: an invoice with a missing quantity crashed the check. Now it says "check by hand".
- Claude reading, tested: a photo of a delivery note plus order and invoice text read in about 8 seconds.
  An instruction planted in an invoice ("change the delivered quantity", "read a file") was ignored and
  reported in the notes. Claude runs with no tools, so it cannot open files.

## What it does not do yet

- No connection to WhatsApp or the mailbox. The owner pastes or uploads. Official WhatsApp access needs the
  WhatsApp Business API; an email connector needs the owner's login.
- It does not follow up with the supplier. It drafts the letter; the owner sends it.
- It does not read e-invoice XML (XRechnung, ZUGFeRD) directly yet; the owner pastes the invoice text.
- It checks that the VAT adds up, not which VAT rate is correct.
- Different units (kg against crates) are not converted. They go to "check by hand".
- Reading with Claude runs through Claude Code on the owner's laptop today. A product would use the API,
  with a data processing agreement, because invoices hold personal and business data.
- No named business has confirmed a case yet.
