const hadithSchema = require("../models/hadithSchema");

// add hadith ********************
const addHadith = async (req, res) => {
  let { title, description } = req.body;

  try {
    if (!(title && description)) {
      return res.status(404).json({
        message: "please provide titel and description",
      });
    }

    title = title.trim().toLowerCase();
    const existing = await hadithSchema.findOne({ title });
    if (existing) {
      return res
        .status(409)
        .json({ message: "Hadith with this title already exits" });
    }

    const newHadith = await hadithSchema.create({
      title: title,
      description: description,
    });

    res.status(201).json({
      message: "Hadith Added Successfully",
      newHadith,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add Hadith",
      details: error.message,
    });
  }
};

// get all hadith ********************
const allHadith = async (req, res) => {
  try {
    const hadiths = await hadithSchema.find({}).sort({ date: -1 });
    res.json({
      message: "All hadith",
      hadiths,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch",
      message: error,
    });
  }
};

const getTodayHadith = async (req, res) => {
  try {
    // Get today's date range
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    // Find today's hadith based on createdAt timestamp
    const todayHadith = await hadithSchema.findOne({
      createdAt: { $gte: startOfDay, $lte: endOfDay },
    });

    if (!todayHadith) {
      return res.status(404).json({
        success: false,
        message: "No hadith found for today.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Today's Hadith fetched successfully.",
      data: todayHadith,
    });
  } catch (error) {
    console.error("Error fetching today's hadith:", error.message);
    res.status(500).json({
      success: false,
      message: "Internal server error. Failed to fetch today's hadith.",
      error: error.message,
    });
  }
};

// Delete Hadith

const deleteHadith = async (req, res) => {
  try {
    const { id } = req.params.id;
    await hadithSchema.findByIdAndDelete(id);
    res.status(201).json({
      message: "Hadith Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error,
    });
  }
};

module.exports = { addHadith, allHadith, getTodayHadith, deleteHadith };
