const mongoose = require("mongoose");

module.exports = async () => {
  console.log("DB: trying to connect...");
  mongoose.set("strictQuery", true);
  await mongoose.connect(process.env.MONGO_URI);
  console.log("DB: Mongo connected");
};
