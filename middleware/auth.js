const { User } = require("../model/user");
const { getUser } = require("../service/auth");

async function restrictToLoggedinUserOnly(req, res, next) {
  const sessionid = req.cookies.uid;
  if (!sessionid) return res.redirect("/login");
  const user = getUser(sessionid);
  if (!user) return res.redirect("/login");
  req.user = user;
  next();
}

module.exports = { restrictToLoggedinUserOnly };
