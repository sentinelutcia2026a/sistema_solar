const express=require("express");
const app= express();
const path=require("path");

app.use(express.static(path.join(__dirname,"views/pages")));
app.set("view engine","ejs");
app.get("/",(req,res)=>{ //representa la ruta

res.render("pages/planetas");
});

app.use(express.static(path.join(__dirname,"views/pages")));
app.set("view engine","ejs");
app.get("/mercurio",(req,res)=>{ //representa la ruta
res.render("pages/mercurio");});

app.use(express.static(path.join(__dirname,"views/pages")));
app.set("view engine","ejs");
app.get("/venus",(req,res)=>{ //representa la ruta
res.render("pages/venus");});

app.use(express.static(path.join(__dirname,"views/pages")));
app.set("view engine","ejs");
app.get("/tierra",(req,res)=>{ //representa la ruta
res.render("pages/tierra");});

app.use(express.static(path.join(__dirname,"views/pages")));
app.set("view engine","ejs");
app.get("/marte",(req,res)=>{ //representa la ruta
res.render("pages/marte");});

app.use(express.static(path.join(__dirname,"views/pages")));
app.set("view engine","ejs");
app.get("/jupiter",(req,res)=>{ //representa la ruta
res.render("pages/jupiter");});

app.use(express.static(path.join(__dirname,"views/pages")));
app.set("view engine","ejs");
app.get("/saturno",(req,res)=>{ //representa la ruta
res.render("pages/saturno");});


app.use(express.static(path.join(__dirname,"views/pages")));
app.set("view engine","ejs");
app.get("/urano",(req,res)=>{ //representa la ruta
res.render("pages/urano");});

app.use(express.static(path.join(__dirname,"views/pages")));
app.set("view engine","ejs");
app.get("/neptuno",(req,res)=>{ //representa la ruta
res.render("pages/neptuno");});


const server=app.listen(4000,function(){console.log ("listening to port 4000")
console.log("hola mundo")
});