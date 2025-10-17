const express = require("express");
const bodyParser = require("body-parser");
const app = express();

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index");
});

app.post("/result", (req, res) => {
  const { name, course, score, reason } = req.body;
  res.render("result", { name, course, score, reason });
});

app.listen(8000, () => {
  console.log("Server running at http://localhost:8000");
});
