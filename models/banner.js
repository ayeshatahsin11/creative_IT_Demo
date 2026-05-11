const mongoose = require("mongoose");

const bannerSchema = new mongoose.Schema(
  {
    video: {
      type: String,
      required: true,
    },

    urlLink: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Banner", bannerSchema);