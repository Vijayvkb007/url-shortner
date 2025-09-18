const { nanoid } = require("nanoid");
const { URLShortner } = require("../model/urls");

// to stringify BigInt when sent as json
BigInt.prototype.toJSON = function () {
  return this.toString();
};

async function handleGetAllReq(req, res) {
  const result = await URLShortner.find({ createBy: req.user._id });
  return res.status(200).render("list", {
    shortURLs: result,
  });
}

async function handleRedirect(req, res) {
  const shortURL = req.params.shortURL;
  const result = await URLShortner.findOneAndUpdate(
    { shortURL: shortURL },
    { $inc: { ClickRate: 1 } },
    { new: true }
  );
  if (!result) return res.status(404).json({ err: "Error finding the map" });
  return res.redirect(301, result.OrigURL);
}

async function handleAnalytics(req, res) {
  const shortURL = req.params.shortURL;
  const result = await URLShortner.findOne({ shortURL: shortURL });
  if (!result) return res.status(400).json({ err: "Mapping don't exist" });
  return res.status(200).json(result);
}

async function handleCreation(req, res) {
  const OrigURL = req.body.OrigURL;
  const shortURL = nanoid(8);
  const result = await URLShortner.create({
    shortURL: shortURL,
    OrigURL: OrigURL,
    ClickRate: 0,
    createBy: req.user._id,
  });
  if (!result)
    res.status(400).json({
      err: "Some Error occured while creation",
    });

  return res.status(201).redirect("/");
}

module.exports = {
  handleCreation,
  handleGetAllReq,
  handleRedirect,
  handleAnalytics,
};
