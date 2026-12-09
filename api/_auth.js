// Login session helpers: a signed cookie, no database needed.
const crypto = require("crypto");

const USER = (process.env.TEAM_USER || "").trim().toLowerCase();
const PASSWORD = process.env.TEAM_PASSWORD || "";
const COOKIE = "owa_s";
const DAYS = 30;

const secret = () => process.env.SESSION_SECRET || crypto.createHash("sha256").update(`owa|${USER}|${PASSWORD}`).digest("hex");
const sign = (v) => crypto.createHmac("sha256", secret()).update(v).digest("base64url");

function same(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

function cookies(req) {
  const out = {};
  String(req.headers.cookie || "").split(";").forEach((p) => {
    const i = p.indexOf("=");
    if (i > 0) out[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim());
  });
  return out;
}

// Returns the logged-in name, or "" when there is no valid session.
function session(req) {
  if (!PASSWORD) return "";
  const t = cookies(req)[COOKIE] || "";
  const [u, exp, sig] = t.split(".");
  if (!u || !exp || !sig || Number(exp) < Date.now() / 1000) return "";
  if (!same(sig, sign(`${u}.${exp}`))) return "";
  try { return Buffer.from(u, "base64url").toString("utf8"); } catch (e) { return ""; }
}

function check(user, pass) {
  const u = String(user || "").trim().toLowerCase();
  return (!USER || same(u, USER)) && same(String(pass || ""), PASSWORD);
}

function start(res, name, secure) {
  const exp = Math.floor(Date.now() / 1000) + DAYS * 86400;
  const u = Buffer.from(String(name).slice(0, 60), "utf8").toString("base64url");
  const v = `${u}.${exp}`;
  res.setHeader("Set-Cookie", `${COOKIE}=${v}.${sign(v)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${DAYS * 86400}${secure ? "; Secure" : ""}`);
}

function end(res) {
  res.setHeader("Set-Cookie", `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
}

const isSecure = (req) => (req.headers["x-forwarded-proto"] || "").includes("https");

module.exports = { USER, PASSWORD, session, check, start, end, isSecure };
