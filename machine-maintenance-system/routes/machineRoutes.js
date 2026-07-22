const express = require("express");
const router = express.Router();
const Machine = require("../models/Machine");

// ✅ Add Machine API
router.post("/add", async (req, res) => {
  try {
    const { machineName, installationDate, serviceInterval, criticalityLevel } = req.body;

    if (!machineName || !installationDate || !serviceInterval) {
      return res.status(400).json({ message: "machineName, installationDate, serviceInterval are required" });
    }

    const installDateObj = new Date(installationDate);

    const nextServiceDate = new Date(installDateObj);
    nextServiceDate.setDate(nextServiceDate.getDate() + Number(serviceInterval));
    const existing = await Machine.findOne({ machineName });
    if (existing) {
      return res.status(409).json({ message: "Machine name already exists" });
    } 


    const newMachine = new Machine({
      machineName,
      installationDate: installDateObj,
      serviceInterval: Number(serviceInterval),
      lastServiceDate: installDateObj,
      nextServiceDate,
      criticalityLevel: criticalityLevel || "Medium",
      status: "Working",
    });

    await newMachine.save();

    res.status(201).json({
      message: "Machine added successfully",
      machine: newMachine,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ✅ Get All Machines with automatic maintenance check
router.get("/all", async (req, res) => {
  try {
    const machines = await Machine.find();

    const updatedMachines = [];

    for (let machine of machines) {
  const today = new Date();
  let changed = false;

  if (machine.status !== "Under Maintenance") {
    const newStatus =
      machine.nextServiceDate && today > machine.nextServiceDate
        ? "Maintenance Due"
        : "Working";

    if (machine.status !== newStatus) {
      machine.status = newStatus;
      changed = true;
    }
  }

  if (changed) {
    await machine.save();
  }

  updatedMachines.push(machine);
}


    res.status(200).json(updatedMachines);

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});
// ✅ Delete Machine by ID
router.delete("/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Machine.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Machine not found" });

    res.status(200).json({ message: "Machine deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});
// ✅ Update Machine (edit interval/criticality)
router.put("/update/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { serviceInterval, criticalityLevel } = req.body;

    const machine = await Machine.findById(id);
    if (!machine) return res.status(404).json({ message: "Machine not found" });

    if (serviceInterval !== undefined) machine.serviceInterval = Number(serviceInterval);
    if (criticalityLevel) machine.criticalityLevel = criticalityLevel;

    await machine.save();
    res.status(200).json({ message: "Machine updated successfully", machine });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});


module.exports = router;

