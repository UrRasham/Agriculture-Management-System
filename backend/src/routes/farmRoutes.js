const express = require("express");

const {
    createFarm,
    getFarms,
    getFarmById,
    updateFarm,
    deleteFarm
} = require("../controllers/farmController");

const {
    authenticate
} = require("../middleware/authMiddleware");

const router = express.Router();


// All farm routes require authentication
router.use(authenticate);


// Create farm
router.post("/", createFarm);


// Get all farms
router.get("/", getFarms);


// Get single farm
router.get("/:id", getFarmById);


// Update farm
router.put("/:id", updateFarm);


// Delete farm
router.delete("/:id", deleteFarm);


module.exports = router;