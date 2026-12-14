const express = require("express");
const {
  createShortUrl,
  getUrls,
  deleteUrl,
} = require("../controllers/urlController");

const router = express.Router();

// Create Short URL
router.post("/shorten", createShortUrl);

// Get All URLs
router.get("/urls", getUrls);

// Delete URL
router.delete("/delete/:id", deleteUrl);

module.exports = router;
