const banner = require("../models/bannerSchema");

exports.addBanner = async (req, res) => {
  const title = req.body;
  const banner = req.file.banner;
  try {
    const newBanner = banner.create({
      title: title,
      imageUrl: banner,
    });

    res.status(201).json({
      message: "Banner Uploaded Successful",
      newBanner,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong! During upload banner",
    });
  }
};

// get banner

exports.getBanner = async (req, res) => {
  const newBanner = banner.find().sort({ createdat: -1 });
  res.status(201).json({
    message: "Banner fetched Successfully",
    newBanner,
  });
};
