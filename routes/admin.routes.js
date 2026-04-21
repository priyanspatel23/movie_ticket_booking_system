const express = require("express");
const router = express.Router();

const admin = require("../controllers/admin.controller");
const checkAdmin = require("../middleware/adminAuth");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "public/uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});
const upload = multer({ storage: storage });

router.use(checkAdmin);

router.get("/dashboard", admin.dashboard);

router.get("/profile", admin.profile);
router.post("/profile", admin.updateProfile);

router.get("/movies", admin.movies);
router.get("/movies/add", admin.addMovie);
router.post("/movies/add", upload.single("poster"), admin.saveMovie);
router.get("/movies/edit/:id", admin.editMovie);

router.get("/theaters", admin.theaters);
router.get("/theaters/add", admin.addTheater);
router.post("/theaters/add", admin.saveTheater);
router.get("/theaters/edit/:id", admin.editTheater);

router.get("/screens", admin.screens);
router.get("/screens/add", admin.addScreen);
router.post("/screens/add", admin.saveScreen);

router.get("/shows", admin.shows);
router.post("/shows/add", admin.addShow);

router.get("/bookings", admin.bookings);

router.get("/customers", admin.customers);

module.exports = router;
