const crypto = require("crypto");
const mongoose = require("mongoose");
const Url = require("../models/Url");

const MAX_URL_LENGTH = 2048;
const MAX_SHORTCODE_ATTEMPTS = 5;

const isValidHttpUrl = (value) => {
  if (typeof value !== "string" || value.length > MAX_URL_LENGTH) return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const generateShortCode = () =>
  crypto.randomBytes(6).toString("base64url").slice(0, 7);

const buildShortUrl = (req, shortCode) => {
  const configuredBase = process.env.BASE_URL?.trim().replace(/\/+$/, "");
  const baseUrl = configuredBase || `${req.protocol}://${req.get("host")}`;
  return `${baseUrl}/${shortCode}`;
};

const formatUrl = (req, url) => ({
  _id: url._id,
  originalUrl: url.originalUrl,
  shortCode: url.shortCode,
  shortUrl: buildShortUrl(req, url.shortCode),
  clicks: url.clicks,
  createdAt: url.createdAt,
});

exports.createShortUrl = async (req, res) => {
  try {
    const rawUrl = req.body?.originalUrl;
    const originalUrl = typeof rawUrl === "string" ? rawUrl.trim() : "";

    if (!isValidHttpUrl(originalUrl)) {
      return res.status(400).json({
        message: `Please provide a valid http:// or https:// URL (max ${MAX_URL_LENGTH} chars).`,
      });
    }

    let url = null;
    for (let attempt = 0; attempt < MAX_SHORTCODE_ATTEMPTS; attempt += 1) {
      const shortCode = generateShortCode();
      try {
        url = await Url.create({ originalUrl, shortCode });
        break;
      } catch (err) {
        if (err.code === 11000 && attempt < MAX_SHORTCODE_ATTEMPTS - 1) {
          continue;
        }
        throw err;
      }
    }

    return res.status(201).json(formatUrl(req, url));
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};

exports.redirectUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;
    if (!shortCode || shortCode === "favicon.ico" || shortCode === "api") {
      return res.status(404).json({ message: "URL Not Found" });
    }

    const url = await Url.findOneAndUpdate(
      { shortCode },
      { $inc: { clicks: 1 } },
      { new: true }
    );

    if (!url) {
      return res.status(404).json({ message: "URL Not Found" });
    }

    if (!isValidHttpUrl(url.originalUrl)) {
      return res.status(400).json({
        message: "Stored URL has an unsupported protocol",
      });
    }

    return res.redirect(url.originalUrl);
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};

exports.getUrls = async (req, res) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 });
    return res.json(urls.map((url) => formatUrl(req, url)));
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};

exports.deleteUrl = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid URL ID" });
    }

    const deleted = await Url.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "URL Not Found" });
    }

    return res.json({ message: "Deleted Successfully", id });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};
