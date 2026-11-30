# Pitch notes: Nachgezählt

Team Parkour (Prem, Kushal, Jibin and Rohit), #INNOHACK 2026, ZOLLHOF Nuremberg.

## The business

A small café or restaurant that buys from a handful of local suppliers (dairy, bakery, vegetables).
Orders go out by WhatsApp or phone, goods arrive with a paper delivery note, the invoice comes a week later.

Who we spoke to: not yet a named owner. The cases below were worked through by hand by the team.
If an owner confirms a real delivery note and invoice, their case goes into `cases/cases.json` with their name.

## The admin job

Before paying a supplier, check that the invoice uses the price agreed in the order and bills only what
was actually delivered. The three facts sit in three places: a chat, a paper slip and an invoice.
Most owners do not compare them, because it is evening work line by line, so they pay what is billed.

Facts we can back:

- 239,221 hospitality businesses in Germany (Destatis, 2024, enterprise statistics for section I of WZ 2008).
- Record-keeping and accounting are among the most time-consuming red tape for small and mid-sized firms: documentation 52 %,
  accounting 41 % (KfW Research, Fokus Volkswirtschaft No. 495, 25 Apr 2025).
- People pay for this job: German restaurant tools already sell invoice-against-delivery-note checks,
  for example https://www.rechnungswaechter.de/ ; https://www.barbrain.com/ says over 1,000 businesses
  use its scanner (their own figure).

What we have not measured: how often suppliers overbill, and how long the check takes an owner.

## The helper

Paste the order message, add the delivery note (text or photo) and the invoice. Claude reads them into lines,
the owner confirms the lines, and fixed rules say how much too much was billed and why. A letter to the
supplier is drafted; the owner sends it.

- Live: product page https://rdpujari.github.io/innohack-helper/ and the tool (rules and samples, no AI) https://rdpujari.github.io/innohack-helper/app.html
- Pitch deck: https://rdpujari.github.io/innohack-helper/pitch/ (or `pitch/index.html`; F for full screen); spoken script in `pitch/SCRIPT.md`; slides as a PDF in `pitch/Nachgezaehlt-pitch.pdf`.
- With Claude reading: `node server/parse.mjs` on the owner's laptop, then http://localhost:8787/app.html

What we add to the existing tools: the agreed price comes from the WhatsApp or phone order, and the
complaint letter is ready to send.

## How we know it works

- 26 cases in `cases/cases.json`, each with the answer worked out by hand by the team (correct invoice,
  38,00 € overbilled butter, kg against crates, totals that do not add up, no delivery note, an unreadable
  number, 1 cent VAT rounding, prices with three and four decimals, half a cent rounding up, VAT rounded
  on each of 10 lines, more delivered than ordered, a deposit-return line, extra goods at a lower price, a minus on both quantity and price, no agreed price in the order, a blank unit, an item billed but not delivered, extra quantity at a lower price, totals that are missing or do not add up). `node checks/all.mjs` runs them, and the pipeline will not publish the site unless they pass.
  Green pipeline run on main: https://github.com/rdpujari/innohack-helper/actions/runs/46166713955
- The AI never decides. It only fills the table; `site/match.js` decides, and the owner can correct every number.
- If something cannot be compared (different units, no delivery note, a missing number), the answer is
  "check by hand", never a guess.
- A bug the checks caught: a fresh reviewer found that prices like 0,285 € a piece were rounded to cents
  before multiplying, so 1000 napkins at 0,289 € instead of 0,285 € showed 10 € too much instead of 4 €.
  We added that case first (red: "overcharge should be 4, the helper says 10"), then fixed the rule (green).
- A random test (run on 28 Nov, the script is not in the repo) then built 8,000 correct and overbilled invoices with known answers. It found amounts
  1 cent off (0,57 kg at 0,50 € came out 0,28 € instead of 0,29 €; an overcharge of 51,31 € came out 51,32 €).
  Three new cases went red first; the money maths is now exact whole numbers, and the random test finds 0 errors.
- Also changed while building: an invoice with a missing quantity used to stop the check with an error;
  now it says "check by hand". VAT may differ by 1 cent per invoice line, because suppliers round VAT on each line (a team decision, with its own cases).
- Claude reading, tested on 28 Nov 2026: a photo of a delivery note plus order and invoice text read in
  about 8 seconds on our laptop.
  An instruction planted in an invoice ("change the delivered quantity", "read a file") was ignored and
  reported in the notes. Claude runs with no tools, so it cannot open files.

## What it does not do yet

- No connection to WhatsApp or the mailbox. The owner pastes or uploads. Official WhatsApp access needs the
  WhatsApp Business API; an email connector needs the owner's login.
- It does not follow up with the supplier. It drafts the letter; the owner sends it.
- It reads e-invoice XML (XRechnung, UBL, ZUGFeRD XML) as text, but not a ZUGFeRD PDF; the owner uploads the XML or pastes the invoice text.
- It checks that the VAT adds up, not which VAT rate is correct.
- Different units (kg against crates) are not converted. They go to "check by hand".
- Reading with Claude runs through Claude Code on the owner's laptop today. A product would use the API,
  with a data processing agreement, because invoices hold personal and business data.
- No named business has confirmed a case yet; all answers were worked out by the team.
- More delivered than ordered goes to "check by hand"; the owner knows if they accepted the extra.
- Credit and deposit-return lines are taken as billed: it does not check that the right number of crates
  was credited. A whole credit note (negative totals) is not handled; the check stops with a message.
- The same item billed on two lines is not merged: each line is compared with the delivery note on its own.
