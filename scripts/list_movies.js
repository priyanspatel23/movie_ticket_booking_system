const mongoose = require("mongoose");
const Movie = require("../models/movie.model");

const listMovies = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/movie-booking");
        console.log("Connected to MongoDB.");

        const movies = await Movie.find();
        console.log(`Found ${movies.length} movies:`);
        console.log("---------------------------------------------------");
        movies.forEach(m => {
            console.log(`Title: ${m.title} | Genre: ${m.genre} | Poster: ${m.poster}`);
        });
        console.log("---------------------------------------------------");

        mongoose.connection.close();
    } catch (err) {
        console.error("Error listing movies:", err);
    }
};

listMovies();
