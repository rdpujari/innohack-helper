# Pre-PR review

Reviewed: 5197debf81f3abe16d46dbfeaf886661eedd47b7
Date: 2026-11-30
Verdict: PASS
Reviewer: fresh subagent (read-only review of the full diff against main), findings fixed by the author

Branch site/try-breakdown: "Try it on this invoice" shows Ordered, Delivered and Billed side by side, four
one-click examples, and a two-part bar (quantity and price overcharge from check()). Trust copy and the hero
line reworded, German entries updated. No sideways scroll on phones (390, 360, 320 px, EN and DE).
`node checks/all.mjs` passes, 26 of 26.

## Findings

- Fixed: "The same papers always give the same result" was too strong (the reading step is not fixed);
  now "The same lines".
- Fixed: "It gets no amount" was false for a line with no agreed price (extra quantity still counts); removed.
- Fixed: "worked out by hand" did not fit the two VAT cases that are team decisions; now "the team confirmed".
- Fixed: the whole result card is aria-live, so the breakdown is announced, not only the amount.
- Checked: bar parts never below 0 and always sum to the overcharge, 1.000.000 kilo/price combinations.
- Checked: presets match typed values ("6,4" = "6,40"); static EN and DE match the JS output, no flash.
