const employeeModel = require("../models/employeemodel");

exports.createemployee = async (req, res) => {
  try {
    const { name, email, department } = req.body;

    if (!name || !email || !department) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const employee = await employeeModel.create({
      name,
      email,
      department,
    });

    res.status(201).json({
      message: "employee created successfully",
      employee,
    });
  } catch (err) {
    console.error("Error creating employee:", err);
    res.status(500).json({
      message: "internal server error",
      error: err.message,
    });
  }
};

exports.getemployer = async (req, res) => {
  try {
    const employee = await employeeModel.find();

    res.status(200).json({
      message: "employee fetched successfully",
      employee,
    });
  } catch (err) {
    console.error("Error fetching employees:", err);
    res.status(500).json({
      message: "internal server error",
      error: err.message,
    });
  }
};

exports.updateemployee = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await employeeModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!employee) {
      return res.status(404).json({
        message: "employee not found",
      });
    }

    res.status(200).json({
      message: "employee updated successfully",
      employee,
    });
  } catch (err) {
    console.error("Error updating employee:", err);
    res.status(500).json({
      message: "internal server error",
      error: err.message,
    });
  }
};

exports.deleteemployee = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await employeeModel.findByIdAndDelete(id);

    if (!employee) {
      return res.status(404).json({
        message: "employee not found",
      });
    }

    res.status(200).json({
      message: "employee deleted successfully",
    });
  } catch (err) {
    console.error("Error deleting employee:", err);
    res.status(500).json({
      message: "internal server error",
      error: err.message,
    });
  }
};

module.exports = exports;
