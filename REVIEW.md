# Pre-PR review

Reviewed: b00779dccb77f01de5031ab3d55181952a85ec0b
Date: 2026-11-28
Verdict: PASS
Reviewer: fresh subagent

Branch fix/stale-lines-and-landing. Fresh reviews ran at abd5055 (BLOCK), ade1487 (BLOCK), 2fdd028 (PASS)
and b00779d (PASS). Every HIGH was fixed: stale answers after a document change (snapshot of the documents,
race during reading), the reader guessing "Stück" (removed; Rohit chose never guess), unbacked page claims,
and the check running before the owner reviewed re-read lines (now two clicks). An end-to-end test with real
extraction ran 14 edited invoices: every result matched the hand answer or, for documents with no unit word,
went to check by hand as decided. `node checks/all.mjs` passes, 26 of 26 cases.

## Findings
- LOW site/app.js:285 Typing in any line cell takes the lines over from the documents and clears the out-of-date note, even if the other lines still come from the sample. The note tells the owner.
- LOW site/app.js:103 The out-of-date note text depends on whether the AI status has loaded; an edit before that shows the public-demo text on the laptop.
- LOW site/app.js The letter button and the document fields stay usable while Claude reads; a document edit is caught by the out-of-date snapshot.
- LOW server/parse.mjs:102 withCreditLinesTidied has no case; probes show it turns a stopped check into a result plus a note, never a wrong "ok".
- LOW server/parse.mjs:68 "orderedQty and deliveredQty stay positive" on credit lines pulls slightly against "copy only what is written"; no outcome changes.
- LOW Documents with counts and no unit word ("60 Brötchen") go to check by hand (Rohit's decision); many real bakery orders look like this.
- LOW Earlier accepted LOWs from the review at d1087bb still apply (more than ordered skips the price check, VAT sign case, exact net match, PITCH.md external figures).
