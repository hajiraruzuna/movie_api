// ...existing code...
const express = require('express')
const router = express.Router()

// require the correct controller file (moviesController.js)
const moviesController = require('../controllers/moviesController')

router.post('/', moviesController.createMovie)

module.exports = router
// ...existing code...