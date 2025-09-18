const { v4: uuidv4 } = require("uuid");
const { User } = require("../model/user");
const { getUser, setUser } = require("../service/auth");

async function handleUserSignUp(req, res) {
  const body = req.body;
  const user = await User.create({
    name: body.name,
    email: body.email,
    password: body.password,
  });
  return res.status(201).redirect("/");
}

async function handleUserLogin(req, res) {
  const body = req.body;
  const user = await User.findOne({
    email: body.email,
    password: body.password,
  });
  if (!user) return res.render("login", { error: "Invalid Password/email" });
  const token = setUser(user);
  res.cookie("uid", token);
  return res.status(201).redirect("/");
}

module.exports = { handleUserSignUp, handleUserLogin };
