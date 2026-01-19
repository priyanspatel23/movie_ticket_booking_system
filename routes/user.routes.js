const express = require("express");
const router = express.Router();

const {
  dashboard,
  moviesPage,
  movieDetails,
  selectSeats,
  bookTicket,
  myBookings,

  profilePage,
  editProfile,
  updateProfile,
  changePasswordPage,
  updatePassword,
  logoutUser,
  welcomePage,
  cancelBooking
} = require("../controllers/user.controller");

const { loginPage, loginUser, registerPage, registerUser } = require("../controllers/auth.controller");
const { checkUser } = require("../middleware/auth");

// Login
router.get("/login", loginPage);
router.post("/login", loginUser);

// Register
router.get("/register", registerPage);
router.post("/registeruser", registerUser);

// Dashboard
router.get("/", loginPage);
router.get("/home", checkUser, dashboard);

// Movies
router.get("/movies", checkUser, moviesPage);
router.get("/movie/:id", checkUser, movieDetails);

// Seats
router.get("/selectseats/:id", checkUser, selectSeats);
router.post("/bookticket", checkUser, bookTicket);

// Bookings
router.get("/mybookings", checkUser, myBookings);
router.get("/cancelbooking/:id", checkUser, cancelBooking);

// Profile
router.get("/profile", checkUser, profilePage);
router.get("/editprofile", checkUser, editProfile);
router.post("/editprofile", checkUser, updateProfile);

// Password
router.get("/changepassword", checkUser, changePasswordPage);
router.post("/updatepassword", checkUser, updatePassword);

// Logout
router.get("/logout", logoutUser);

module.exports = router;
