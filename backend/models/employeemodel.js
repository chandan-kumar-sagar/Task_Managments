// 1. Employee Model
// {
//   name: String,
//   email: String,
//   department: String,
//   createdAt: Date
// }

// Validation:

// Name required
// Email required & unique
// Department required

const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
  },
  department: {
    type: String,
    required: [true, "Department is required"],
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const employeeModel = mongoose.model("Employee", employeeSchema);

module.exports = employeeModel;
