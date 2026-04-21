const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("../models/usermodel");

const createUser = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/movie-booking");
        console.log("Connected to MongoDB.");

        const email = "demo@gmail.com";
        const password = "123"; 
        const role = "user";    

        
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            console.log(`User ${email} already exists! Updating password to '123'...`);
            existingUser.password = await bcrypt.hash(password, 10);
            existingUser.role = role;
            await existingUser.save();
            console.log("User updated successfully.");
        } else {

            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser = new User({
                name: "Demo User",
                email: email,
                password: hashedPassword,
                phone: "9876543210",
                role: role
            });
            await newUser.save();
            console.log(`User ${email} created successfully!`);
        }

        console.log("-----------------------------------------");
        console.log(`EMAIL:    ${email}`);
        console.log(`PASSWORD: ${password}`);
        console.log(`ROLE:     ${role}`);
        console.log("-----------------------------------------");

        mongoose.connection.close();
    } catch (err) {
        console.error("Error creating user:", err);
    }
};

createUser();
