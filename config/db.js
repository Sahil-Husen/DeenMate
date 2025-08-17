const mongoose = require("mongoose");
require("dotenv").config(); // Make sure dotenv is loaded here

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL_PRO, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("DataBase Connected Successfully");
  } catch (error) {
    console.error("Error in connecting DB:", error);
  }
};

module.exports = connectDB;
