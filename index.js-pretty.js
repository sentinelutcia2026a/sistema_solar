const express = require("express");
const app = express();
const path = require("path");
app.use(express.static(path.join(__dirname, "views/pages")));
app.set("view engine", "ejs");
app.get("/", (req, res) => {
  res.render("pages/planetas");
});
app.use(express.static(path.join(__dirname, "views/pages")));
app.set("view engine", "ejs");
app.get("/mercurio", (req, res) => {
  res.render("pages/mercurio");
});
app.use(express.static(path.join(__dirname, "views/pages")));
app.set("view engine", "ejs");
app.get("/venus", (req, res) => {
  res.render("pages/venus");
});
app.use(express.static(path.join(__dirname, "views/pages")));
app.set("view engine", "ejs");
app.get("/tierra", (req, res) => {
  res.render("pages/tierra");
});
app.use(express.static(path.join(__dirname, "views/pages")));
app.set("view engine", "ejs");
app.get("/marte", (req, res) => {
  res.render("pages/marte");
});
app.use(express.static(path.join(__dirname, "views/pages")));
app.set("view engine", "ejs");
app.get("/jupiter", (req, res) => {
  res.render("pages/jupiter");
});
app.use(express.static(path.join(__dirname, "views/pages")));
app.set("view engine", "ejs");
app.get("/saturno", (req, res) => {
  res.render("pages/saturno");
});
app.use(express.static(path.join(__dirname, "views/pages")));
app.set("view engine", "ejs");
app.get("/urano", (req, res) => {
  res.render("pages/urano");
});
app.use(express.static(path.join(__dirname, "views/pages")));
app.set("view engine", "ejs");
app.get("/neptuno", (req, res) => {
  res.render("pages/neptuno");
});
const server = app.listen(4000, function () {
  console.log("listening to port 4000");
  console.log("hola mundo");
});
