const User = require("../models/usermodel");

const checkUser = async (req, res, next) => {
  console.log("--- CheckUser Middleware ---");
  console.log("Cookies:", req.cookies);

  if (!req.cookies.user) {
    console.log("No user cookie found. Redirecting to Login.");
    return res.redirect(`/login?returnTo=${encodeURIComponent(req.originalUrl)}`);
  }

  const user = await User.findById(req.cookies.user);
  if (!user) {
    console.log("User cookie exists but User not found in DB. Redirecting.");
    return res.redirect(`/login?returnTo=${encodeURIComponent(req.originalUrl)}`);
  }

  console.log("User authenticated:", user.email);
  req.user = user;
  next();
};

module.exports = { checkUser };
