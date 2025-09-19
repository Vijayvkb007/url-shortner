const express = require("express");
const {
  handleCreation,
  handleGetAllReq,
  handleRedirect,
  handleAnalytics,
} = require("../controller/urls");
const { restrictTo } = require("../middleware/auth");

const urlRoute = express.Router();
const redirectRoute = express.Router();

urlRoute.get("/all", restrictTo(["ADMIN"]), handleGetAllReq);
urlRoute.route("/").post(handleCreation);
redirectRoute.get("/:shortURL", handleRedirect);
urlRoute.get("/analytics/:shortURL", handleAnalytics);

module.exports = { urlRoute, redirectRoute };
