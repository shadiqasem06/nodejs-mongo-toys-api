const mongoose = require("mongoose");

const toySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    info: { type: String, required: true },
    category: { type: String, required: true },
    img_url: { type: String, default: "" },
    price: { type: Number, required: true },
    user_id: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("toys", toySchema);
