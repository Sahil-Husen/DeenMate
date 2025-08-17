const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  addHadith,
  allHadith,
  getTodayHadith,
  deleteHadith,
} = require("../controllers/hadithController");

router.post("/addHadith", authMiddleware, addHadith);
router.get("/allHadith", authMiddleware, allHadith);
router.get("/getTodayHadith", authMiddleware, getTodayHadith);
router.delete("/deleteHadith", authMiddleware, deleteHadith);

module.exports = router;
