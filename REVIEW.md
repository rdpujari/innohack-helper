# Pre-PR review

Reviewed: 62a7691a95df11c12e9f3e28036b2415a880cdc5
Date: 2026-11-30
Verdict: PASS
Reviewer: fresh subagents (three rounds: on 31da658, on aa15614, on aebf129), then author for the fixes in the last commit

Branch site/redesign: a new product page (site/index.html, home.css, landing.js) in a paper look with a
scroll scene that joins the order, the delivery note and the invoice. Every number, row and the German letter
in the scene come from match.js run on the dairy sample in demo.js. Scroll mode runs only on wide and tall
screens without reduced motion; otherwise, without JS or after an error, the scene is a plain section. The tool
page (app.html, style.css) takes the same look. The laptop server can read through an `ant auth login` profile
(ANTHROPIC_PROFILE in .env) as well as an API key. Unbounded font added with its licence; JetBrains Mono
removed from site/. README screenshots replaced. No case, expected value or rule changed.
`node checks/all.mjs` passes, 26 of 26.

## Findings

- Round 1 (FAIL, fixed in aa15614): scroll scene clipped between 980 and 1080 px; no fallback without JS;
  invisible focus ring on blue and dark sections; hero order and invoice did not match the sample; public-demo
  note missing; wording and contrast details.
- Round 2 (PASS, fixed in 93938e6): rules and sample loaded without the page version; board could show after
  a layout error; delivery note details; "It reads" band; stale "26 of 26"; e-invoice exemption.
- Round 3 (PASS, fixed in 62a7691): a missing or expired ant sign-in surfaced the raw SDK message (with a local
  path) as a 500; now 401 with our message, raw message only in the server console (tested with a profile name
  that does not exist). .woff served as font/woff. Scene stays plain after a failure on window changes.
  Unused JetBrains Mono removed.
- Accepted: the footer link to pitch/ works on the live site only (the pipeline copies pitch/ there); the laptop
  server serves site/ alone.
