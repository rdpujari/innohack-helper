# Pre-PR review

Reviewed: 985bbc0c9376e7991f873bb9b47be43571759650
Date: 2026-11-30
Verdict: PASS
Reviewer: author (HTML, CSS and copy only; no JS, case or rule touched)

Branch site/pilot-impressum: the closing section of the product page becomes the pilot offer (five cafés in
Nuremberg, three months, free) with a mailto link to rohit.pujari@fau.de. New page site/impressum.html with the
§ 5 DDG details (Rohit Pujari, c/o FAU, Schlossplatz 4, 91054 Erlangen) and a short privacy section. Footer
links to it from index.html and app.html. `node checks/all.mjs` passes, 26 of 26.

## Findings

- Privacy claims checked against the code: no cookies, no localStorage, no third-party requests; fonts are
  local. On the static site app.js only calls /api/status (same origin, no data); reading and "Rewrite with
  AI" stay off because status.ai and status.letter are not true.
- FAU address confirmed from FAU's own imprint pages. The user chose it for now; it should be replaced by an
  address where legal post reaches Rohit before the pilot is promoted.
- Screenshots at 1440 and 390 px: pilot section, buttons and footer fit; legal page hyphens fixed (tnum off).
