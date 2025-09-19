const express = require("express");
const path = require("path");
const app = express();
const PORT = 8000;

const cookieParser = require("cookie-parser");

const { checkForAuthorization, restrictTo } = require("./middleware/auth");

const { urlRoute, redirectRoute } = require("./router/urls");
const userRoute = require("./router/user");
const staticRoute = require("./router/staticRouter");

const { connectMongoDB } = require("./connection");

connectMongoDB("mongodb://127.0.0.1:27017/url-shortner");

/**
 * Set View Engine for Server side rendering
 */
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

/**
 * Add Middlewares, custom / inbuilt
 */
app.use(express.json());
app.use(express.urlencoded());
app.use(express.raw());
app.use(cookieParser());
app.use(checkForAuthorization);

/**
 * Routes to application
 */
app.use("/", staticRoute);
app.use("/user/", userRoute);
app.use("/url/", restrictTo(["NORMAL", "ADMIN"]), urlRoute);
app.use("/redirect/", redirectRoute);

/**
 * Listen to Server
 */
app.listen(PORT, () => console.log(`Server has started at port: ${PORT}`));
