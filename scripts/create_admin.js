const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("../models/usermodel");

const createAdmin = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/movie-booking");
        console.log("Connected to MongoDB.");

        const email = "admin@filetix.com";
        const password = "admin";
        const role = "admin";

        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            console.log(`User ${email} already exists! Updating to admin...`);
            existingUser.password = await bcrypt.hash(password, 10);
            existingUser.role = role;
            await existingUser.save();
            console.log("User updated to Admin successfully.");
        } else {
            // Create new user
            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser = new User({
                name: "Super Admin",
                email: email,
                password: hashedPassword,
                phone: "0000000000",
                role: role
            });
            await newUser.save();
            console.log(`Admin user ${email} created successfully!`);
        }

        mongoose.connection.close();
    } catch (err) {
        console.error("Error creating admin:", err);
    }
};

createAdmin();
