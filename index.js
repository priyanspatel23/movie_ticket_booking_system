const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");

const userRoutes = require("./routes/user.routes");
const adminRoutes = require("./routes/admin.routes");

const app = express();

// DB
mongoose.connect("mongodb://127.0.0.1:27017/movie-booking")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes
app.use("/", userRoutes);
app.use("/admin", adminRoutes);

// Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
