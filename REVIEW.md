# Pre-PR review

Reviewed: d1087bb5a81955d67741c84060410cafc6426684
Date: 2026-11-28
Verdict: PASS
Reviewer: fresh subagent

Full review at 9e215e5: one HIGH (no case for the status order "invoice maths wrong" before
"check by hand"). Fixed in d1087bb with a case confirmed by Rohit. A second fresh review of
9e215e5..d1087bb found no HIGH. Both runs of `node checks/all.mjs` (with and without
`BASELINE_REF=origin/main`) pass: 26 of 26 cases, goalposts clean, slop scan 0.
A mutation run removing each rule in site/match.js in turn fails at least one case for every rule
except the sign handling of VAT on a rate whose net total is below 0 (LOW below).

## Findings
- LOW site/match.js:70 A quantity of 0 needs no unit for ordered and billed quantities too; the confirmed case covers delivered 0 only. Every probe with a 0 still counted the full overcharge or went to check by hand.
- LOW site/match.js:78 More delivered than ordered returns early, so the price and the quantity billed beyond delivery are not checked on that line. Documented in PITCH.md; the line goes to check by hand.
- LOW site/match.js:117 No case covers the sign of VAT rounding for a rate whose net total is below 0; the 1 cent per line allowance hides the difference.
- LOW site/match.js:53 A line that was ordered and delivered but not billed turns the invoice maths check off (follows the confirmed "billed quantity missing" case).
- LOW site/match.js:121 The net total must match the lines exactly; a supplier who rounds once on the whole net gets "maths wrong". No case.
- LOW site/app.js:131 The VAT input check only catches a rate of 1 or more; 0.7 passes and the invoice maths then flags it.
- LOW site/app.js:253 The "motion" class is added before code that could throw if #stage were missing; it is present today.
- LOW site/style.css:308 Sections not yet scrolled into view print faded.
- LOW site/index.html:136 and PITCH.md: the case count "26" is typed by hand and is not checked against cases/cases.json.
- LOW site/index.html:137 "the AI only reads": with an API key on the owner's laptop it can also draft the letter, which the result step says.
- LOW server/parse.mjs:179 Document text goes into the letter prompt with no "treat as data" line; Claude runs with no tools and the owner reads the letter.
- LOW server/parse.mjs:246 Upstream API 400 messages are passed to the browser as they are; they hold no local paths or secrets.
- LOW PITCH.md: external figures (Destatis, KfW, barbrain), the 8,000-invoice random test and the 8 second reading time cannot be checked from the repo; the random test script is not in the repo, which PITCH.md says.
