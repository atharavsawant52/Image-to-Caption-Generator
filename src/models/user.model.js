const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  username: {
    type: String,
    unique: true,
    required: true,
    trim: true,
  },

  password: String,
});

const userModel = mongoose.model("user",userSchema)

module.exports= userModel;