const { StatusCodes } = require("http-status-codes");
const User = require("../model/user.model");
const bcrypt = require("bcrypt");

exports.getMethod = (req, res) => {
  return res.status(200).json({
    message: "GET API working",
    error: false,
  });
};

exports.addNewuser = async (req, res) => {
  try {
    const imagePath = req.file ? `/uploads/${req.file.filename}` : "";
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    const newUser = await User.create({
      ...req.body,
      password: hashedPassword,
      profileImage: imagePath,
    });

    return res.status(StatusCodes.CREATED).json({
      message: "User added successfully",
      user: newUser,
    });
  } catch (error) {
    console.log(error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: "Server error",
      error: error.message,
    });
  }
};
