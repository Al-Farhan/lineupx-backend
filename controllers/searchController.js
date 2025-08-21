const ToDo = require("../model/ToDo")

const getAllSearchTodos = async (req, res) => {
    try {
        const { q } = req.body
        
        if (!q) {
            res.status(400).json({ message: "No query"})
        }

        // await ToDo.createSearchIndexes({
        //     "title": "text",
        //     "description": "text"
        // })

        const query = { $text: { $search : q }};

        const todos = await ToDo.find(query);

        res.json({ data: todos })
    } catch (error) {
        console.error(error)
    }
}

module.exports = {
    getAllSearchTodos
}