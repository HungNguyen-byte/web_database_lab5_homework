const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const protect = require("../middleware/auth");

// Lấy tất cả task của user
router.get("/", protect, async (req, res) => {
  const tasks = await Task.find({ userId: req.user._id });
  res.json(tasks);
});

// Tạo task mới
router.post("/", protect, async (req, res) => {
  const { title, description } = req.body;
  const task = new Task({ title, description, userId: req.user._id });
  await task.save();
  res.status(201).json(task);
});

// Cập nhật task (chỉ của user)
router.put("/:id", protect, async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });
  if (!task) return res.status(404).json({ message: "Task not found" });
  
  task.title = req.body.title || task.title;
  task.description = req.body.description || task.description;
  await task.save();
  res.json(task);
});

// Xóa task
router.delete("/:id", protect, async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });
  if (!task) return res.status(404).json({ message: "Task not found" });
  
  await task.remove();
  res.json({ message: "Task removed" });
});

module.exports = router;
