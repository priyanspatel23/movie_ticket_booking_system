const mongoose = require("mongoose");
const User = require("../models/usermodel");

const listUsers = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/movie-booking");
        console.log("Connected to MongoDB.");

        const users = await User.find();
        console.log(`Found ${users.length} users:`);
        console.log("---------------------------------------------------");
        users.forEach(u => {
            console.log(`Name: ${u.name} | Email: ${u.email} | Role: ${u.role}`);
        });
        console.log("---------------------------------------------------");

        mongoose.connection.close();
    } catch (err) {
        console.error("Error linking users:", err);
    }
};

listUsers();
