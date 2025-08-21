const ToDo = require("../model/ToDo")

const getAllTodos = async (req, res) => {
    const todos = await ToDo.find().sort({ "timestamp": -1})

    res.json(todos);
}

const createTodo = async (req, res) => {
    try {
        const {title, description, status} = req.body;

    if (!title) {
        return res.status(400).json({message: "Title is required" });
    }

    if (!description) {
        return res.status(400).json({ message: "Description is required"})
    }

    await ToDo.create({
        title,
        description,
        status: "To Do"
    })

    res.status(201).json({ message: "Todo Created successfully"})
    } catch (error) {
        console.error(error)
    }
}

const updateTodo = async (req, res) => {
    console.log("In update todo")
    try {
        const {id, title, description, status} = req.body;

        if (!id) {
            return res.status(400).json({ message: "Id is required "});
        }

        const todo = await ToDo.findById(id);
        console.log(todo)

        if (!todo) {
            return res.status(404).json({ message: "No todo find with this id"})
        }

        await ToDo.findByIdAndUpdate(id, {
            title,
            description,
            status
        })

        res.status(200).json({ message: `Successfully updated todo`})
    } catch (error) {
        
    }
}

const delteTodo = async (req, res) => {
    try {
        const { id } = req.body;

        if (!id) {
            return res.status(400).json({ message: "Id is required "});
        }

        const todo = await ToDo.findById(id);

        if (!todo) {
            return res.status(404).json({ message: "No todo find with this id"})
        }

        const result = await todo.deleteOne()

        res.status(200).json({ message: `Successfully deleted todo ${result.id}`})
    } catch (error) {
        
    }
}

module.exports = {
    getAllTodos,
    createTodo,
    updateTodo,
    delteTodo
}