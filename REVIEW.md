# Pre-PR review

Reviewed: 7d19e8dd730b0bb422b6ed02c0d3d42c4744b94d
Date: 2026-11-28
Verdict: PASS
Reviewer: fresh subagent

Branch docs/readme: a project README (quick start, how it works, files, tests, limits), the starter kit's
guide moved to docs/STARTER_KIT.md, screenshots in docs/, package.json name and `npm start`, and one PITCH.md
line (e-invoice XML is read now). The fresh review at 1a77d18 checked every README claim against the code:
quick start runs as written, links resolve, the 38,00 EUR example and the rules match site/match.js, 26 cases.
Its MED (the example named the wrong sample) and three LOWs (owed capped at the billed quantity, CLAUDE_BIN,
letter from a template without a key, unused screenshot) are fixed in 7d19e8d. Docs only; no code changed.
`node checks/all.mjs` passes, 26 of 26.

## Findings
- LOW README.md The claim that all six samples pass from text, photo and XML rests on the extraction runs of 28 Nov, not on this review.
