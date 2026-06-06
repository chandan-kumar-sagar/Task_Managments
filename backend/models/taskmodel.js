// 2. Task Model
// {
//   title: String,
//   description: String,
//   status: String, // Pending, In Progress, Completed
//   employee: ObjectId,
//   dueDate: Date,
//   createdAt: Date
// }

// Validation:

// Title required
// Employee required
// Status default = "Pending"

const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "title is required"],
  },
  description: {
    type: String,
  },

  status: {
    type: String,
    default: "pending",
  },

  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: [true, "employe is required"],
  },

  duedate: {
    type: Date,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const taskModel = mongoose.model("Task", taskSchema);

module.exports = taskModel;
