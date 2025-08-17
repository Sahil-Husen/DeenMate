const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: String,
  language: [String],
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },
  coverImage: String,
  description: String,
  pages: Number,
  formats: {
    pdf: String,
    audio: String,
  },
  isDownloadable: Boolean,
  isTopPicked: Boolean,
  isPremium: Boolean,
  tags: [String],
});

module.exports = mongoose.model("Book", bookSchema);
