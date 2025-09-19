const { User } = require("../model/user");
const { getUser } = require("../service/auth");

async function restrictToLoggedinUserOnly(req, res, next) {
  const sessionid = req.cookies.token;
  if (!sessionid) return res.redirect("/login");
  const user = getUser(sessionid);
  if (!user) return res.redirect("/login");
  req.user = user;
  next();
}

function checkForAuthorization(req, res, next) {
  const token = req.cookies.token;
  req.user = null;
  if (!token) return next();
  const user = getUser(token);
  req.user = user;
  return next();
}

function restrictTo(roles) {
  return function (req, res, next) {
    if (!req.user) return res.redirect("/login");
    if (!roles.includes(req.user.role)) return res.end("UnAuthorized");
    return next();
  };
}

module.exports = {
  restrictToLoggedinUserOnly,
  checkForAuthorization,
  restrictTo,
};
