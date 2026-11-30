# Pre-PR review

Reviewed: 6adb92dacfa9c8793de3f125d9e1ca26cdd989a9
Date: 2026-11-30
Verdict: PASS
Reviewer: fresh subagent (on e647a95), then author for the wording fixes in the last commit

Branch docs/pro-repo: fuller README (badges, problem, trust, pitch section with slide images, team), new
CONTRIBUTING.md and PR template, slide images in docs/pitch/ and a PDF of the deck. The pipeline now publishes
pitch/ at /pitch/ (copied into the Pages artifact after the check job), and the slop scan reads pitch/ as well as
site/; the empty-site guard is kept. The speaker script pitch/SCRIPT.md and the font licences become public with
the deck. No case, expected value or rule changed. `node checks/all.mjs` passes, 26 of 26.

## Findings
- LOW README badge "26 of 26" was static: removed (fixed).
- LOW README said every answer was worked out by hand; two cases record team decisions: reworded (fixed).
- LOW README overstated what basic-ci checks without BASE_REF: reworded (fixed).
- LOW CONTRIBUTING: going live depends on Pages being on; confirmedBy rule now matches CLAUDE.md (fixed).
- LOW README slide table showed 9 slides for an 8-slide deck: labelled (fixed).
