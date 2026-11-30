# Pre-PR review

Reviewed: 485aced8fa7094ec476bafd11cab2177595eb037
Date: 2026-11-30
Verdict: PASS
Reviewer: fresh subagents (copy and German audit; read-only review of the full diff against main), findings fixed by the author

Branch site/final-audit: final 360 audit. Impressum names Rohit Pujari only and drops the hackathon line; the
privacy notes cover controller, hosting with legal basis and the DPF transfer basis, email, rights (Art. 15-18,
20, 21, 77) and BayLDA. The two figures link to Destatis and KfW (No. 495, confirmed in the PDF). Copy: no
"laptop version", 38,00 € marked before VAT, one name per result, smoother German, hero fine print. The tool no
longer calls /api/status on github.io. `node checks/all.mjs` passes, 26 of 26.

## Findings

- Fixed: result pills in style.css still said Overcharged / Maths wrong / Check; now match the rules table.
- Fixed: Art. 13(1)(f) transfer safeguard named (GitHub is DPF certified, per its privacy statement).
- Fixed: PITCH.md KfW number (495) and wording.
- Checked: every visible English string has a DE key; no removed key is still used; German pages show no
  English, also after a check runs; external links return 200; no sideways scroll at 320 px.
- Open, the owner's call: the c/o FAU address may not count as an address where legal papers can be served.
