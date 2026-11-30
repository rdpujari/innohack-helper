// Language switch: EN | DE in the header of every page. English is what the pages are written in and the
// default. German comes from the table below, so the HTML and the other scripts stay as they are.
// The choice lives in the address (?lang=de), so it carries over to the other pages through the links and
// nothing is stored in the browser. Text the scripts add later (results, findings, notes) is translated as it
// appears. A finding carries its German text from the rules (match.js textDe) in data-de.
// Parts marked lang="de" are German documents and letters: they stay as they are in both languages.

const DE = {
  // Product page (index.html)
  "Nachgezählt: pay suppliers only for what arrived": "Nachgezählt: Zahlen Sie Lieferanten nur, was angekommen ist",
  "Skip to the content": "Zum Inhalt springen",
  "Language": "Sprache",
  "Page": "Seite",
  "Footer": "Fußzeile",
  "How it works": "So funktioniert's",
  "Try it": "Ausprobieren",
  "What it catches": "Was es findet",
  "FAQ": "FAQ",
  "Check an invoice": "Rechnung prüfen",
  "Pay suppliers only for what arrived.": "Zahlen Sie Lieferanten nur, was angekommen ist.",
  "Nachgezählt compares your order, the delivery note and the supplier's invoice. It shows, to the cent, what you were billed too much.":
    "Nachgezählt vergleicht Ihre Bestellung, den Lieferschein und die Rechnung des Lieferanten. Es zeigt auf den Cent genau, was Ihnen zu viel berechnet wurde.",
  "Try a sample check": "Beispielprüfung ansehen",
  "Made for cafés, restaurants and bakeries. Your suppliers do not have to sign up or change anything.":
    "Gemacht für Cafés, Restaurants und Bäckereien. Ihre Lieferanten müssen sich nicht anmelden und nichts ändern.",
  "An order, a delivery note and an invoice for the same dairy delivery": "Eine Bestellung, ein Lieferschein und eine Rechnung für dieselbe Molkereilieferung",
  "billed too much": "zu viel berechnet",
  "Who this is for": "Für wen das ist",
  "Every delivery ends in an invoice. Few kitchens have time to check it.": "Jede Lieferung endet mit einer Rechnung. Kaum eine Küche hat Zeit, sie zu prüfen.",
  "hospitality businesses in Germany": "Betriebe im Gastgewerbe in Deutschland",
  "Destatis, 2024": "Destatis, 2024",
  "of small firms name accounting as one of their biggest admin burdens": "der kleinen Unternehmen nennen die Buchhaltung als eine ihrer größten Verwaltungslasten",
  "KfW Research, 2025": "KfW Research, 2025",
  "How a check works": "So läuft eine Prüfung",
  "Add your papers.": "Belege hinzufügen.",
  "Paste the order, snap the delivery note, add the invoice.": "Bestellung einfügen, Lieferschein fotografieren, Rechnung dazu.",
  "Every line is checked.": "Jede Position wird geprüft.",
  "Ordered, delivered and billed, to the cent.": "Bestellt, geliefert und berechnet, auf den Cent genau.",
  "See the overcharge.": "Die Überberechnung sehen.",
  "5 kg of butter never arrived, and each kilo cost 30 cents too much.": "5 kg Butter kamen nie an, und jedes Kilo war 30 Cent zu teuer.",
  "Send the complaint.": "Die Reklamation senden.",
  "A ready German letter with every amount. You send it.": "Ein fertiger Brief auf Deutsch mit jedem Betrag. Sie senden ihn ab.",
  "Ordered": "Bestellt",
  "Delivered": "Geliefert",
  "Billed": "Berechnet",
  "Never delivered": "Nie geliefert",
  "Above the agreed price": "Über dem vereinbarten Preis",
  "Documents it reads": "Belege, die es liest",
  "Works with": "Funktioniert mit",
  "Chat and email orders": "Bestellungen per Chat und E-Mail",
  "Photos of delivery notes": "Fotos von Lieferscheinen",
  "Invoice text from PDFs": "Rechnungstext aus PDFs",
  "E-invoices: XRechnung, UBL, ZUGFeRD (XML)": "E-Rechnungen: XRechnung, UBL, ZUGFeRD (XML)",
  "Try it on this invoice.": "Probieren Sie es an dieser Rechnung aus.",
  "Change what the dairy billed for butter. The check runs again with the same rules as the app.":
    "Ändern Sie, was die Molkerei für Butter berechnet hat. Die Prüfung läuft erneut, mit denselben Regeln wie in der App.",
  "Billed kg": "Berechnete kg",
  "Billed price per kg (€)": "Berechneter Preis pro kg (€)",
  "1 kg less": "1 kg weniger",
  "1 kg more": "1 kg mehr",
  "10 cents less": "10 Cent weniger",
  "10 cents more": "10 Cent mehr",
  "Open the full check": "Die ganze Prüfung öffnen",
  "Billed too much": "Zu viel berechnet",
  "Examples": "Beispiele",
  "This invoice": "Diese Rechnung",
  "Correct bill": "Korrekte Rechnung",
  "Too many kilos": "Zu viele Kilo",
  "Higher price": "Höherer Preis",
  "Kilos": "Kilo",
  "Price per kg": "Preis pro kg",
  "5 kg billed but not delivered": "5 kg berechnet, aber nicht geliefert",
  "0,30 € per kg above the agreed price": "0,30 € pro kg über dem vereinbarten Preis",
  "Enter whole kilos from 0 to 99": "Ganze Kilo von 0 bis 99 eingeben",
  "Enter a price from 0 to 99 €": "Einen Preis von 0 bis 99 € eingeben",
  "Nothing to claim back": "Nichts zurückzufordern",
  "Check by hand": "Von Hand prüfen",
  "Nothing on this invoice is billed too much.": "Auf dieser Rechnung ist nichts zu viel berechnet.",
  "The mistakes that cost a kitchen money.": "Die Fehler, die eine Küche Geld kosten.",
  "Every check ends in one of four results.": "Jede Prüfung endet mit einem von vier Ergebnissen.",
  "More than arrived, a higher price than agreed, or goods that never came.": "Mehr als angekommen ist, ein höherer Preis als vereinbart oder Ware, die nie kam.",
  "Totals that do not add up": "Summen, die nicht aufgehen",
  "Every line, the VAT and the total are added up again.": "Jede Position, die Umsatzsteuer und die Gesamtsumme werden nachgerechnet.",
  "Counted as billed": "Wie berechnet gezählt",
  "Lines that match, Pfand returns and credit lines.": "Passende Positionen, Pfandrückgaben und Gutschriften.",
  "Yours to check": "Von Ihnen zu prüfen",
  "Kilos against crates, a missing number, no delivery note. Never guessed.": "Kilo gegen Kisten, eine fehlende Zahl, kein Lieferschein. Nie geraten.",
  "E-invoices are becoming the rule in Germany.": "E-Rechnungen werden in Deutschland zur Regel.",
  "From 2027, more and more suppliers must send e-invoices. Nachgezählt already reads their XML.":
    "Ab 2027 müssen immer mehr Lieferanten E-Rechnungen senden. Nachgezählt liest ihr XML schon heute.",
  "January 2025": "Januar 2025",
  "Every business in Germany must be able to receive e-invoices.": "Jedes Unternehmen in Deutschland muss E-Rechnungen empfangen können.",
  "January 2027": "Januar 2027",
  "Suppliers with more than 800.000 € turnover in the year before must send them.": "Lieferanten mit mehr als 800.000 € Umsatz im Vorjahr müssen sie senden.",
  "January 2028": "Januar 2028",
  "All suppliers must send e-invoices to other businesses in Germany.": "Alle Lieferanten müssen anderen Unternehmen in Deutschland E-Rechnungen senden.",
  "Source: Wachstumschancengesetz, § 14 UStG. Invoices up to 250 € and small businesses under § 19 UStG are exempt.":
    "Quelle: Wachstumschancengesetz, § 14 UStG. Rechnungen bis 250 € und Kleinunternehmer nach § 19 UStG sind ausgenommen.",
  "Every euro comes from a rule you can check.": "Jeder Euro kommt aus einer Regel, die Sie nachprüfen können.",
  "Nachgezählt never guesses an amount. The same papers always give the same result.": "Nachgezählt rät nie einen Betrag. Dieselben Belege ergeben immer dasselbe Ergebnis.",
  "Tested": "Getestet",
  "Every rule has test cases with answers the team worked out by hand. The site goes live only when all of them pass.":
    "Jede Regel hat Testfälle mit Antworten, die das Team von Hand ausgerechnet hat. Die Seite geht nur live, wenn alle bestehen.",
  "To the cent": "Auf den Cent",
  "Prices like 0,285 € a napkin stay exact. Each amount is rounded once, to the cent.": "Preise wie 0,285 € pro Serviette bleiben genau. Jeder Betrag wird einmal auf den Cent gerundet.",
  "Unclear lines": "Unklare Positionen",
  "When two papers cannot be compared, the line is marked for you to check. It gets no amount.": "Wenn zwei Belege nicht vergleichbar sind, wird die Position zum Prüfen markiert. Sie bekommt keinen Betrag.",
  "Your call": "Ihre Entscheidung",
  "You confirm every line and send the letter yourself. Nothing is paid or sent for you.": "Sie bestätigen jede Position und senden den Brief selbst. Nichts wird für Sie bezahlt oder gesendet.",
  "See every rule the check uses": "Alle Regeln der Prüfung ansehen",
  "Before you try it.": "Bevor Sie es ausprobieren.",
  "Does it pay or send anything?": "Bezahlt oder sendet es etwas?",
  "No. It shows what was billed too much and drafts the letter. You decide what to pay and send the letter yourself.":
    "Nein. Es zeigt, was zu viel berechnet wurde, und entwirft den Brief. Sie entscheiden, was Sie bezahlen, und senden den Brief selbst.",
  "What if a paper is read wrong?": "Was, wenn ein Beleg falsch gelesen wird?",
  "You see every line before the check runs, and you can correct any number. The check uses only the lines you confirmed.":
    "Sie sehen jede Position, bevor die Prüfung läuft, und können jede Zahl korrigieren. Die Prüfung nutzt nur die Positionen, die Sie bestätigt haben.",
  "Which documents work?": "Welche Belege funktionieren?",
  "Text from a chat, an email or a copied PDF, a photo of the delivery note, and e-invoice XML files (XRechnung, UBL, ZUGFeRD XML). A ZUGFeRD PDF is not read directly yet; upload its XML or paste the invoice text.":
    "Text aus einem Chat, einer E-Mail oder einem kopierten PDF, ein Foto des Lieferscheins und E-Rechnungen als XML (XRechnung, UBL, ZUGFeRD XML). Ein ZUGFeRD-PDF wird noch nicht direkt gelesen; laden Sie sein XML hoch oder fügen Sie den Rechnungstext ein.",
  "Where do my documents go?": "Wohin gehen meine Belege?",
  "To read your papers, the version on your laptop sends everything you paste or upload to an AI reading service (Claude, by Anthropic), which turns it into lines. If you click \"Rewrite with AI\", the findings, the supplier and the invoice number are sent too. The check itself runs on your laptop. In this public demo nothing is read or sent: try a sample or type the lines yourself.":
    "Um Ihre Belege zu lesen, sendet die Version auf Ihrem Laptop alles, was Sie einfügen oder hochladen, an einen KI-Lesedienst (Claude, von Anthropic), der daraus Positionen macht. Wenn Sie auf „Mit KI umschreiben“ klicken, werden auch die Ergebnisse, der Lieferant und die Rechnungsnummer gesendet. Die Prüfung selbst läuft auf Ihrem Laptop. In dieser öffentlichen Demo wird nichts gelesen oder gesendet: Probieren Sie ein Beispiel oder tippen Sie die Positionen selbst ein.",
  "Does it check the VAT rate?": "Prüft es den Umsatzsteuersatz?",
  "It checks that the VAT on the invoice adds up. It does not decide which rate applies to an item.":
    "Es prüft, ob die Umsatzsteuer auf der Rechnung aufgeht. Es entscheidet nicht, welcher Satz für einen Artikel gilt.",
  "Be one of five pilot cafés in Nuremberg.": "Werden Sie eines von fünf Pilot-Cafés in Nürnberg.",
  "Three months, free. We set it up with you and check your real invoices together. Restaurants and bakeries are welcome too.":
    "Drei Monate, kostenlos. Wir richten es mit Ihnen ein und prüfen Ihre echten Rechnungen gemeinsam. Restaurants und Bäckereien sind auch willkommen.",
  "Write to us": "Schreiben Sie uns",
  "Impressum and privacy": "Impressum und Datenschutz",

  // The tool (app.html, app.js)
  "Check an invoice · Nachgezählt": "Rechnung prüfen · Nachgezählt",
  "How it decides": "Wie es entscheidet",
  "Product": "Produkt",
  "Product page": "Produktseite",
  "Compare your order with the supplier's delivery note and invoice before you pay.":
    "Vergleichen Sie Ihre Bestellung mit Lieferschein und Rechnung des Lieferanten, bevor Sie bezahlen.",
  "Try a sample": "Beispiel ausprobieren",
  "Dairy delivery: billed too much": "Molkereilieferung: zu viel berechnet",
  "Bakery delivery: all correct": "Bäckereilieferung: alles korrekt",
  "Vegetables: kg ordered, crates billed": "Gemüse: kg bestellt, Kisten berechnet",
  "New check: clear everything": "Neue Prüfung: alles leeren",
  "Add the papers": "Belege hinzufügen",
  "Paste the text or upload the files.": "Fügen Sie den Text ein oder laden Sie die Dateien hoch.",
  "Your order": "Ihre Bestellung",
  "You": "Sie",
  "From chat, email or a phone note. It holds the agreed price.": "Aus Chat, E-Mail oder einer Telefonnotiz. Sie enthält den vereinbarten Preis.",
  "Upload a text file (.txt)": "Textdatei hochladen (.txt)",
  "Delivery note": "Lieferschein",
  "Supplier": "Lieferant",
  "Came with the goods.": "Kam mit der Ware.",
  "Upload a photo or file (.jpg, .png, .txt, .xml)": "Foto oder Datei hochladen (.jpg, .png, .txt, .xml)",
  "Invoice": "Rechnung",
  "Came later, by email or post.": "Kam später, per E-Mail oder Post.",
  "Upload an e-invoice or text file (.xml, .txt)": "E-Rechnung oder Textdatei hochladen (.xml, .txt)",
  "Read the papers": "Belege lesen",
  "Reading…": "Wird gelesen…",
  "The papers are read into lines. You check them, then fixed rules run the check.":
    "Die Belege werden in Positionen gelesen. Sie prüfen diese, dann führen feste Regeln die Prüfung durch.",
  "Reading papers works in the laptop version. Here, pick a sample or type the lines yourself.":
    "Belege lesen funktioniert in der Laptop-Version. Wählen Sie hier ein Beispiel oder tippen Sie die Positionen selbst ein.",
  "The documents changed. Click Run check to read them again and review the new lines, or correct the lines below.":
    "Die Belege haben sich geändert. Klicken Sie auf Prüfung starten, um sie neu zu lesen und die neuen Positionen zu prüfen, oder korrigieren Sie die Positionen unten.",
  "The documents changed. This public demo cannot read them: change the numbers in the lines below, or run Nachgezählt on your laptop to read documents.":
    "Die Belege haben sich geändert. Diese öffentliche Demo kann sie nicht lesen: Ändern Sie die Zahlen in den Positionen unten oder nutzen Sie Nachgezählt auf Ihrem Laptop, um Belege zu lesen.",
  "The lines were read again from the changed documents. Review them below, then click Run check.":
    "Die Positionen wurden aus den geänderten Belegen neu gelesen. Prüfen Sie sie unten und klicken Sie dann auf Prüfung starten.",
  "Check the lines": "Positionen prüfen",
  "Correct anything read wrong. An empty field means the document does not say it.":
    "Korrigieren Sie alles, was falsch gelesen wurde. Ein leeres Feld heißt, dass der Beleg es nicht angibt.",
  "Item": "Artikel",
  "Unit": "Einheit",
  "Agreed €": "Vereinbart €",
  "Billed €": "Berechnet €",
  "VAT rate": "USt-Satz",
  "Remove line": "Position entfernen",
  "+ Add line": "+ Position hinzufügen",
  "Invoice no.": "Rechnungsnr.",
  "Net €": "Netto €",
  "VAT €": "USt €",
  "Total €": "Brutto €",
  "Run check": "Prüfung starten",
  "VAT rate as a decimal: 0.07 for 7 %, 0.19 for 19 %.": "USt-Satz als Dezimalzahl: 0.07 für 7 %, 0.19 für 19 %.",
  "VAT is a decimal: type 0.07 for 7 % and 0.19 for 19 %.": "Die USt ist eine Dezimalzahl: Geben Sie 0.07 für 7 % und 0.19 für 19 % ein.",
  "Result": "Ergebnis",
  "Worked out by fixed rules, each with a tested case.": "Ermittelt nach festen Regeln, jede mit einem getesteten Fall.",
  "Some of this invoice cannot be compared. Check the lines below by hand.":
    "Ein Teil dieser Rechnung lässt sich nicht vergleichen. Prüfen Sie die Positionen unten von Hand.",
  "This invoice matches the order and the delivery note.": "Diese Rechnung passt zur Bestellung und zum Lieferschein.",
  "Dispute letter": "Reklamationsschreiben",
  "Rewrite with AI": "Mit KI umschreiben",
  "Drafting…": "Wird entworfen…",
  "Copy": "Kopieren",
  "Nothing is sent from here. You read it and send it yourself.": "Von hier wird nichts gesendet. Sie lesen es und senden es selbst.",
  "Check another invoice": "Weitere Rechnung prüfen",
  "How the check decides": "Wie die Prüfung entscheidet",
  "Each rule has a tested case.": "Jede Regel hat einen getesteten Fall.",
  "On the invoice": "Auf der Rechnung",
  "Rule": "Regel",
  "More billed than delivered": "Mehr berechnet als geliefert",
  "Extra quantity × billed price": "Mehrmenge × berechneter Preis",
  "Overcharged": "Zu viel berechnet",
  "Price above the agreed one": "Preis über dem vereinbarten",
  "Difference × quantity billed, up to what was delivered": "Differenz × berechnete Menge, höchstens die gelieferte",
  "Totals do not add up": "Summen gehen nicht auf",
  "Lines, VAT per rate, net + VAT; 1 cent per line allowed": "Positionen, USt je Satz, netto + USt; 1 Cent pro Position erlaubt",
  "Maths wrong": "Falsch gerechnet",
  "Units differ, or a unit is missing": "Einheiten weichen ab oder eine Einheit fehlt",
  "Never converted, never guessed": "Nie umgerechnet, nie geraten",
  "Check": "Prüfen",
  "No delivery note, or a number on the invoice missing": "Kein Lieferschein oder eine Zahl auf der Rechnung fehlt",
  "Never guessed": "Nie geraten",
  "More delivered than ordered": "Mehr geliefert als bestellt",
  "You may have accepted it": "Sie haben es vielleicht angenommen",
  "No agreed price in the order": "Kein vereinbarter Preis in der Bestellung",
  "Price checked by you; extra quantity still counted": "Preis prüfen Sie; Mehrmenge wird trotzdem gezählt",
  "Credit or deposit line (below 0)": "Gutschrift oder Pfandposition (unter 0)",
  "Taken as billed": "Wie berechnet übernommen",
  "OK": "OK",
  "Billed less than owed": "Weniger berechnet als geschuldet",
  "No complaint": "Keine Reklamation",
  "The photo could not be opened.": "Das Foto konnte nicht geöffnet werden.",

  // Impressum and privacy (impressum.html)
  "Impressum and privacy | Nachgezählt": "Impressum und Datenschutz | Nachgezählt",
  "Impressum": "Impressum",
  "Who runs this site": "Wer diese Seite betreibt",
  "Information under § 5 DDG.": "Angaben gemäß § 5 DDG.",
  "Germany": "Deutschland",
  "Email": "E-Mail",
  "Rohit Pujari and Prem Sangle": "Rohit Pujari und Prem Sangle",
  "Nachgezählt was built by Team Parkour at #INNOHACK 2026 in Nuremberg. It is a team project and not an offer of the university.":
    "Nachgezählt wurde von Team Parkour beim #INNOHACK 2026 in Nürnberg gebaut. Es ist ein Teamprojekt und kein Angebot der Universität.",
  "Privacy": "Datenschutz",
  "Rohit Pujari and Prem Sangle, at the address above, are jointly responsible for this site.": "Gemeinsam verantwortlich für diese Seite sind Rohit Pujari und Prem Sangle, Anschrift wie oben.",
  "Hosting.": "Hosting.",
  "The site is hosted on GitHub Pages by GitHub, Inc. When you open a page, GitHub logs your IP address to deliver the site and keep it secure. The legal basis is our legitimate interest in a working, secure site (Art. 6 (1) f GDPR). Details are in the":
    "Die Seite wird von GitHub, Inc. auf GitHub Pages gehostet. Wenn Sie eine Seite öffnen, speichert GitHub Ihre IP-Adresse, um die Seite auszuliefern und sicher zu halten. Rechtsgrundlage ist unser berechtigtes Interesse an einer funktionierenden, sicheren Seite (Art. 6 Abs. 1 lit. f DSGVO). Einzelheiten stehen in der",
  "GitHub privacy statement": "Datenschutzerklärung von GitHub",
  "No tracking.": "Kein Tracking.",
  "The site sets no cookies and uses no analytics. Fonts and scripts load from this site only.":
    "Die Seite setzt keine Cookies und nutzt keine Analysewerkzeuge. Schriften und Skripte werden nur von dieser Seite geladen.",
  "The demo.": "Die Demo.",
  "The public check runs in your browser. What you type or load there is not sent to us or to anyone else.":
    "Die öffentliche Prüfung läuft in Ihrem Browser. Was Sie dort eingeben oder laden, wird weder an uns noch an andere gesendet.",
  "Email.": "E-Mail.",
  "If you write to us, we use your address and your message only to answer you, and delete them when they are no longer needed.":
    "Wenn Sie uns schreiben, nutzen wir Ihre Adresse und Ihre Nachricht nur, um Ihnen zu antworten, und löschen sie, sobald sie nicht mehr gebraucht werden.",
  "Your rights.": "Ihre Rechte.",
  "You can ask what data we hold about you, and have it corrected or deleted. You can also complain to a data protection authority. In Bavaria this is the Bayerisches Landesamt für Datenschutzaufsicht.":
    "Sie können erfragen, welche Daten wir über Sie speichern, und sie berichtigen oder löschen lassen. Sie können sich auch bei einer Datenschutzaufsichtsbehörde beschweren. In Bayern ist das das Bayerische Landesamt für Datenschutzaufsicht.",
};

// Texts the scripts build with a number or a file name in them.
const MORE_DE = " Weiteres unten prüfen.";
const PATTERNS = [
  [/^(.+) too much on this invoice\.( More to check below\.)?$/, (m) => `${m[1]} zu viel auf dieser Rechnung.${m[2] ? MORE_DE : ""}`],
  [/^The invoice does not add up\. Check the totals and VAT\.( More to check below\.)?$/, (m) => `Die Rechnung geht nicht auf. Prüfen Sie die Summen und die USt.${m[1] ? MORE_DE : ""}`],
  [/^(.+): add a photo \(\.jpg, \.png, \.webp, \.gif\) or a \.txt or \.xml file\.$/, (m) => `${m[1]}: Fügen Sie ein Foto (.jpg, .png, .webp, .gif) oder eine .txt- oder .xml-Datei hinzu.`],
  [/^(.+): only \.txt and \.xml files can be added\.$/, (m) => `${m[1]}: Nur .txt- und .xml-Dateien können hinzugefügt werden.`],
  [/^(.+) is over 1 MB\.$/, (m) => `${m[1]} ist größer als 1 MB.`],
  [/^(.+) \(read instead of the text above\)$/, (m) => `${m[1]} (wird statt des Texts oben gelesen)`],
  [/^(.+) added as text$/, (m) => `${m[1]} als Text hinzugefügt`],
  [/^Request failed \((\d+)\)$/, (m) => `Anfrage fehlgeschlagen (${m[1]})`],
];

const ATTRS = ["aria-label", "title", "alt", "placeholder"];
const LANGS = ["en", "de"];
const html = document.documentElement;
let lang = LANGS.includes(new URL(location.href).searchParams.get("lang")) ? new URL(location.href).searchParams.get("lang") : "en";

// What each text and attribute said in English, so switching back restores it exactly.
const originalText = new WeakMap();
const originalAttrs = new WeakMap();
const originalTitle = document.title;

function german(english) {
  const key = english.replace(/\s+/g, " ").trim();
  if (!/[A-Za-z]/.test(key)) return null;
  if (Object.hasOwn(DE, key)) return DE[key];
  for (const [pattern, build] of PATTERNS) {
    const m = key.match(pattern);
    if (m) return build(m);
  }
  return null;
}

// A German document or letter on the page (lang="de" below <html>) is never touched.
function skipped(el) {
  if (!el || el.closest("script, style, textarea, noscript")) return true;
  const own = el.closest("[lang]");
  return Boolean(own && own !== html && own.getAttribute("lang") === "de");
}

function setText(node) {
  const el = node.parentElement;
  if (skipped(el)) return;
  if (!originalText.has(node)) originalText.set(node, node.nodeValue);
  const english = originalText.get(node);
  let next = english;
  if (lang === "de") {
    // A finding brings its own German text from the rules.
    const de = el.hasAttribute("data-de") && el.childNodes.length === 1 ? el.getAttribute("data-de") : german(english);
    if (de !== null) next = english.match(/^\s*/)[0] + de + english.match(/\s*$/)[0];
  }
  if (node.nodeValue !== next) node.nodeValue = next;
}

function setAttrs(el) {
  if (skipped(el)) return;
  for (const name of ATTRS) {
    if (!el.hasAttribute(name)) continue;
    const saved = originalAttrs.get(el) || {};
    if (!(name in saved)) { saved[name] = el.getAttribute(name); originalAttrs.set(el, saved); }
    const next = lang === "de" ? german(saved[name]) ?? saved[name] : saved[name];
    if (el.getAttribute(name) !== next) el.setAttribute(name, next);
  }
}

// Links to the other pages of the site carry the language along. Links elsewhere stay as they are.
function setLink(a) {
  const raw = a.getAttribute("href");
  // A link with data-href-de (the pilot email) has its own German address: subject and text in German.
  if (a.dataset.hrefDe) {
    if (!a.dataset.hrefEn) a.dataset.hrefEn = raw;
    a.setAttribute("href", lang === "de" ? a.dataset.hrefDe : a.dataset.hrefEn);
    return;
  }
  if (!raw || raw.startsWith("#") || /^[a-z]+:/i.test(raw) && !raw.startsWith(location.origin)) return;
  if (lang === "en" && !raw.includes("lang=")) return;
  const url = new URL(raw, location.href);
  if (lang === "de") url.searchParams.set("lang", "de");
  else url.searchParams.delete("lang");
  a.setAttribute("href", url.href);
}

function translate(root) {
  if (root.nodeType === Node.TEXT_NODE) return setText(root);
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  for (let node = root; node; node = walker.nextNode()) {
    if (node.nodeType === Node.TEXT_NODE) setText(node);
    else {
      setAttrs(node);
      if (node.tagName === "A") setLink(node);
    }
  }
}

// Our own changes must not wake the watcher, or it would take German for the English original.
const watcher = new MutationObserver((records) => {
  quietly(() => {
    for (const r of records) {
      if (r.type === "characterData") { originalText.delete(r.target); setText(r.target); }
      else if (lang === "de") r.addedNodes.forEach(translate);
    }
  });
});
const WATCH = { childList: true, subtree: true, characterData: true };
function quietly(fn) {
  watcher.disconnect();
  try { fn(); } finally { watcher.takeRecords(); watcher.observe(document.body, WATCH); }
}

function apply() {
  quietly(() => translate(document.body));
  document.title = lang === "de" ? german(originalTitle) ?? originalTitle : originalTitle;
  html.lang = lang;
  for (const b of document.querySelectorAll(".lang-switch [data-lang]")) b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
}

function choose(next) {
  if (next === lang || !LANGS.includes(next)) return;
  lang = next;
  // Keep the choice in the address, so a reload or a shared link opens in the same language.
  const url = new URL(location.href);
  if (lang === "de") url.searchParams.set("lang", "de");
  else url.searchParams.delete("lang");
  history.replaceState(history.state, "", url);
  apply();
}

for (const sw of document.querySelectorAll(".lang-switch")) {
  sw.hidden = false;
  for (const b of sw.querySelectorAll("[data-lang]")) b.addEventListener("click", () => choose(b.dataset.lang));
}
apply();
// The page waits hidden for German (see the small script in each page's head), so English never flashes first.
html.style.visibility = "";
