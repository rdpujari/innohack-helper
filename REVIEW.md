# Pre-PR review

Reviewed: 7b11f5f4bead64887f7465e1cee35d238952981a
Date: 2026-11-30
Verdict: PASS
Reviewer: fresh subagent (one round, on 634f4c6), then author for the fixes in the last commit

Branch site/try-it: the screenshot section on the product page is replaced by "Try it on this invoice". The
visitor changes the billed kilos and price of the butter line in the dairy sample, and site/try.js runs
match.js check() and findings() on it, with the invoice totals worked out from the edited lines. The sample
result is in the HTML and the inputs stay disabled without JS. The four results are compact columns, the
footer has no source link, and the nav reads How it works, Try it, What it catches, FAQ. No case, expected
value or rule changed. `node checks/all.mjs` passes, 26 of 26.

## Findings

- Round 1 (FAIL, fixed in 7b11f5f): try.js worked out line nets in floating point while match.js rounds half
  a cent up with exact maths, so some decimal kilos gave a false "totals do not add up" (e.g. 20,5 kg at
  5,81 €). Totals now use checkLine().billedNetCents and kilos are whole numbers; a sweep of all
  990,100 combinations of 0 to 99 kg and 0,00 to 99,00 € gives no finding other than quantity or price.
- Also fixed in 7b11f5f: a heading per status (not "Billed too much" for every non-ok result); inputs are
  enabled only after the first run succeeds, and a missing sample throws before that; strict number formats
  (no "0x10" or "1e1"); the stepper clamps a typed 150 to 99 before stepping; only the amount is aria-live;
  "Yours to check" names no delivery note again; the ok text says nothing is billed too much, which also
  holds when the bill is under what is owed.
- Checked by the author after the fixes, in headless Edge: default 38,00 €, typed 150 then minus gives 98,
  "20,5" and "0x10" show the input hint, 15 kg at 6,10 € shows nothing to claim back.
