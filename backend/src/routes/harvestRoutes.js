const express = require("express");

const {
    createHarvest,
    getHarvests,
    getHarvestById,
    updateHarvest,
    deleteHarvest
} = require("../controllers/harvestController");

const {
    authenticate
} = require("../middleware/authMiddleware");

const router = express.Router();


// ==================================================
// ALL HARVEST ROUTES REQUIRE AUTHENTICATION
// ==================================================

router.use(authenticate);


// ==================================================
// CREATE HARVEST
// ==================================================

router.post("/", createHarvest);


// ==================================================
// GET ALL HARVESTS
// ==================================================

router.get("/", getHarvests);


// ==================================================
// GET SINGLE HARVEST
// ==================================================

router.get("/:id", getHarvestById);


// ==================================================
// UPDATE HARVEST
// ==================================================

router.put("/:id", updateHarvest);


// ==================================================
// DELETE HARVEST
// ==================================================

router.delete("/:id", deleteHarvest);


module.exports = router;