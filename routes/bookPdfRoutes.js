const express = require("express");
const router = express.Router();
const multer = require("multer");
const { uploadPdf, getBookPDF } = require("../controllers/pdfController");
const upload = multer({ dest: "uploads/" });
const auth = require("../middleware/authMiddleware");
const uploadFields = require("../middleware/uploadMiddleware");

router.post("/upload", uploadFields, uploadPdf);

router.get("/", getBookPDF);

module.exports = router;
