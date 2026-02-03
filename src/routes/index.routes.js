const express = require("express");
const routes = express.Router();

const { getMethod, addNewuser } = require("../controller/index.controller");
const uploadImage = require("../middleware/uploadmiddleware");

routes.get("/", getMethod);

routes.post(
  "/add-user",
  uploadImage.single("profileImage"),
  addNewuser
);

module.exports = routes;
