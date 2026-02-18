let mongoose = require("mongoose");

let schema = mongoose.Schema;

let deptschema = new schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

let deptModel = mongoose.model("Department", deptschema);

module.exports = deptModel;
