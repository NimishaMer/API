require("dotenv").config();
const express = require("express");
const app = express();

const dbconnect = require("./config/dbconnect");
dbconnect();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ✅ correct static path
app.use("/uploads", express.static("src/uploads"));

// routes
app.use("/api", require("./routes/index.routes"));

const port = 9999;
app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
