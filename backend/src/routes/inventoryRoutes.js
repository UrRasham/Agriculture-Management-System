const express = require("express");

const {
    createInventory,
    getInventory,
    getInventoryItem,
    updateInventory,
    deleteInventory
} = require("../controllers/inventoryController");

const {
    authenticate
} = require("../middleware/authMiddleware");

const router = express.Router();


// ==================================================
// ALL INVENTORY ROUTES REQUIRE AUTHENTICATION
// ==================================================

router.use(authenticate);


// ==================================================
// CREATE INVENTORY
// ==================================================

router.post("/", createInventory);


// ==================================================
// GET ALL INVENTORY
// ==================================================

router.get("/", getInventory);


// ==================================================
// GET SINGLE INVENTORY ITEM
// ==================================================

router.get("/:id", getInventoryItem);


// ==================================================
// UPDATE INVENTORY
// ==================================================

router.put("/:id", updateInventory);


// ==================================================
// DELETE INVENTORY
// ==================================================

router.delete("/:id", deleteInventory);


module.exports = router;