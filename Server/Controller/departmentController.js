const deptModel = require("../models/Department");

const addDepartment = async (req, res) => {
  try {
    const { name, description } = req.body;

    const newDepartment = new deptModel({
      name,
      description,
    });

    await newDepartment.save();

    return res.status(200).json({
      sucess: true,
      message: "Department added successfully",
      department: newDepartment,
    });
  } catch (error) {
    return res.status(500).json({
      sucess: false,
      error: "add department server error",
    });
  }
};

module.exports = { addDepartment };
