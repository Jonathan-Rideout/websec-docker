const express = require("express");
const cors = require("cors");
const app = express()

app.use(cors());

app.get("/", (req, res) => {
  res.send("This is a test");
});

app.listen(3001, () => {
  console.log("Server is running")
});
