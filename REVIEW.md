# Pre-PR review

Reviewed: dbe5fbdfe704859642c8aa6d0b753efe52d5ca79
Date: 2026-12-01
Verdict: PASS
Reviewer: author (Prem Sangle)

The dispute letter can now be sent by email (mailto, subject with the invoice number), shared on WhatsApp
(wa.me link), or downloaded as a PDF made in the browser (new letterpdf.js, no library). Copy stays and
shows "Copied". All buttons use the letter as edited in the box; nothing is sent automatically.
No case, rule, check or pipeline changed. `node checks/all.mjs` passes.

## Findings

- Checked in EN and DE on desktop and at 320 and 390 px. The PDF opens and shows ä, ß and € correctly.
- Buttons start neutral; the one clicked last is shown in blue. The note under the letter now says that
  the text in the box is what gets sent and nothing goes out until the owner presses send.