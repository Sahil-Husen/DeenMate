const BookPDF = require("../models/pdfSchema");
const cloudinary = require("../config/cloudinary");

exports.uploadPdf = async (req, res) => {
  try {
    const pdf = await cloudinary.uploader.upload(req.files?.pdf?.[0]?.path, {
      resource_type: "raw",
    });

    const banner = await cloudinary.uploader.upload(
      req.files?.banner?.[0]?.path
    );

    const book = await BookPDF.create({
      title: req.body.title,
      description: req.body.description,
      rating: req.body.rating,
      pdfUrl: pdf.secure_url,
      banner: banner.secure_url,
    });

    res.status(201).json({
      message: "PDF & Banner Uploaded successfully",
      book,
    });
  } catch (error) {
    res.status(500).json({ message: "Upload failed", error: error.message });
  }
};

exports.getBookPDF = async (req, res) => {
  try {
    const books = await BookPDF.find().sort({ uploadedAt: -1 });
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: "Fetch failed", error: error.message });
  }
};
