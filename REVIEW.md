# Pre-PR review

Reviewed: e9be18ae58f6c8ecf22a3b3495f85cefbe82f26d
Date: 2026-11-30
Verdict: PASS
Reviewer: author (copy, CSS and screenshots on the product page; no code, case or rule touched)

Branch site/sell: the four steps get a short title and one short line each, in the pattern of large finance
product pages (Stripe Invoicing, Ramp). The band says "Works with". The screenshot is captured at 2x, cropped
to the lines and the result, and set on a blue brand backdrop; phones get the result card alone through
picture/source. Shorter trust intro and caption. `node checks/all.mjs` passes, 26 of 26.

## Findings

- Step 1 says the papers are added and read without naming the laptop version. Accepted: the FAQ "Where do my
  documents go?" and the tool page note ("Reading papers works in the laptop version") still state it, and the
  first pre-PR review of PR #22 rated a missing qualifier here as non-blocking for the same reason.
- "Invoice text from PDFs" and "ZUGFeRD (XML)" stay within what the reader handles (pasted PDF text, XML).
- Checked at 1440 px and at 390 px with DPR 2: desktop shows check.jpg (2184 x 998) sharp; the phone picks
  check-phone.jpg (1112 x 474) and its text is readable. The scroll scene still uses data-step only, so the new
  step text does not affect landing.js.
