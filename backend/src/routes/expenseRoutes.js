const express = require("express");

const {
    createExpense,
    getExpenses,
    getExpense,
    updateExpense,
    deleteExpense
} = require("../controllers/expenseController");

const {
    authenticate
} = require("../middleware/authMiddleware");

const router = express.Router();


// ==================================================
// ALL EXPENSE ROUTES REQUIRE AUTHENTICATION
// ==================================================

router.use(authenticate);


// ==================================================
// CREATE EXPENSE
// ==================================================

router.post("/", createExpense);


// ==================================================
// GET ALL EXPENSES
// ==================================================

router.get("/", getExpenses);


// ==================================================
// GET SINGLE EXPENSE
// ==================================================

router.get("/:id", getExpense);


// ==================================================
// UPDATE EXPENSE
// ==================================================

router.put("/:id", updateExpense);


// ==================================================
// DELETE EXPENSE
// ==================================================

router.delete("/:id", deleteExpense);


module.exports = router;