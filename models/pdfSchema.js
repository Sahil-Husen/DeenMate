const mongoose = require("mongoose");

const pdfSchema = mongoose.Schema({
  title: String,
  description: String,
  pdfUrl: String,
  banner: String,
  rating: Number,
  uploadedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("BookPDF", pdfSchema);
