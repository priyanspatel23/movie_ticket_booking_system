const User = require("../models/usermodel");
const bcrypt = require("bcrypt");

const loginPage = (req, res) => {
  res.render("login", { returnTo: req.query.returnTo || "" });
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.redirect("/login");

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.redirect("/login");

    res.cookie("user", user._id.toString(), {
      httpOnly: true,
      path: "/",
      maxAge: 24 * 60 * 60 * 1000
    });

    const isUIAdmin = req.body.role_selection === 'admin';
    const isDBAdmin = user.role === "admin" || user.isAdmin === true;

    if (isUIAdmin && !isDBAdmin) {
      console.log("Login Blocked: User tried to login as Admin but is not Admin in DB.");
      return res.redirect("/login");
    }

    if (isDBAdmin) {
      console.log("User IS admin. Setting admin cookie for:", user._id);
      res.cookie("admin", user._id.toString(), {
        httpOnly: true,
        path: "/",
        maxAge: 24 * 60 * 60 * 1000
      });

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

const registerPage = (req, res) => {
  res.render("register");
};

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
