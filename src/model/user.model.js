
const mongoose = require("mongoose");

const userSchema = mongoose.Schema(
  {
    firstname: {
      type: String,
    },
    lastname: {
      type: String,
    },
    email: {
      type: String,
    },
    password: {
      type: String,
    },
    gender: {
      type: String,
      enum:['Male','Female']
    },
    mobileNo: {
      type: String,
    },
    profileImage: {
      type: String,
    },
    DOB: {
      type: Date,
    },
  },
  {
    timestamps: true,
    versionkey: false
  },
);

module.exports = mongoose.model('user', userSchema)
