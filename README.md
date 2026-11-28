# Nachgezählt

Check a supplier invoice before you pay it.

A café orders by WhatsApp, the goods arrive with a paper delivery note, and the invoice comes a week later.
Nachgezählt puts the three side by side. Claude reads the documents into lines, you confirm the lines, and a
small set of fixed, tested rules says how much was billed too much and why. It then drafts a German letter
to the supplier (from a fixed template, or written by Claude when an API key is set), which you send yourself.

![The product page](docs/home.jpg)

![The check: lines from the order, the delivery note and the invoice, and the result](docs/check.jpg)

Claude never sets an amount. Every euro on the screen comes from `site/match.js`, and each rule in it has
a test case whose answer the team worked out by hand.

## Quick start

You need [Node.js](https://nodejs.org) 22 or newer.

```
git clone https://github.com/rdpujari/innohack-helper.git
cd innohack-helper
npm install
npm start
```

Open http://localhost:8787/app.html. Upload the three files from one folder in `samples/`, click
**Extract lines**, then **Run check**.

Claude reads through `ANTHROPIC_API_KEY` if it is set (in the environment or in a `.env` file), and otherwise
through the [Claude Code](https://claude.com/claude-code) app you are logged in to. If Claude Code is not found
on its usual path, set `CLAUDE_BIN` to the `claude` program.

To try only the rules, without Claude: open https://rdpujari.github.io/innohack-helper/app.html, load a sample,
change numbers in the table and click **Run check**. That page is static, so **Extract lines** is off there.

## How it works

```
 WhatsApp order    ──┐
 delivery note     ──┼─► Claude reads ──► lines you confirm ──► site/match.js ──► amount + letter
 (text or photo)     │   server/parse.mjs   (editable table)      fixed rules
 invoice (text/XML)──┘
```

For each line, the rules compare three numbers:

- **billed** = invoice quantity × invoice price
- **owed** = delivered quantity (delivery note, at most the billed quantity) × agreed price (order)
- **too much** = billed − owed, split into a quantity part and a price part

Example, the "Dairy delivery" sample on the page: 25 kg butter billed at 6,40 €, 20 kg delivered, 6,10 € agreed.
5 kg × 6,40 € = 32,00 € for butter that never arrived, plus 20 kg × 0,30 € = 6,00 € above the agreed price.
Together that is 38,00 € too much.

A few rules decide what happens at the edges:

- Amounts are exact: quantities are counted in thousandths and prices in ten-thousandths of a euro, and each
  amount is rounded once, to the cent.
- When a line cannot be compared (kilograms against crates, a missing unit, no delivery note), the line is
  marked "check by hand" and gets no overcharge amount.
- Invoice totals are checked too: lines against net, VAT per rate, net + VAT against gross. VAT may differ by
  1 cent per line, because suppliers round VAT on each line.
- Deposit returns and credits are counted as billed.

## Files

```
site/match.js        the rules: one line in, the overcharge out. Everything that decides money is here.
site/app.html|js     the tool: documents, the line table, the result and the letter
site/index.html      the product page
server/parse.mjs     local server: Claude reads documents into lines (no tools, structured output)
cases/cases.json     26 cases, each with the answer worked out by hand and who confirmed it
checks/              runs the cases, catches a changed answer, scans the site for filler, tests itself
samples/             six made-up document sets (order, delivery note text and photo, invoice text and XML)
pitch/               the 2-minute pitch deck (one HTML file) and its spoken script
PITCH.md             the business case, how we know it works, and what it does not do yet
```

## Tests

```
node checks/all.mjs
```

This runs the 26 cases, a check that no confirmed answer changed silently, a scan of the site for leftover
filler, and a self-test of the checks themselves. A Claude Code hook (`.claude/settings.json`) runs the same
checks after every edit. The pipeline (`.github/workflows/pipeline.yml`) publishes the site only when they pass.

The `samples/` folder tests the whole path, Claude included. `samples/README.md` lists the expected result
of each set. All six give that result from the text files, from the delivery-note photo and from the XML invoice.

## What it does not do yet

- It does not connect to WhatsApp or email. You paste or upload the documents.
- It does not read a ZUGFeRD PDF. Upload its XML, or paste the invoice text.
- It checks that the VAT adds up. It does not check which VAT rate applies to an item.
- It does not convert units. Kilograms against crates go to "check by hand".
- Claude reads on your laptop. A hosted version would need a data processing agreement, because
  invoices hold business data.
- No restaurant has confirmed a case yet. The team worked out every answer by hand.

More in `PITCH.md`.

## Credits

Built by Team Parkour (Prem, Kushal, Jibin and Rohit) at #INNOHACK, ZOLLHOF Nuremberg, November 2026, on the anti-slop starter kit (its guide is in
`docs/STARTER_KIT.md`). Fonts: Inter, JetBrains Mono, Newsreader, Unbounded and Anton (SIL Open Font License). MIT licence, see `LICENSE`.
