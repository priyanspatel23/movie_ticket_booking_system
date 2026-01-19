const Movie = require("../models/movie.model");
const Theater = require("../models/theater.model");
const Show = require("../models/show.model");
const Booking = require("../models/booking.model");
const Screen = require("../models/screen.model");

// Admin Dashboard
// Admin Dashboard
const dashboard = async (req, res) => {
  try {
    const movies = await Movie.countDocuments();
    const theaters = await Theater.countDocuments();
    const shows = await Show.countDocuments();
    const bookings = await Booking.countDocuments();
    const customers = await require("../models/usermodel").countDocuments({ role: "user" });

    const recentBookings = await Booking.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("user")
      .populate({
        path: "show",
        populate: {
          path: "movie theater"
        }
      });

    res.render("admin/dashboard", {
      movies,
      theaters,
      shows,
      bookings,
      customers,
      recentBookings,
      user: req.user
    });
  } catch (err) {
    console.log(err);
    res.render("admin/dashboard", {
      movies: 0,
      theaters: 0,
      shows: 0,
      bookings: 0,
      customers: 0,
      recentBookings: [],
      user: req.user
    });
  }
};

// Movies
const movies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.render("admin/movies", { movies, user: req.user });
  } catch (err) {
    console.log(err);
    res.render("admin/movies", { movies: [], user: req.user });
  }
};

// Add Movie (Page)
const addMovie = (req, res) => {
  res.render("admin/addmovie", { user: req.user });
};

// Add Movie (Logic)
const saveMovie = async (req, res) => {
  try {
    console.log("--- SAVE MOVIE ATTEMPT ---");
    console.log("Data received:", req.body);
    console.log("File received:", req.file);

    if (req.file) {
      req.body.poster = "/uploads/" + req.file.filename;
    }

    const movie = new Movie(req.body);
    await movie.save();
    console.log("Movie saved successfully:", movie);

    res.redirect("/admin/movies");
  } catch (err) {
    console.log("ERROR SAVING MOVIE:", err);
    res.redirect("/admin/movies/add");
  }
};

const editMovie = (req, res) => {
  res.render("admin/editmovie");
};

// Theaters
const theaters = async (req, res) => {
  try {
    const theaters = await Theater.find();
    res.render("admin/theaters", { theaters, user: req.user });
  } catch (err) {
    console.log(err);
    res.render("admin/theaters", { theaters: [], user: req.user });
  }
};

// Add Theater (Page)
const addTheater = (req, res) => {
  res.render("admin/addtheater", { user: req.user });
};

// Add Theater (Logic)
const saveTheater = async (req, res) => {
  try {
    const theater = new Theater(req.body);
    await theater.save();
    res.redirect("/admin/theaters");
  } catch (err) {
    console.log(err);
    res.redirect("/admin/theaters/add");
  }
};

const editTheater = (req, res) => {
  res.render("admin/edittheater");
};

// Screens
const screens = async (req, res) => {
  try {
    const screens = await Screen.find().populate("theater");
    res.render("admin/screens", { screens, user: req.user });
  } catch (err) {
    console.log(err);
    res.render("admin/screens", { screens: [], user: req.user });
  }
};

// Add Screen (Page)
const addScreen = async (req, res) => {
  try {
    const theaters = await Theater.find();
    res.render("admin/addscreen", { theaters, user: req.user });
  } catch (err) {
    console.log(err);
    res.redirect("/admin/screens");
  }
};

// Add Screen (Logic)
const saveScreen = async (req, res) => {
  try {
    const screen = new Screen(req.body);
    await screen.save();
    res.redirect("/admin/screens");
  } catch (err) {
    console.log(err);
    res.redirect("/admin/screens/add");
  }
};

// Shows
const shows = async (req, res) => {
  try {
    const shows = await Show.find().populate("movie").populate("theater");
    const movies = await Movie.find();
    const theaters = await Theater.find();
    res.render("admin/shows", { shows, movies, theaters, user: req.user });
  } catch (err) {
    console.log(err);
    res.render("admin/shows", { shows: [], movies: [], theaters: [], user: req.user });
  }
};

// Add Show (Logic)
const addShow = async (req, res) => {
  try {
    const show = new Show(req.body);
    await show.save();
    res.redirect("/admin/shows");
  } catch (err) {
    console.log(err);
    res.redirect("/admin/shows");
  }
};

// Bookings
const bookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("user").populate("show");
    res.render("admin/bookings", { bookings, user: req.user });
  } catch (err) {
    console.log(err);
    res.render("admin/bookings", { bookings: [], user: req.user });
  }
};

// Customers
const customers = async (req, res) => {
  try {
    const customers = await require("../models/usermodel").find({ role: "user" });
    res.render("admin/customers", { customers, user: req.user });
  } catch (err) {
    console.log(err);
    res.render("admin/customers", { customers: [], user: req.user });
  }
};
// Profile Page
const profile = (req, res) => {
  res.render("admin/profile", { user: req.user });
};

// Update Profile Logic
const updateProfile = async (req, res) => {
  try {
    console.log("--- ADMIN PROFILE UPDATE ---");
    console.log("User ID:", req.user._id);
    console.log("Body:", req.body);

    const { name, email, phone } = req.body;
    const User = require("../models/usermodel");

    const updatedUser = await User.findByIdAndUpdate(req.user._id, { name, email, phone }, { new: true });
    console.log("Updated User:", updatedUser);

    res.redirect("/admin/profile");
  } catch (err) {
    console.error("PROFILE UPDATE ERROR:", err);
    res.redirect("/admin/profile");
  }
};

module.exports = {
  dashboard,
  profile,
  updateProfile,

  movies,
  addMovie,
  saveMovie,
  editMovie,

  theaters,
  addTheater,
  saveTheater,
  editTheater,

  shows,
  addShow,
  bookings,
  customers,

  screens,
  addScreen,
  saveScreen,
};
