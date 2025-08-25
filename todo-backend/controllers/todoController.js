const Todo = require("../models/Todo");

// Get all todos
const getTodos = async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
};

// Create todo
const createTodo = async (req, res) => {
  const { text } = req.body;
  const newTodo = new Todo({ text });
  await newTodo.save();
  res.status(201).json(newTodo);
};

// Update todo
const updateTodo = async (req, res) => {
  const { text, completed } = req.body;
  const updatedTodo = await Todo.findByIdAndUpdate(
    req.params.id,
    { text, completed },
    { new: true }
  );
  if (!updatedTodo) return res.status(404).json({ error: "Todo not found" });
  res.json(updatedTodo);
};

// Delete todo
const deleteTodo = async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.status(204).send();
};

module.exports = { getTodos, createTodo, updateTodo, deleteTodo };
