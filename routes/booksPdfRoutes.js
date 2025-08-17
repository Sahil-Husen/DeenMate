const express = require("express");
const { addBook, getBookWithCategory } = require("../controllers/bookController");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

// ✅ call single("pdf") here
router.post("/bookAdd", upload.single("pdf"), addBook);
router.get("/getBook", getBookWithCategory);

module.exports = router;
// 10 August 2025