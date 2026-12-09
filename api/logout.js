const auth = require("./_auth");

module.exports = (req, res) => {
  auth.end(res);
  res.statusCode = 302;
  res.setHeader("Location", "/");
  res.setHeader("Cache-Control", "no-store");
  res.end();
};
