const mongoose = require('mongoose');
const User = require('../models/usermodel');
require('dotenv').config();

const connectDB = require('../database/db');

const makeAdmin = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/movie-booking');

        const email = 'patelpriyans23@gmail.com';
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
