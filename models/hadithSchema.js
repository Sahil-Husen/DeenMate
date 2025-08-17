const mongoose = require("mongoose");

const hadithSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    arabic: { type: String },
    translation: { type: String },
  },
     { timestamps: true,} 
);

module.exports = mongoose.model("hadithSchema", hadithSchema);
