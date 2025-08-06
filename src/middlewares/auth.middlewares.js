const express = require("express");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

const authMiddlewares = async (req, res,next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Token Unauthroized (Login in First)",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRETKEY);
    const user = await userModel.findOne({_id:decoded.id})
    req.user=user
    next();
  } catch (error) {
     return res.json({
      message: "Token are invalid",
    });
  }
};

module.exports= authMiddlewares;