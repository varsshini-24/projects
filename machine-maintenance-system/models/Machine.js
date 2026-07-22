const mongoose = require("mongoose");

const machineSchema = new mongoose.Schema(
  {
    machineName: {
      type: String,
      required: true,
      unique:true,
    },
    installationDate: {
      type: Date,
      required: true,
    },
    serviceInterval: {
      type: Number, // in days
      required: true,
    },
    lastServiceDate: {
      type: Date,
      default: Date.now,
    },
    nextServiceDate: {
      type: Date,
    },
    status: {
      type: String,
      default: "Working",
    },
    criticalityLevel: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },
  },
  { timestamps: true }  // ← This must be OUTSIDE the schema object
);

module.exports = mongoose.model("Machine", machineSchema);
