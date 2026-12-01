const express = require("express");

const {
    createCrop,
    getCrops,
    getCrop,
    updateCrop,
    deleteCrop
} = require("../controllers/cropController");

const {
    authenticate
} = require("../middleware/authMiddleware");

const router = express.Router();


// ==================================================
// All crop routes require authentication
// ==================================================

router.use(authenticate);


// ==================================================
// Create crop
// ==================================================

router.post("/", createCrop);


// ==================================================
// Get all crops
// ==================================================

router.get("/", getCrops);


// ==================================================
// Get single crop
// ==================================================

router.get("/:id", getCrop);


// ==================================================
// Update crop
// ==================================================

router.put("/:id", updateCrop);


// ==================================================
// Delete crop
// ==================================================

router.delete("/:id", deleteCrop);


module.exports = router;