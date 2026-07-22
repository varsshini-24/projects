const mongoose = require("mongoose");

const maintenanceSchema = new mongoose.Schema(
  {
    machine: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Machine",
      required: true,
    },
    issueDescription: {
      type: String,
      required: true,
    },
    maintenanceType: {
      type: String,
      enum: ["Preventive", "Corrective"],
      default: "Corrective",
    },
    reportedDate: {
      type: Date,
      default: Date.now,
    },
    repairCost: {
      type: Number,
      default: 0,
    },
    technicianName: {
      type: String,
    },
    repairDate: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Maintenance", maintenanceSchema);
