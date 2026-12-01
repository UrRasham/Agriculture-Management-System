const express = require("express");

const {
    createActivity,
    getActivities,
    getActivity,
    updateActivity,
    deleteActivity
} = require("../controllers/activityController");

const {
    authenticate
} = require("../middleware/authMiddleware");

const router = express.Router();


// ==================================================
// ALL ACTIVITY ROUTES REQUIRE AUTHENTICATION
// ==================================================

router.use(authenticate);


// ==================================================
// CREATE ACTIVITY
// ==================================================

router.post("/", createActivity);


// ==================================================
// GET ALL ACTIVITIES
// ==================================================

router.get("/", getActivities);


// ==================================================
// GET SINGLE ACTIVITY
// ==================================================

router.get("/:id", getActivity);


// ==================================================
// UPDATE ACTIVITY
// ==================================================

router.put("/:id", updateActivity);


// ==================================================
// DELETE ACTIVITY
// ==================================================

router.delete("/:id", deleteActivity);


module.exports = router;