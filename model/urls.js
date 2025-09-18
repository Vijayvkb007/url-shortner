const mongoose = require("mongoose");

const urlShortner = new mongoose.Schema(
  {
    shortURL: {
      type: String,
      required: true,
      unique: true,
    },
    OrigURL: {
      type: String,
      required: true,
    },
    ClickRate: {
      type: BigInt,
    },
    createBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
  },
  { timestamp: true }
);

const URLShortner = mongoose.model("url", urlShortner);

module.exports = { urlShortner, URLShortner };
