// Serves the content plan only to logged-in visitors; everyone else goes to the login page.
const auth = require("./_auth");
const PAGE = require("./_page");

module.exports = (req, res) => {
  res.setHeader("Cache-Control", "private, no-store");
  const who = auth.session(req);
  if (!who) {
    const path = String(req.url || "/").split("?")[0];
    res.statusCode = 302;
    res.setHeader("Location", "/?next=" + encodeURIComponent(path.startsWith("/api") ? "/kalendar" : path));
    return res.end();
  }
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(PAGE.replace("/*WHO*/", "window.__WHO=" + JSON.stringify(who).replace(/</g, "\\u003c") + ";"));
};
