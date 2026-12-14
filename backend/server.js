const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const urlRoutes = require("./routes/urlRoutes");
const { redirectUrl } = require("./controllers/urlController");

dotenv.config();
connectDB();

const app = express();

const corsOrigin = process.env.CLIENT_URL?.trim();
app.use(cors(corsOrigin ? { origin: corsOrigin } : undefined));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Link Shortener Backend Running...");
});

// API Routes
app.use("/api", urlRoutes);

// Redirect Route (registered after API routes to avoid shadowing)
app.get("/:shortCode", redirectUrl);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});
