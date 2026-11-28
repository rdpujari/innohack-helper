# Sample documents for testing

Made-up dairy supplier (Molkerei Musterhof). Each folder has the three documents:
- `bestellung.txt`: your WhatsApp order: paste into **Your order**
- `lieferschein.txt`: the delivery note: paste into **Delivery note**, or upload `lieferschein.jpg` as the photo
- `rechnung.txt`: the invoice: paste into **Invoice**
- `rechnung.xml`: the same invoice as an e-invoice (XRechnung, UBL 2.1): upload it in the **Invoice** card instead of the text

Every card has an upload button: `.txt` and `.xml` files go into the box as text; a photo of the delivery note is read as an image.

Then click **Extract lines**, review the lines, and click **Run check** (laptop only: `node server/parse.mjs`, then http://localhost:8787/app.html).

| Folder | What is wrong | Expected result |
|---|---|---|
| `01-alles-korrekt` | Everything correct | **Invoice matches** |
| `02-zu-wenig-geliefert` | Butter: 18 kg delivered, 20 kg billed | **12,20 € too much** |
| `03-preis-zu-hoch` | Butter billed at 6,50 € instead of 6,10 € | **8,00 € too much** |
| `04-nicht-geliefert` | Quark billed but not on the delivery note | **24,00 € too much** |
| `05-summe-falsch` | Lines correct, but the total (Brutto) is 1,00 € too high | **invoice maths wrong** |
| `06-alles-zusammen` | Short delivery, higher price and an item not delivered | **49,10 € too much** |
