const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();

const connectDB = require("./config/db");

const toysRoutes = require("./routes/toys");
const usersRoutes = require("./routes/users");

const app = express();


app.set("json spaces", 2);

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => res.json({ msg: "API works" }));

app.use("/toys", toysRoutes);
app.use("/users", usersRoutes);

connectDB()
  .then(() => {
    const port = process.env.PORT || 3001;
    app.listen(port, () => console.log("Server running", port));
  })
  .catch((err) => console.log("DB error:", err.message));
