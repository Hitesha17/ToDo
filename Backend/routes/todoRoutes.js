const express = require("express");
const Todo = require("../models/Todo");

const router = express.Router(); // To keep routes organized

// ✅ GET all todos
router.get("/", async (req, res) => {  // Fixed `req, res` order
    try {
        const todos = await Todo.find();
        res.json(todos);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ✅ POST a new todo
router.post("/", async (req, res) => {
    try {
        const newTodo = new Todo(req.body);
        await newTodo.save();
        res.status(201).json(newTodo);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ❌ Removed incorrect `PUT` route without an ID

// ✅ PUT (Update a todo by ID)
router.put("/:id", async (req, res) => {
    try {
        const updatedTodo = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedTodo);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ✅ DELETE a todo by ID
router.delete("/:id", async (req, res) => {  // Fixed incorrect `id:` syntax
    try {
        await Todo.findByIdAndDelete(req.params.id);
        res.json({ message: "Todo deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
