const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./config/database");

// Routes
const authRoutes = require("./routes/authRoutes");
const farmRoutes = require("./routes/farmRoutes");
const cropRoutes = require("./routes/cropRoutes");
const activityRoutes = require("./routes/activityRoutes");
const harvestRoutes = require("./routes/harvestRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const incomeRoutes = require("./routes/incomeRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");
const reportRoutes = require("./routes/reportRoutes");

const app = express();


// ==============================
// MIDDLEWARE
// ==============================

app.use(cors());
app.use(express.json());


// ==============================
// BASIC ROUTE
// ==============================

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Agricultural Management System API is running"
    });
});


// ==============================
// DATABASE TEST
// ==============================

app.get("/api/test-db", async (req, res) => {

    try {

        const [rows] = await pool.query(
            "SELECT 1 AS result"
        );

        res.json({
            success: true,
            message: "MySQL database connected successfully",
            data: rows
        });

    } catch (error) {

        console.error("Database test error:", error);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});


// ==============================
// AUTH ROUTES
// ==============================

app.use("/api/auth", authRoutes);


// ==============================
// FARM ROUTES
// ==============================

app.use("/api/farms", farmRoutes);


// ==============================
// CROP ROUTES
// ==============================

app.use("/api/crops", cropRoutes);


// ==============================
// ACTIVITY ROUTES
// ==============================

app.use("/api/activities", activityRoutes);


// ==============================
// HARVEST ROUTES
// ==============================

app.use("/api/harvests", harvestRoutes);


// ==============================
// EXPENSE ROUTES
// ==============================

app.use("/api/expenses", expenseRoutes);


// ==============================
// INCOME ROUTES
// ==============================

app.use("/api/incomes", incomeRoutes);


// ==============================
// INVENTORY ROUTES
// ==============================

app.use("/api/inventory", inventoryRoutes);


// ==============================
// REPORT ROUTES
// ==============================

app.use("/api/reports", reportRoutes);


// ==============================
// 404 ROUTE
// ==============================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});


// ==============================
// EXPORT APP
// ==============================

module.exports = app;