const express = require('express')
const searchControllers = require('../controllers/searchController');

const router = express.Router()

router.route('/')
    .get(searchControllers.getAllSearchTodos)

module.exports = router;