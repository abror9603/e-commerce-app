require("dotenv").config();

const express = require("express");
const session = require("express-session");
const path = require("path");
const {engine} = require("express-handlebars");
const methodOverride = require("method-override");

const authRouter = require("./routes/auth");
const productRouter = require("./routes/product");
const cartRouter = require("./routes/cart");
const orderRouter = require('./routes/order');
const mainRouter = require("./routes/main");
const app = express();

app.engine(".hbs", engine({extname: ".hbs"}));
app.set("view engine", ".hbs");
app.set("views", "views");

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));
app.use(session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: true
}));

app.use(authRouter);
app.use(productRouter);
app.use(cartRouter);
app.use(orderRouter);
app.use(mainRouter);

app.get("/dashboard", (req, res) => {
    if(!req.session.user) return res.redirect("/login");
    res.render("dashboard", {user:req.session.user})
});


app.use((req, res, next) => {
    res.status(404).render('404', {title: "Not found page"});
})

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on PORT:" + PORT);
});