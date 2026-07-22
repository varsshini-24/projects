const express = require("express");
const router = express.Router();

const Machine = require("../models/Machine");
const Maintenance = require("../models/Maintenance");

// ✅ 1) Dashboard Summary
// GET /api/dashboard/summary
router.get("/summary", async (req, res) => {
  try {
    const totalMachines = await Machine.countDocuments();

    const working = await Machine.countDocuments({ status: "Working" });
    const underMaintenance = await Machine.countDocuments({ status: "Under Maintenance" });
    const maintenanceDue = await Machine.countDocuments({ status: "Maintenance Due" });

    // total maintenance cost (only completed repairs where repairCost exists)
    const costAgg = await Maintenance.aggregate([
      {
        $group: {
          _id: null,
          totalCost: { $sum: "$repairCost" },
          totalRepairs: { $sum: 1 }
        }
      }
    ]);

    const totalMaintenanceCost = costAgg.length ? costAgg[0].totalCost : 0;
    const totalMaintenanceRecords = costAgg.length ? costAgg[0].totalRepairs : 0;

    res.status(200).json({
      totalMachines,
      statusCounts: {
        working,
        underMaintenance,
        maintenanceDue
      },
      totalMaintenanceRecords,
      totalMaintenanceCost
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ✅ 2) Top Risk Machines (by number of issues + cost)
// GET /api/dashboard/top-risk?limit=3
router.get("/top-risk", async (req, res) => {
  try {
    const limit = Number(req.query.limit || 3);

    const top = await Maintenance.aggregate([
      {
        $group: {
          _id: "$machine",
          issuesCount: { $sum: 1 },
          totalCost: { $sum: "$repairCost" }
        }
      },
      { $sort: { issuesCount: -1, totalCost: -1 } },
      { $limit: limit },
      {
        $lookup: {
          from: "machines",
          localField: "_id",
          foreignField: "_id",
          as: "machineInfo"
        }
      },
      { $unwind: "$machineInfo" },
      {
        $project: {
          _id: 0,
          machineId: "$machineInfo._id",
          machineName: "$machineInfo.machineName",
          criticalityLevel: "$machineInfo.criticalityLevel",
          status: "$machineInfo.status",
          issuesCount: 1,
          totalCost: 1
        }
      }
    ]);

    res.status(200).json(top);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ✅ 3) Monthly Maintenance Cost (for chart)
// GET /api/dashboard/monthly-cost
router.get("/monthly-cost", async (req, res) => {
  try {
    // Use repairDate if available, otherwise fallback to reportedDate
    const monthly = await Maintenance.aggregate([
      {
        $addFields: {
          effectiveDate: { $ifNull: ["$repairDate", "$reportedDate"] }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: "$effectiveDate" },
            month: { $month: "$effectiveDate" }
          },
          totalCost: { $sum: "$repairCost" },
          repairs: { $sum: 1 }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
      {
        $project: {
          _id: 0,
          year: "$_id.year",
          month: "$_id.month",
          totalCost: 1,
          repairs: 1
        }
      }
    ]);

    res.status(200).json(monthly);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
