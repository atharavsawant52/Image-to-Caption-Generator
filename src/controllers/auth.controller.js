const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs")
async function registerController(req, res) {
  const { username, password } = req.body;

  const isuserExist = await userModel.findOne({ username });

  if (isuserExist) {
    return res.json({
      message: "User already Exist...",
    });
  }

  const user = await userModel.create({
    username,
    password: await bcrypt.hash(password, 10),
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRETKEY);

  res.cookie("token", token);

  res.status(201).json({
    message: "User Register Successfully...",
    user,
  });
}

async function loginController(req, res) {
  const { username, password } = req.body;

  const userExist = await userModel.findOne({ username });

  if (!userExist) {
    return res.json({
      message: "Usename Not Found",
    });
  }

  const passwordValid = await bcrypt.compare(password, userExist.password);

  if (!passwordValid) {
    return res.json({
      message: "Password is Incorrect...",
    });
  }

  const token = jwt.sign({ id: userExist._id }, process.env.JWT_SECRETKEY);

  res.cookie("token", token);

  res.json({
    message: "User Login Successfully...",
  });
}

module.exports = { registerController, loginController };
