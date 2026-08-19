const express = require("express");
const mongoose = require("mongoose");

const app = express();

const port = 8080;

mongoose.connect("mongodb+srv://shawkanchan580_db_user:<db_password>@cluster0.nrfiwmn.mongodb.net/?appName=Cluster0")
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.log(err);
    });

app.set("view engine", "ejs");

app.get("/", (req, res) => {
    res.render("home");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});