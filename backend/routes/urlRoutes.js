const express = require("express");

const router = express.Router();

const {

    createShortUrl,

    redirectUrl,

    getUrls,

    deleteUrl

} = require("../controllers/urlController");

// Create Short URL
router.post("/shorten", createShortUrl);

// Get All URLs
router.get("/urls", getUrls);

// Delete URL
router.delete("/delete/:id", deleteUrl);

// Redirect
router.get("/:shortCode", redirectUrl);

module.exports = router;
