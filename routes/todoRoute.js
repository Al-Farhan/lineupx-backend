const express = require('express')
const todoControllers = require('../controllers/todoController');

const router = express.Router()

router.route('/')
    .get(todoControllers.getAllTodos)
    .post(todoControllers.createTodo)
    .patch(todoControllers.updateTodo)
    .delete(todoControllers.delteTodo)

module.exports = router;