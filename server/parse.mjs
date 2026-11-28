// The AI part of Nachgezählt. It runs on the owner's laptop, never on the public site.
// Claude only READS: it turns a messy order message, a delivery note and an invoice
// into clean lines. It does not decide anything. The rules in site/match.js decide,
// after the owner has confirmed the lines.
//
// Start:  node server/parse.mjs   then open http://localhost:8787
// Needs:  ANTHROPIC_API_KEY in .env (never committed, see .gitignore)
import http from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join, normalize, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const site = join(root, "site");
const PORT = Number(process.env.PORT || 8787);
const MODEL = "claude-opus-5-5";

if (existsSync(join(root, ".env"))) process.loadEnvFile(join(root, ".env"));
const client = new Anthropic();

const Line = z.object({
  item: z.string(),
  orderUnit: z.string().nullable(),
  deliveryUnit: z.string().nullable(),
  invoiceUnit: z.string().nullable(),
  orderedQty: z.number().nullable(),
  agreedPrice: z.number().nullable(),
  deliveredQty: z.number().nullable(),
  billedQty: z.number().nullable(),
  billedPrice: z.number().nullable(),
  vatRate: z.number().nullable(),
});
const Reading = z.object({
  supplier: z.string().nullable(),
  invoiceNumber: z.string().nullable(),
  lines: z.array(Line),
  invoice: z.object({ net: z.number().nullable(), vat: z.number().nullable(), gross: z.number().nullable() }),
  notes: z.array(z.string()),
});

const READ_INSTRUCTIONS = `You read three documents from a small food business and copy numbers out of them.
1. ORDER: what the owner ordered and the price agreed (often a WhatsApp message or a phone note).
2. DELIVERY NOTE: what actually arrived (often a photo of a paper Lieferschein).
3. INVOICE: what the supplier charges.

Make one line per item. Put the same item from all three documents on the same line, even if the names differ slightly ("Butter 82%" and "Süßrahmbutter").
Copy only what is written. If a document does not say a value, use null. Never estimate, never fill in from another document.
Prices are per unit, in euros, without VAT. vatRate is a decimal (7% is 0.07) and comes only from the invoice.
Units: copy them as written ("kg", "Stück", "Kiste"). Do not convert units.
invoice.net, invoice.vat, invoice.gross are the totals printed on the invoice.
In notes, list anything you could not read or were unsure about, in plain short sentences.`;

async function readDocuments({ orderText, deliveryText, deliveryImage, invoiceText }) {
  const content = [];
  content.push({ type: "text", text: `ORDER:\n${orderText || "(none given)"}` });
  if (deliveryImage) {
    const match = /^data:(image\/(?:png|jpeg|webp|gif));base64,(.+)$/.exec(deliveryImage);
    if (!match) throw new Error("The delivery-note photo must be a PNG, JPEG, WebP or GIF image.");
    content.push({ type: "text", text: "DELIVERY NOTE (photo):" });
    content.push({ type: "image", source: { type: "base64", media_type: match[1], data: match[2] } });
  } else {
    content.push({ type: "text", text: `DELIVERY NOTE:\n${deliveryText || "(none given)"}` });
  }
  content.push({ type: "text", text: `INVOICE:\n${invoiceText || "(none given)"}` });

  const response = await client.messages.parse({
    model: MODEL,
    max_tokens: 16000,
    output_config: { effort: "medium", format: zodOutputFormat(Reading) },
    system: READ_INSTRUCTIONS,
    messages: [{ role: "user", content }],
  });
  if (response.stop_reason === "refusal") throw new Error("Claude declined to read these documents.");
  if (!response.parsed_output) throw new Error("Claude's answer could not be read. Try again.");
  return response.parsed_output;
}

async function draftComplaint({ supplier, invoiceNumber, findings, language }) {
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 4000,
    output_config: { effort: "low" },
    system:
      "You write short, polite emails from a small business owner to a supplier. " +
      "Use only the facts given. Do not add amounts, dates or claims that are not in the facts. " +
      "No subject line, no placeholders. End with a request for a corrected invoice.",
    messages: [
      {
        role: "user",
        content: `Language: ${language === "en" ? "English" : "German"}\nSupplier: ${supplier || "unknown"}\nInvoice: ${invoiceNumber || "unknown"}\nFacts:\n${findings.map((f) => `- ${f}`).join("\n")}`,
      },
    ],
  });
  if (response.stop_reason === "refusal") throw new Error("Claude declined to write this email.");
  return response.content.filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
}

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };

async function body(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 15 * 1024 * 1024) throw new Error("Upload too large (over 15 MB).");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

function send(res, status, data) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(data));
}

// Other websites open in the same browser must not be able to use this server
// (and spend the owner's API credits). Only this page, on this laptop, may call it.
const ALLOWED_HOSTS = new Set([`localhost:${PORT}`, `127.0.0.1:${PORT}`]);
const ALLOWED_ORIGINS = new Set([`http://localhost:${PORT}`, `http://127.0.0.1:${PORT}`]);

function allowed(req) {
  if (!ALLOWED_HOSTS.has(req.headers.host)) return false;
  if (req.method === "GET") return true;
  const type = String(req.headers["content-type"] || "").split(";")[0].trim();
  return ALLOWED_ORIGINS.has(req.headers.origin) && type === "application/json";
}

const server = http.createServer(async (req, res) => {
  try {
    if (!allowed(req)) return send(res, 403, { error: "Not allowed" });
    if (req.method === "GET" && req.url === "/api/status") return send(res, 200, { ai: Boolean(process.env.ANTHROPIC_API_KEY), model: MODEL });
    if (req.method === "POST" && req.url === "/api/read") return send(res, 200, await readDocuments(await body(req)));
    if (req.method === "POST" && req.url === "/api/complaint") return send(res, 200, { text: await draftComplaint(await body(req)) });
    if (req.method !== "GET") return send(res, 405, { error: "Not allowed" });

    const path = normalize(join(site, decodeURIComponent(new URL(req.url, "http://x").pathname)));
    if (!path.startsWith(site)) return send(res, 403, { error: "Not allowed" });
    const file = path === site || path.endsWith("\\") || path.endsWith("/") ? join(path, "index.html") : path;
    const data = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" });
    res.end(data);
  } catch (error) {
    const status = error.code === "ENOENT" ? 404 : error instanceof Anthropic.AuthenticationError ? 401 : 500;
    const message = error instanceof Anthropic.AuthenticationError ? "The API key in .env is missing or wrong." : error.message;
    send(res, status, { error: message });
  }
});

// Only this laptop can reach it.
server.listen(PORT, "127.0.0.1", () => console.log(`Nachgezählt runs on http://localhost:${PORT}`));
