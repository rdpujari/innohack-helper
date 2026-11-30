# Pre-PR review

Reviewed: f5cd08aaaf476ad4713d37af84091ccc76e96947
Date: 2026-11-30
Verdict: PASS
Reviewer: author (README, images, logo and issue templates; no code, case or rule touched)

Branch docs/readme-pro: README with the tally logo, badges in the site colours, a 2x product image with the
current nav, the live check mentioned under "What it does", current font credits and project layout (try.js,
landing.js, logo), "chat apps" instead of WhatsApp in the limits, and a team block with Rohit Pujari's photo
(220 px) and name (h2) above Prem Sangle, Kushal Chandani and Jibin (80 px). Two issue templates (wrong
result, idea) and a 1280 x 640 social preview image for the repo settings. `node checks/all.mjs` passes,
26 of 26.

## Findings

- Checked GitHub's own rendering of the branch README: the photo keeps width 220, the name renders as a
  heading, the teammates' table renders below it.
- Prose edited only (humanizer pass on all 13 sections); commands, paths, link targets and numbers unchanged;
  the "does not do yet" list and "No restaurant has confirmed a case yet" stay.
- Font credits match site/fonts and pitch/fonts (Inter, Unbounded, Newsreader; Anton and JetBrains Mono in the
  pitch deck only).
