const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const urlRoutes = require("./routes/urlRoutes");

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

// API Routes
app.use("/api", urlRoutes);

// Redirect Route
app.use("/", urlRoutes);

app.get("/", (req, res) => {
    res.send("Link Shortener Backend Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});