# Pre-PR review

Reviewed: 8cf64b5f2a6c4edd428d6849edca32637a3a2354
Date: 2026-11-28
Verdict: PASS
Reviewer: fresh subagent (at 90c5c97); its two LOW wording fixes checked by the author

Branch docs/readme-wording: README prose made plainer (humanizer pass). The fresh review at 90c5c97 checked
the reworded facts against site/match.js and cases/cases.json and found nothing false. Its two LOWs are fixed in
8cf64b5: "Claude only reads" clashed with the Claude-written letter (now "Claude never sets an
amount"), and "no amount" now reads "no overcharge amount". Docs only. `node checks/all.mjs` passes, 26 of 26.

## Findings
- LOW README.md:14 Two VAT rounding cases record a team decision rather than an answer worked out by hand.
