const taskModel = require("../models/taskmodel");

exports.createtask = async (req, res) => {
  try {
    const { title, description, status, employee, duedate } = req.body;

    if (!title || !employee) {
      return res.status(400).json({
        message: "Title and Employee are required",
      });
    }

    const task = await taskModel.create({
      title,
      description,
      status,
      employee,
      duedate,
    });

    res.status(201).json({
      message: "task created successfully",
      task,
    });
  } catch (err) {
    console.error("Error creating task:", err);
    res.status(500).json({
      message: "internal server error",
      error: err.message,
    });
  }
};

exports.gettask = async (req, res) => {
  try {
    const tasks = await taskModel.find().populate("employee");

    res.status(200).json({
      message: "tasks fetched successfully",
      tasks,
    });
  } catch (err) {
    console.error("Error fetching tasks:", err);
    res.status(500).json({
      message: "internal server error",
      error: err.message,
    });
  }
};

module.exports = exports;
