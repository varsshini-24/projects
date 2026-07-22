require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");

const machineRoutes = require("./routes/machineRoutes"); // ← ADD THIS
const maintenanceRoutes = require("./routes/maintenanceRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const authRoutes = require("./routes/authRoutes"); 

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(express.static("public"));
app.use("/api/auth", authRoutes);

// Connect to MongoDB
mongoose.connect(
  "mongodb://127.0.0.1:27017/maintenanceDB",
  { serverSelectionTimeoutMS: 10000 }
)
.then(() => {
  console.log("MongoDB Connected Successfully 🚀");
})
.catch((err) => {
  console.log("DB Connection Error:", err);
});

// 🔥 CONNECT ROUTES HERE
app.use("/api/machines", machineRoutes);
app.use("/api/maintenance", maintenanceRoutes);
app.use("/api/dashboard", dashboardRoutes);
// Test route
app.get("/", (req, res) => {
    res.send("Machine Maintenance System Server Running");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

