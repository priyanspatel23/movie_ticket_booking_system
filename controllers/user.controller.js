const Movie = require("../models/movie.model");
const Show = require("../models/show.model");
const Booking = require("../models/booking.model");
const User = require("../models/usermodel");
const sendTicket = require("../utils/sendTicket");


// Welcome Page
// Welcome Page
const welcomePage = (req, res) => {
  res.render("welcome");
};

// Dashboard
const dashboard = async (req, res) => {
  try {
    const movies = await Movie.find().limit(6);
    res.render("user/dashboard", {
      user: req.user,
      movies
    });
  } catch (err) {
    console.log(err);
    res.render("user/dashboard", {
      user: null,
      movies: []
    });
  }
};

// All Movies
const moviesPage = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.render("user/movies", { movies, user: req.user });
  } catch (err) {
    console.log(err);
    res.render("user/movies", { movies: [], user: req.user });
  }
};

// Movie Details
const movieDetails = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    const shows = await Show.find({ movie: movie._id });
    res.render("user/moviedetails", { movie, shows, user: req.user });
  } catch (err) {
    console.log(err);
    res.redirect("/movies");
  }
};

// Select Seats
const selectSeats = async (req, res) => {
  try {
    const show = await Show.findById(req.params.id).populate("theater");
    if (!show) {
      return res.redirect("/movies");
    }
    res.render("user/selectseats", { show, user: req.user });
  } catch (err) {
    console.log(err);
    res.redirect("/movies");
  }
};

// Book Ticket
const bookTicket = async (req, res) => {
  try {
    const { showId, seats, email } = req.body; // Extract email from form
    const show = await Show.findById(showId).populate("movie").populate("theater");

    const seatArray = Array.isArray(seats) ? seats : [seats];
    const totalAmount = show.price * seatArray.length;

    const booking = new Booking({
      user: req.user._id,
      show: showId,
      seats: seatArray,
      totalAmount: totalAmount,
      bookingStatus: "confirmed"
    });

    await booking.save();

    // Update booked seats in Show
    show.bookedSeats.push(...seatArray);
    await show.save();

    // Send Ticket Email
    const targetEmail = email || req.user.email; // Use form email or fallback to profile email
    if (targetEmail) {
      // Use the new sendBookingEmail function from the exported object
      try {
        await sendTicket.sendBookingEmail(targetEmail, {
          name: req.user.name,
          movieName: show.movie.title,
          poster: show.movie.poster,
          theaterName: show.theater.name,
          showDate: show.showDate.toDateString(),
          showTime: show.showTime,
          seats: seatArray,
          price: totalAmount
        });
      } catch (emailErr) {
        console.log("Email sending failed (likely invalid credentials):", emailErr.message);
      }
    }

    // SMS Notification removed as per user request (file deleted)

    res.redirect("/mybookings");
  } catch (err) {
    console.log(err);
    res.redirect("/");
  }
};

// My Bookings
const myBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate({
        path: "show",
        populate: {
          path: "movie theater"
        }
      });

    res.render("user/mybookings", { bookings, user: req.user });
  } catch (err) {
    console.log(err);
    res.render("user/mybookings", { bookings: [], user: req.user });
  }
};

// Cancel Booking
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("show")
      .populate("user"); // Populate User

    if (booking.bookingStatus === "cancelled") {
      return res.redirect("/mybookings");
    }

    // Remove seats from Show (Fetch details for email)
    const show = await Show.findById(booking.show._id)
      .populate("movie")
      .populate("theater");

    show.bookedSeats = show.bookedSeats.filter(seat => !booking.seats.includes(seat));
    await show.save();

    // Update Booking Status
    booking.bookingStatus = "cancelled";
    await booking.save();

    // Send Cancellation Email
    if (booking.user && booking.user.email) {
      try {
        await sendTicket.sendCancellationEmail(booking.user.email, {
          name: booking.user.name,
          movieName: show.movie.title,
          poster: show.movie.poster,
          theaterName: show.theater.name,
          showDate: show.showDate.toDateString(),
          showTime: show.showTime,
          seats: booking.seats,
          price: booking.totalAmount
        });
        console.log("Cancellation email sent to:", booking.user.email);
      } catch (emailErr) {
        console.log("Failed to send cancellation email:", emailErr.message);
      }
    } else {
      console.log("❌ SKIPPING EMAIL: Booking has no associated user or email.", booking);
    }

    res.redirect("/mybookings");
  } catch (err) {
    console.log(err);
    res.redirect("/mybookings");
  }
};

// Profile
const profilePage = async (req, res) => {
  res.render("user/profile", { user: req.user });
};

// Edit Profile Page
const editProfile = (req, res) => {
  res.render("user/editprofile", { user: req.user });
};

// Update Profile Logic
const updateProfile = async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    await User.findByIdAndUpdate(req.user._id, { name, email, phone });
    res.redirect("/profile");
  } catch (err) {
    console.log(err);
    res.redirect("/editprofile");
  }
};

// Change Password Page
const changePasswordPage = (req, res) => {
  res.render("user/changepassword", { user: req.user });
};

// Update Password Logic
const updatePassword = async (req, res) => {
  try {
    const { oldpassword, newpassword, confirmpassword } = req.body;
    const user = await User.findById(req.user._id);

    const match = await require("bcrypt").compare(oldpassword, user.password);
    if (!match) {
      console.log("Old password incorrect");
      return res.redirect("/changepassword");
    }

    if (newpassword !== confirmpassword) {
      console.log("Passwords do not match");
      return res.redirect("/changepassword");
    }

    user.password = await require("bcrypt").hash(newpassword, 10);
    await user.save();
    res.redirect("/profile");
  } catch (err) {
    console.log(err);
    res.redirect("/changepassword");
  }
};

// Logout
const logoutUser = (req, res) => {
  res.clearCookie("user");
  res.clearCookie("admin");
  res.redirect("/login");
};

module.exports = {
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
};
