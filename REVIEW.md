# Pre-PR review

Reviewed: 4e03a2120aecdb2a951f60ac6a7d9873c238c31f
Date: 2026-12-01
Verdict: PASS
Reviewer: author (Prem Sangle)

"How the check decides" overflowed on phones (table about 530 px wide on a 320-414 px screen).
On screens up to 640 px each rule is now shown as one block: situation, what Nachgezählt does, result.
CSS only; the column headings stay available to screen readers. No case, rule, check or pipeline changed.
`node checks/all.mjs` passes.

## Findings

- Checked at 320, 360, 390, 414 and 768 px, in EN and DE: the table fits the card and no page is wider than the screen.