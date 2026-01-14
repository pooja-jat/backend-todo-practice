const TodoModal = require("../model/TodoModal");

const todoCreate = async (req, res) => {
  try {
    const { title, status } = req.body;
    if (!title || !status) {
      res.status(400);
      return res.json("Please fill all fields");
    }

    if (title && typeof title !== "string") {
      return res.status(400).json("Title must be a string");
    }

    const statusArr = ["pending", "inprogress", "done"];

    if (!statusArr.includes(status)) {
      return res.status(400).json("Invalid status value");
    }

    await TodoModal.create(req.body);
    res.status(201);
    return res.json("Todo has been created");
  } catch (error) {
    console.log(error);
    return res.json("Something went wrong", error);
  }
};

const getTodos = async (req, res) => {
  try {
    const todos = await TodoModal.find();

    if (todos.length < 1) {
      res.status(404);
      return res.json("todos not found");
    }
    return res.status(200).json(todos);
  } catch (error) {
    return res.status(400).json("Something went wrong", error);
  }
};
const getTodo = async (req, res) => {
  try {
    const todo = await TodoModal.findById(req.params.id);
    if (!todo) {
      return res.status(400).json("Invalid Id");
    }
    if (todo.length < 1) {
      res.status(404);
      return res.json("todo not found");
    }
    return res.status(200).json(todo);
  } catch (error) {
    return res.status(400).json("Something went wrong", error);
  }
};

const removeTodo = async (req, res) => {
  try {
    const todo = await TodoModal.findById(req.params.id);
    if (!todo) {
      return res.status(400).json("Invalid Id");
    }
    await TodoModal.findByIdAndDelete(req.params.id);
    return res.status(200).json("Todo Deleted");
  } catch (err) {
    console.log(err);
    return res.status(400).json("Something went wrong");
  }
};

const updateTodo = async (req, res) => {
  try {
    const todo = await TodoModal.findById(req.params.id);
    if (!todo) {
      return res.status(400).json("Invalid Id");
    }

    const { title, status } = req.body;

    if (title && typeof title !== "string") {
      return res.status(400).json("Title must be a string");
    }

    const statusArr = ["pending", "inprogress", "done"];

    if (!statusArr.includes(status)) {
      return res.status(400).json("Invalid status value");
    }

    const todo1 = await TodoModal.findByIdAndUpdate(req.params.id, {
      title,
      status,
    });
    return res.status(200).json("Todo Updated", todo1);
  } catch (error) {
    return res.status(400).json("Something went wrong");
  }
};

module.exports = { todoCreate, getTodos, removeTodo, getTodo, updateTodo };
