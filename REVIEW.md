# Pre-PR review

Reviewed: 0b8e5f96d3431c4c7a2e0231cf73832742934504
Date: 2026-11-30
Verdict: PASS
Reviewer: fresh review subagent (full diff against origin/main), findings fixed by the author

Branch feature/price-memory: price memory per supplier, item and unit, kept only in the browser after an
explicit click. The review found no blocker and 13 findings. All are fixed in 0b8e5f9: the memory is not used
for an item never ordered, for an item with an agreed price on another line, or where units differ; 0 € is
never remembered (3 new cases decided by Rohit); tick boxes point at the right line; loading, removing or
deleting prices updates the lines; a cleared remembered price stays cleared; remembered fields have a title
and aria-describedby; the privacy note covers loading a file; names in the memory table are not translated.
Tested end to end in Edge, EN and DE, desktop and 390 px. `node checks/all.mjs` passes, 40 of 40 cases.
