const User = require("../models/usermodel");
const bcrypt = require("bcrypt");

// Show login page
const loginPage = (req, res) => {
  res.render("login", { returnTo: req.query.returnTo || "" });
};

// Login process
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.redirect("/login");

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.redirect("/login");

    // User cookie
    res.cookie("user", user._id.toString(), {
      httpOnly: true,
      path: "/",
      maxAge: 24 * 60 * 60 * 1000
    });

    // Check for admin role
    // Check for admin role
    // Check strict role if user selected Admin in UI
    const isUIAdmin = req.body.role_selection === 'admin';
    const isDBAdmin = user.role === "admin" || user.isAdmin === true;

    if (isUIAdmin && !isDBAdmin) {
      console.log("Login Blocked: User tried to login as Admin but is not Admin in DB.");
      return res.redirect("/login"); // Or render with error if possible, but redirect for now
    }

    if (isDBAdmin) {
      console.log("User IS admin. Setting admin cookie for:", user._id);
      res.cookie("admin", user._id.toString(), {
        httpOnly: true,
        path: "/",
        maxAge: 24 * 60 * 60 * 1000
      });

      // Redirect admin to dashboard
      const returnTo = req.body.returnTo;
      if (returnTo) {
        return res.redirect(returnTo);
      }
      return res.redirect("/admin/dashboard");
    }

    const returnTo = req.body.returnTo;
    if (returnTo) return res.redirect(returnTo);

    res.redirect("/home");
  } catch (err) {
    console.log(err);
    res.redirect("/login");
  }
};


// Show register page
const registerPage = (req, res) => {
  res.render("register");
};

// Register User
const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password, confirmpassword } = req.body;

    if (password !== confirmpassword) {
      console.log("Passwords do not match");
      return res.redirect("/register");
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log("User already exists");
      return res.redirect("/login");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      email,
      phone,
      password: hashedPassword,
      role: "user"
    });

    await newUser.save();
    console.log("User registered:", email);
    res.redirect("/login");
  } catch (err) {
    console.log(err);
    res.redirect("/register");
  }
};

module.exports = {
  loginPage,
  loginUser,
  registerPage,
  registerUser
};
