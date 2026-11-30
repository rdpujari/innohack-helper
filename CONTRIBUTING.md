# Contributing

Thanks for helping with Nachgezählt. The tool tells a café owner how much money to claim back from a supplier,
so a wrong answer costs real money. A change is done when the checks pass, not when it looks finished.

## Set up

You need [Node.js](https://nodejs.org) 22 or newer, and [Claude Code](https://claude.com/claude-code) for the
review step and for reading documents without an API key.

```
git clone https://github.com/rdpujari/innohack-helper.git
cd innohack-helper
npm install
npm start          # http://localhost:8787/app.html
```

## Make a change

1. Start from an up-to-date `main` and make a branch:

   ```
   git switch main && git pull
   git switch -c fix/short-name
   ```

2. Make the change and commit it.
3. Run the checks. They must end with `RESULT: all checks passed`:

   ```
   node checks/all.mjs
   ```

4. Run the review in Claude Code with `/pre-pr-review`. A fresh reviewer reads the diff and writes `REVIEW.md`.
   Commit `REVIEW.md` on its own, as the last commit. If you change anything after it, run the review again.
5. Run the repository checks, then push and open a pull request:

   ```
   BASE_REF=origin/main node tools/basic-ci.mjs
   git push -u origin fix/short-name
   gh pr create
   ```

6. Wait for every check on the pull request to go green, then merge. With GitHub Pages switched on, every merge to `main` that
   passes the checks goes live: the product page, the tool and the pitch deck.

## Change a business rule

A rule decides money, so it starts with a case, not with code:

1. Add the case to `cases/cases.json`, with the answer a person in the business confirmed and their name in
   `confirmedBy`.
2. Run `node checks/all.mjs` and watch the new case fail.
3. Change `site/match.js` until every case passes.

## What you must not do

- Change an `expected` value or delete a case to make a check pass. If a case looks wrong, ask the person
  who confirmed it.
- Edit `cases/retired.json` or a `confirmedBy` entry yourself. Those record what a person in the business agreed
  to. Ask that person to make the change.
- Invent prices, rates, rules or `confirmedBy` entries.
- Weaken or remove a check, the hook or the pipeline to get to green.
- Leave filler in `site/` or `pitch/`: unfinished markers, sample text, or promises of features that are not there.
- Commit secrets. API keys go in `.env`, which git ignores.

The same rules, written for Claude Code, are in [`CLAUDE.md`](CLAUDE.md).

## The pitch deck

Open `pitch/index.html` in a browser. Arrows, space or a click move on; F is full screen, N the speaker notes,
T the timer and R starts again. When you change the notes, change `pitch/SCRIPT.md` to match. When you change a
slide, render it again into `docs/pitch/` and `pitch/Nachgezaehlt-pitch.pdf`.
