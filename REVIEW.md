# Pre-PR review

Reviewed: 8ffbacb997b8dd8200268a663c32a50acaa222fc
Date: 2026-11-30
Verdict: PASS
Reviewer: fresh subagent (read-only review of the full diff against main)

Branch site/pilot-mail: the pilot "Write to us" email goes to rohit.pujari@fau.de only, with subject and body
filled in (English; German through data-href-de, swapped in i18n.js setLink). The extra "Or email" line and the
second address are gone (index.html, impressum.html). The try-it findings drop the repeated "Butter: " prefix;
the static HTML and its German entries match what try.js produces. `node checks/all.mjs` passes, 26 of 26.

## Findings

- Language swap: setLink runs on load and on every switch; the English href is kept in data-href-en before
  any swap, so EN, DE and EN again give the right email (also tested headless).
- Mailto: &amp; in the attribute, CRLF as %0D%0A, umlauts UTF-8 encoded; valid under RFC 6068.
- Removing the "and" entry breaks no other text; nothing still uses .mail, "Or email" or the second address.
- Static German findings match match.js textDe character for character, so nothing flashes on load.
