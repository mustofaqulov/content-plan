// POST /api/login {user, pass} -> sets the session cookie
// GET  /api/login               -> { ok } whether the visitor is logged in
const auth = require("./_auth");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const send = (code, o) => { res.statusCode = code; res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(o)); };
  if (req.method === "GET") return send(200, { ok: !!auth.session(req), setup: !!auth.PASSWORD });
  if (req.method !== "POST") return send(405, { error: "Method not allowed" });
  if (!auth.PASSWORD) return send(503, { error: "setup" });
  let body = req.body;
  try { if (typeof body === "string") body = JSON.parse(body || "{}"); } catch (e) { body = {}; }
  const { user, pass } = body || {};
  if (!auth.check(user, pass)) {
    await new Promise((r) => setTimeout(r, 600));
    return send(401, { error: "wrong" });
  }
  auth.start(res, String(user).trim(), auth.isSecure(req));
  return send(200, { ok: true });
};
