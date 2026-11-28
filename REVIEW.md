# Pre-PR review

Reviewed: eda99ffae6af89935db0b811c6104ce63ccf203c
Date: 2026-11-28
Verdict: PASS
Reviewer: fresh subagent

Branch feature/new-check: "New check: clear everything" next to the samples and "Check another invoice" below the
letter clear all documents, uploads, lines, totals, supplier, notes and result without reloading the page. Both
buttons are locked while Claude reads. A letter draft that arrives after a new invoice was loaded is dropped.
Reviews: cdc74f5 PASS (one MEDIUM, the late draft, fixed in eda99ff), eda99ff PASS. Tested with real extraction:
sample, then two uploaded document sets in a row without reload give 38,00, 12,20 and 8,00 EUR.
`node checks/all.mjs` passes, 26 of 26 cases.

## Findings
- LOW site/app.js:305 A draft in flight still replaces the letter if the owner edits lines and runs the check again on the same invoice (pre-existing).
- LOW site/app.js:73 clearAll relies on setLines to hide the result and on loadDemo to reset the out-of-date state.
