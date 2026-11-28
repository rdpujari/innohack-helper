# Pre-PR review

Reviewed: 8e8ed1eb78c6e77b8f90f6f21e7a5332128885de
Date: 2026-11-28
Verdict: PASS
Reviewer: fresh subagent (at 0c72fd4); its findings fixed in 8e8ed1e and checked by the author

Branch site/editorial: the 2-minute pitch deck (pitch/) and a new product page (site/index.html with its own
home.css; app.html and style.css unchanged). The fresh review checked every number, the e-invoice timeline,
links, fonts and the deck logic, and found no HIGH. Fixed from its MEDIUMs: the deck opens with a question
instead of an unbacked claim; "26 tested rules" now reads "26 test cases"; the case tiles show the real outcome
of each case in cases.json; the letter types once per visit to its slide; "every one gets this invoice" is gone.
Fixed LOWs: hash clamped, dead code removed, overlapping counter animations cancelled, null check in
landing.js, OFL licence texts added. `node checks/all.mjs` passes, 26 of 26.

## Findings
- None open.
