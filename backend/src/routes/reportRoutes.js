const express = require("express");

const {
    getReport
} = require("../controllers/reportController");

const {
    authenticate
} = require("../middleware/authMiddleware");

const router = express.Router();


// ==================================================
// ALL REPORT ROUTES REQUIRE AUTHENTICATION
// ==================================================

router.use(authenticate);


// ==================================================
// GET FARMER REPORT
// ==================================================

router.get("/", getReport);


// ==================================================
// EXPORT ROUTER
// ==================================================

module.exports = router;