const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
    title: String,
    description: String,
    status: {
        enum: ["To Do", "In Progress", "Done"],
    },
    
}, {
    timestamps: true
})

module.exports = mongoose.model("ToDo", todoSchema);