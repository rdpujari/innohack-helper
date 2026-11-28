# Pre-PR review

Reviewed: a550ea69cc2e3b223361c31f906803b1c45ac407
Date: 2026-11-28
Verdict: PASS
Reviewer: fresh subagent

Branch fix/no-cache: the pages load style.css, app.js and landing.js with ?v=<time>, app.js loads match.js
and demo.js with the same version, and the laptop server sends cache-control: no-store. Checked on the laptop
server and on a plain static server like GitHub Pages: styles load, app.html#sample shows 38,00 EUR, all
modules share one version. `node checks/all.mjs` passes, 26 of 26 cases. No check, case or pipeline changed.

## Findings
- LOW site/app.html:182, site/index.html:243 The dynamic import has no .catch: if a script fails to load, nothing is shown. The old script tag failed just as silently.
- LOW site/app.html:9, site/index.html:9 The HTML pages themselves can be cached by GitHub Pages for up to 10 minutes (max-age=600); they then load the newest scripts and styles.
