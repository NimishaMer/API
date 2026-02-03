const express = require('express')

const { getMethod } = require('../controller/index.controller')
const routes = express.Router();
routes.get("/", getMethod)
// routes.use("/user")
// routes.use("/product")
// routes.use("/cart")


routes.post("/add-user", addNewuser);

module.exports = routes;