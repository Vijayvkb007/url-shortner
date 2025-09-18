const mongoose = require("mongoose");

const connectMongoDB = (url) =>
  mongoose
    .connect(url)
    .then(() => {
      console.log("MongoDB connected");
    })
    .catch((err) => console.log("Error", err));

module.exports = { connectMongoDB };
