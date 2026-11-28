# Pre-PR review

Reviewed: dac155de6c00ac34c1e6945cb95ce49891490621
Date: 2026-11-28
Verdict: PASS
Reviewer: fresh subagent

Branch feature/upload-files: every document card has an upload. A .txt or .xml file goes into the box as text;
a delivery-note photo (PNG, JPEG, WebP, GIF) is read as an image. The reader maps e-invoice unit codes KGM, GRM,
LTR, H87, C62 and copies other codes as given. samples/ holds six made-up document sets (text, XRechnung XML,
photo) with expected results. Two fresh reviews: bcb5376 PASS (one MEDIUM, fixed in dac155d: a rejected file left
a false out-of-date note), dac155d PASS. Real extraction: 6 of 6 XML invoices, 12 of 12 text and photo runs, and
a browser upload of order, photo and XML all give the expected result. `node checks/all.mjs` passes, 26 of 26.

## Findings
- LOW site/app.js:213 The order card's rejection message names .xml, but its file picker offers only .txt.
- LOW site/app.js:218 `await file.text()` has no catch; a failed read leaves the earlier out-of-date state (pre-existing kind of path, rare).
- LOW server/parse.mjs:69 "Its price per unit" now follows the sentence about other unit codes; it still means the e-invoice.
- LOW site/app.js Two quick uploads on one card could finish out of order (under 1 MB, not practical).
