const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const urlRoutes = require("./routes/urlRoutes");
const { redirectUrl } = require("./controllers/urlController");

dotenv.config();

const app = express();

// Trust reverse proxy headers (e.g., x-forwarded-proto on Vercel)
app.set("trust proxy", 1);

const corsOrigin = process.env.CLIENT_URL?.trim();
app.use(cors(corsOrigin ? { origin: corsOrigin } : undefined));
app.use(express.json());

// Ensure MongoDB connection is ready (important for serverless cold starts)
app.use(async (req, res, next) => {
  if (req.path === "/api/health" || req.path === "/") {
    return next();
  }
  try {
    await connectDB();
    return next();
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    return res.status(500).json({
      message: "Database connection failed. Please check MONGO_URI.",
    });
  }
});

app.get("/", (req, res) => {
  res.send("Link Shortener Backend Running...");
});

app.get("/api/health", async (req, res) => {
  try {
    await connectDB();
    return res.json({ status: "ok" });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
});

// API Routes
app.use("/api", urlRoutes);

// Redirect Route (registered after API routes to avoid shadowing)
app.get("/:shortCode", redirectUrl);

const PORT = process.env.PORT || 5000;

if (require.main === module) {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server Running on Port ${PORT}`);
      });
    })
    .catch((error) => {
      console.error("Failed to start server:", error.message);
      process.exit(1);
    });
}

module.exports = app;
