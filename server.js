const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/surbhi");

const db = mongoose.connection;
db.once("error", (error) =>
    console.error("Db is not connected", error));
db.once("open", () =>
    console.log("database created successfully")
)

const registerRoutes = require("./Routes/registerRoutes");
app.use("/api", registerRoutes)

const loginRoutes = require("./Routes/loginRoutes");
app.use("/api", loginRoutes)


app.listen(4000, () =>
    console.log("server started on port 4000"));