const express = require("express");
const {
  addCategory,
  getCategories,
} = require("../controllers/categoryController");

const router = express.Router();

router.post("/add", addCategory); // POST /api/category/add
router.get("/all", getCategories); // GET /api/category/all

module.exports = router;
