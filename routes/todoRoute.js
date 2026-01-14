const express = require("express");
const {
  todoCreate,
  getTodos,
  removeTodo,
  getTodo,
  updateTodo,
} = require("../controller/todoController");
const authMiddlware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", todoCreate);
router.get("/", authMiddlware, getTodos);
router.get("/:id", getTodo);
router.put("/:id", updateTodo);
router.delete("/:id", removeTodo);

module.exports = router;
