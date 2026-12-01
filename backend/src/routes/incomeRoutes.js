const express = require("express");

const {
    createIncome,
    getIncomes,
    getIncome,
    updateIncome,
    deleteIncome
} = require("../controllers/incomeController");

const {
    authenticate
} = require("../middleware/authMiddleware");

const router = express.Router();


// ==================================================
// ALL INCOME ROUTES REQUIRE AUTHENTICATION
// ==================================================

router.use(authenticate);


// ==================================================
// CREATE INCOME
// ==================================================

router.post("/", createIncome);


// ==================================================
// GET ALL INCOMES
// ==================================================

router.get("/", getIncomes);


// ==================================================
// GET SINGLE INCOME
// ==================================================

router.get("/:id", getIncome);


// ==================================================
// UPDATE INCOME
// ==================================================

router.put("/:id", updateIncome);


// ==================================================
// DELETE INCOME
// ==================================================

router.delete("/:id", deleteIncome);


module.exports = router;