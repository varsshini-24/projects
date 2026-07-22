const express = require("express");
const router = express.Router();

const Machine = require("../models/Machine");
const Maintenance = require("../models/Maintenance");

// ✅ 1) Report Issue (Corrective Maintenance)
router.post("/report", async (req, res) => {
  try {
    const { machineId, issueDescription } = req.body;

    if (!machineId || !issueDescription) {
      return res.status(400).json({ message: "machineId and issueDescription are required" });
    }

    // Check machine exists
    const machine = await Machine.findById(machineId);
    if (!machine) {
      return res.status(404).json({ message: "Machine not found" });
    }

    // Create maintenance record
    const record = await Maintenance.create({
      machine: machineId,
      issueDescription,
      maintenanceType: "Corrective",
      reportedDate: new Date()
    });

    // Update machine status
    machine.status = "Under Maintenance";
    await machine.save();

    res.status(201).json({
      message: "Issue reported. Machine set to Under Maintenance.",
      maintenance: record,
      machine
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ✅ 2) Complete Repair (Technician updates)
router.put("/complete/:maintenanceId", async (req, res) => {
  try {
    const { maintenanceId } = req.params;
    const { repairCost, technicianName } = req.body;

    const record = await Maintenance.findById(maintenanceId);
    if (!record) {
      return res.status(404).json({ message: "Maintenance record not found" });
    }

    record.repairCost = Number(repairCost || 0);
    record.technicianName = technicianName || "Unknown";
    record.repairDate = new Date();
    await record.save();

    // Set machine back to Working
  const machine = await Machine.findById(record.machine);
if (machine) {
  machine.status = "Working";

  // Update last service date
  machine.lastServiceDate = record.repairDate;

  // Recalculate next service date
  const nextServiceDate = new Date(record.repairDate);
  nextServiceDate.setDate(
    nextServiceDate.getDate() + machine.serviceInterval
  );

  machine.nextServiceDate = nextServiceDate;

  await machine.save();
}


    res.status(200).json({
      message: "Repair completed. Machine set to Working.",
      maintenance: record,
      machine
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ✅ 3) Get Maintenance History (all)
router.get("/history", async (req, res) => {
  try {
    const history = await Maintenance.find()
      .populate("machine", "machineName status criticalityLevel")
      .sort({ createdAt: -1 });

    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
