const User = require('../models/usermodel');

const checkAdmin = async (req, res, next) => {
  try {
    if (!req.cookies.admin) {
      return res.redirect(`/login?returnTo=${encodeURIComponent(req.originalUrl)}`);
    }

    const admin = await User.findById(req.cookies.admin);
    if (!admin) {
      console.log("Admin Middleware: User not found in DB");
      res.clearCookie('admin');
      return res.redirect('/login');
    }

    // Check role OR isAdmin flag
    if (admin.role !== 'admin' && admin.isAdmin !== true) {
      console.log(`Admin Middleware Rejected: ${admin.email} (Role: ${admin.role}, IsAdmin: ${admin.isAdmin})`);
      res.clearCookie('admin');
      return res.redirect('/login');
    }

    req.user = admin;
    next();
  } catch (err) {
    console.log(err);
    res.redirect('/login');
  }
};

module.exports = checkAdmin;

