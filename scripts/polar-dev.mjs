// A stand-in for Polar, to try paying by card on this machine: npm run polar:dev
// It makes checkouts the way Polar's API does, shows a page to pay or walk away from one, and sends the
// signed order.paid webhook to `wrangler dev`. No money, no account, nothing leaves this machine.
//
// .dev.vars (git-ignored) points the Worker at it; see worker/README.md, "Polar":
//   POLAR_API=http://127.0.0.1:8805
//   POLAR_TOKEN=dev
//   POLAR_WEBHOOK_SECRET=whsec_ZGV2LW9ubHk=
//   POLAR_PRODUCT_HERITAGE=dev-heritage
//   POLAR_PRODUCT_SPONSOR=dev-sponsor
//   AUTH_ORIGIN=http://localhost:3000
import { createHmac, randomUUID } from "node:crypto";
import { createServer } from "node:http";

const PORT = 8805;
const WEBHOOK = `${process.env.WORKER_DEV || "http://127.0.0.1:8788"}/hooks/polar`;
const KEY = Buffer.from("ZGV2LW9ubHk=", "base64"); // the secret above, for this script only
const checkouts = new Map();

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const view = ({ success_url, return_url, customer, ...c }) => c;
const page = (c) => `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Polar giả (local)</title><style>
body{font:16px/1.5 system-ui;max-width:26rem;margin:12vh auto;padding:0 1.25rem;color:#111;background:#fff}
b{display:block;font-size:2rem;margin:.25rem 0 1.5rem}button{font:inherit;width:100%;padding:.75rem;margin:.35rem 0;border:1px solid #bbb;border-radius:.6rem;background:#fff;cursor:pointer}
button.pay{background:#111;color:#fff;border-color:#111}p{color:#555}</style>
<p>Polar giả, chỉ chạy trên máy này. Không trừ tiền.</p>
<div>Đơn ${esc(c.metadata.code)} · ${esc(c.customer)}</div><b>${c.total_amount.toLocaleString("vi-VN")} ₫</b>
<form method="post"><button class="pay" name="do" value="pay">Trả tiền</button>
<button name="do" value="fail">Trả không thành công</button><button name="do" value="back">Quay lại, không trả</button></form></html>`;

async function pay(c) {
  // Polar confirms a moment after the buyer is sent back.
  c.status = "confirmed";
  await new Promise((r) => setTimeout(r, 3000));
  c.status = "succeeded";
  const { product_id, currency, total_amount, metadata } = c;
  const body = JSON.stringify({ type: "order.paid", data: { id: randomUUID(), checkout_id: c.id, status: "paid", product_id, currency, total_amount, metadata } });
  const id = randomUUID(), at = Math.floor(Date.now() / 1000);
  const mac = createHmac("sha256", KEY).update(`${id}.${at}.${body}`).digest("base64");
  const res = await fetch(WEBHOOK, { method: "POST", body, headers: { "content-type": "application/json", "webhook-id": id, "webhook-timestamp": String(at), "webhook-signature": `v1,${mac}` } }).catch((e) => ({ status: e.message }));
  console.log(`${metadata.code}: paid, webhook ${res.status}`);
}

createServer(async (req, res) => {
  const json = (status, data) => res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(data));
  const go = (location) => res.writeHead(303, { location }).end();
  const path = new URL(req.url, "http://127.0.0.1").pathname;
  let raw = "";
  for await (const chunk of req) raw += chunk;

  if (req.method === "POST" && path === "/v1/checkouts/") {
    const b = JSON.parse(raw), id = randomUUID(), product_id = b.products[0];
    const price = b.prices[product_id].find((p) => p.price_currency === "vnd");
    const c = { id, url: `http://127.0.0.1:${PORT}/checkout/${id}`, status: "open", product_id, currency: "vnd", total_amount: price.price_amount, metadata: b.metadata, customer: b.customer_name, success_url: b.success_url.replace("{CHECKOUT_ID}", id), return_url: b.return_url };
    checkouts.set(id, c);
    console.log(`${b.metadata.code}: checkout ${c.url}`);
    return json(201, view(c));
  }
  const c = checkouts.get(path.split("/").pop());
  if (!c) return json(404, { error: "ResourceNotFound" });
  if (path.startsWith("/v1/checkouts/")) return json(200, view(c));
  if (req.method !== "POST") return res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(page(c));
  const what = new URLSearchParams(raw).get("do");
  if (what === "back") return go(c.return_url);
  if (what === "fail") c.status = "failed";
  else if (c.status === "open") pay(c);
  go(c.success_url);
}).listen(PORT, "127.0.0.1", () => console.log(`Polar stand-in on http://127.0.0.1:${PORT}, webhook to ${WEBHOOK}`));
