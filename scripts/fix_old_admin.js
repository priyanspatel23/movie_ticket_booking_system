const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("../models/usermodel");

const fixAdmin = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/movie-booking");
        console.log("Connected to MongoDB.");

        const email = "admin@23gmail.com";
        const newPassword = "123";

        const user = await User.findOne({ email });
        if (user) {
            console.log(`Found user ${email}. Updating...`);

            // Update password
            user.password = await bcrypt.hash(newPassword, 10);

            // Update role
            user.role = "admin";

            await user.save();
            console.log("---------------------------------------------------");
            console.log(`User updated successfully!`);
            console.log(`Email: ${email}`);
            console.log(`New Password: ${newPassword}`);
            console.log(`New Role: ${user.role}`);
            console.log("---------------------------------------------------");
        } else {
            console.log(`User ${email} not found!`);
        }

        mongoose.connection.close();
    } catch (err) {
        console.error("Error updating user:", err);
    }
};

fixAdmin();
