const Book = require("../models/bookSchema");
const cloudinary = require("../config/cloudinary");
const fs = require("fs");

const addBook = async (req, res) => {
  try {
    let pdfUrl = " ";

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        resource_type: "raw",
        folder: "books/pdf",
      });
      pdfUrl = await result.secure_url;

      fs.unlinkSync(req.file.path);
    } else if (req.body.pdfUrl) {
      pdfUrl = req.body.pdfUrl;
    }

    const newBook = await Book.create({
      title: req.body.title,
      author: req.body.author,
      language: req.body.language,
      categoryId: req.body.categoryId,
      description: req.body.description,
      pages: req.body.pages,
      formats: { pdf: pdfUrl, audio: req.body.audio },
      isDownloadable: req.body.isDownloadable,
      isTopPicked: req.body.isTopPicked,
      isPremium: req.body.isPremium,
      tags: req.body.tags,
    });

    res.status(201).json({ message: "Book added successfully", book: newBook });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const getBookWithCategory = async (req, res) => {
  try {
    const books = await Book.find()
      .populate("categoryId", "name description id")
      .lean();

    res.status(200).json({ totalBooks: books.length, books });
  } catch (error) {
    res.status(501).json({
      message: "Server error during fetching the book with category",
      error: error.message,
    });
  }
};

module.exports = { addBook, getBookWithCategory };

// 10 Aug 2025
