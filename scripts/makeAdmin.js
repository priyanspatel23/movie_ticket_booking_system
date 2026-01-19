const mongoose = require('mongoose');
const User = require('../models/usermodel');
require('dotenv').config();

// Connect to DB (hardcoding connection string from common setup if usually present, or try to load from env)
// Assuming local or standard URI. I'll check if I can find the URI in existing files, but usually it's in index.js or database/db.js
// Let's first just try to require the database connection file if it exists.

const connectDB = require('../database/db'); // Adjust path if needed

const makeAdmin = async () => {
    try {
        // We need to wait for connection or manually connect
        // Let's assume connectDB() connects or we use generic URI
        // Use correct URI from index.js
        await mongoose.connect('mongodb://127.0.0.1:27017/movie-booking');


        const email = 'patelpriyans23@gmail.com'; // Hardcoded based on log
        const user = await User.findOne({ email });

        if (!user) {
            console.log(`User ${email} not found!`);
        } else {
            user.role = 'admin';
            user.isAdmin = true;
            await user.save();
            console.log(`SUCCESS: User ${email} is now an ADMIN.`);
        }
    } catch (error) {
        console.error('Error:', error);
    } finally {
        mongoose.connection.close();
    }
};

makeAdmin();
