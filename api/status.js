// Shared status store for the content plan page.
// GET  /api/status            -> { configured, items: { p1: {...}, st0: {...}, q0: {...} } }
// POST /api/status {id, doc}  -> saves one item; needs headers x-team-user = TEAM_USER (if set) and x-team-key = TEAM_PASSWORD
// Storage: Upstash Redis (Vercel Marketplace), one hash holding every item as JSON.
const crypto = require("crypto");

const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const PASSWORD = process.env.TEAM_PASSWORD || "";
const USER = (process.env.TEAM_USER || "").trim().toLowerCase();
const HASH = "owa:kontent:status";
const ID = /^(p([1-9]|[12]\d|3[01])|st[0-5]|q[0-8])$/;
const STATES = ["reja", "jarayonda", "bajarildi"];

async function redis(command) {
  const r = await fetch(REDIS_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
  });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(j.error || `Redis ${r.status}`);
  return j.result;
}

function sameSecret(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

// Keep only the fields the page uses, with sane bounds.
function clean(id, doc) {
  const out = {};
  if (id.startsWith("p")) {
    if (STATES.includes(doc.s)) out.s = doc.s;
    const day = Number(doc.day);
    if (Number.isInteger(day) && day >= 1 && day <= 31) out.day = day;
    if (typeof doc.by === "string") out.by = doc.by.slice(0, 60);
    if (typeof doc.at === "string") out.at = doc.at.slice(0, 40);
  } else if (id.startsWith("st")) {
    const n = Number(doc.n);
    out.n = Number.isInteger(n) ? Math.max(0, Math.min(12, n)) : 0;
  } else {
    out.on = doc.on === true;
  }
  return out;
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!REDIS_URL || !REDIS_TOKEN) return res.status(200).json({ configured: false, items: {} });

  try {
    if (req.method === "GET") {
      const flat = (await redis(["HGETALL", HASH])) || [];
      const items = {};
      for (let i = 0; i < flat.length; i += 2) {
        try { items[flat[i]] = JSON.parse(flat[i + 1]); } catch (e) { /* skip bad row */ }
      }
      return res.status(200).json({ configured: true, items });
    }

    if (req.method === "POST") {
      if (!PASSWORD) return res.status(403).json({ error: "TEAM_PASSWORD is not set" });
      let user = "";
      try { user = decodeURIComponent(req.headers["x-team-user"] || "").trim().toLowerCase(); } catch (e) { /* bad header */ }
      const userOk = !USER || sameSecret(user, USER);
      const passOk = sameSecret(req.headers["x-team-key"] || "", PASSWORD);
      if (!userOk || !passOk) return res.status(401).json({ error: "Wrong login or password" });
      let body = req.body;
      if (typeof body === "string") body = JSON.parse(body || "{}");
      const { id, doc } = body || {};
      if (!ID.test(id || "") || !doc || typeof doc !== "object") return res.status(400).json({ error: "Bad item" });
      await redis(["HSET", HASH, id, JSON.stringify(clean(id, doc))]);
      return res.status(200).json({ ok: true });
    }

    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  } catch (e) {
    return res.status(500).json({ error: "Storage error" });
  }
};
