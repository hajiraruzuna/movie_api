const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, '../data/movies.json');

// Helper to read and write movie data
function readMovies() {
  return JSON.parse(fs.readFileSync(filePath, 'utf8') || "[]");
}

function writeMovies(movies) {
  fs.writeFileSync(filePath, JSON.stringify(movies, null, 2));
}

// Add your functions here: addReview, getReviews, updateReview, deleteReview
// ...existing code...
// simple example handler — replace logic as needed
module.exports.createMovie = function (req, res) {
    // your create logic here
    res.status(201).json({ message: 'movie created', data: req.body })
}
// ...existing code...