const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const dns = require('node:dns'); dns.setServers(['1.1.1.1', '8.8.8.8'])
dotenv.config();

const app = express();

app.use(express.json());

app.use("/uploads", express.static("uploads"));


mongoose.connect(process.env.DATABASE_URL)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

const apiRoutes = require("./api/index.js");

app.use("/api/users", apiRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

