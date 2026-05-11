const express = require("express");
const router = express.Router();

const Banner = require("../models/banner");
const upload = require("../middleware/upload");

router.post(
  "/create-banner",
  upload.single("video"),
  async (req, res) => {
    try {
      const { urlLink } = req.body;

      const banner = await Banner.create({
        video: req.file.path,
        urlLink,
      });

      res.status(201).json({
        success: true,
        message: "Banner created successfully",
        data: banner,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);
router.get("/banners", async (req, res) => {
  try {
    const banners = await Banner.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: banners.length,
      data: banners,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;

