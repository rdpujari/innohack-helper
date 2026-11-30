# Pre-PR review

Reviewed: d6ede3fa494e790dc07dcfc4a6dcab9eeec1a2d8
Date: 2026-11-30
Verdict: PASS
Reviewer: fresh subagent (one round, on 48b4676), then author for the fixes in the last commit

Branch site/polish: plain copy on the product page and the tool page (AI is named only in the FAQ answer on
where documents go and on the laptop-only letter button), the order source made generic (chat, email or a
phone note), a real screenshot of a check (site/img/check.jpg), the four results as rows, a short footer, a
smaller mobile hero and a tally-of-five logo. The tool page (app.html, style.css) is restyled to match: findings
carry their kind, the letter card is hidden when there is nothing to dispute, and app.html#rules opens the rule
table. The laptop server serves .jpg. README points to site/img/check.jpg; docs/check.jpg is removed. No case,
expected value or rule changed. `node checks/all.mjs` passes, 26 of 26.

## Findings

- Round 1 (FAIL, fixed in d6ede3f): the FAQ said only photos and files go to the reading service and that it
  only reads; pasted text and, for the letter button, the findings, supplier and invoice number are sent too.
  FAQ rewritten, button renamed to "Rewrite with AI". "Every line ends in one of four places" was wrong (the
  totals result is per invoice, a line can be both overcharged and by hand); now "Every check ends in one of
  four results", with matching lines under counted as billed.
- Also fixed in d6ede3f: step 1 says the laptop version reads the papers; "ZUGFeRD (XML)", since a ZUGFeRD PDF
  is not read; a click on a #rules link opens the rules when the address already ends in #rules; step titles end
  with a full stop for screen readers; unused .btn.dark removed.
- Checked by the author after the fixes, on a static server without the API (as on GitHub Pages): public-demo
  note and disabled Read button, sample result, wrong totals (sum marker and letter), all correct (letter
  hidden), vegetables then dairy (letter hidden, then shown), tool page at 390 px.
- Accepted: "800,000 €" and "239,221" use English digit grouping on an English page next to German prices such
  as "6,40 €"; the team chose this format.
