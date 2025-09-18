const { restrictToLoggedinUserOnly } = require("../middleware/auth");
const { URLShortner } = require("../model/urls");
const { User } = require("../model/user");
const express = require("express");

const router = express.Router();

router.get("/", restrictToLoggedinUserOnly, async (req, res) => {
  const result = await URLShortner.find({ createBy: req.user._id });
  return res.render("home", { shortURLs: result });
});

router.get("/signup/", (req, res) => {
  return res.render("signup");
});

router.get("/login/", (req, res) => {
  return res.render("login");
});

module.exports = router;
