const pool = require("../config/database");


// ==================================================
// CREATE INVENTORY ITEM
// ==================================================

const createInventory = async (req, res) => {

    try {

        const user_id = req.user.user_id;

        const {
            item_name,
            category,
            current_quantity,
            unit,
            minimum_quantity,
            purchase_date,
            expiry_date,
            description
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (
            !item_name ||
            !category ||
            current_quantity === undefined ||
            current_quantity === null ||
            !unit
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "Item name, category, current quantity and unit are required"
            });

        }


        if (Number(current_quantity) < 0) {

            return res.status(400).json({
                success: false,
                message:
                    "Current quantity cannot be negative"
            });

        }


        if (
            minimum_quantity !== undefined &&
            minimum_quantity !== null &&
            Number(minimum_quantity) < 0
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "Minimum quantity cannot be negative"
            });

        }


        // ==========================================
        // INSERT INVENTORY
        // ==========================================

        const [result] = await pool.query(

            `INSERT INTO inventory
            (
                user_id,
                item_name,
                category,
                current_quantity,
                unit,
                minimum_quantity,
                purchase_date,
                expiry_date,
                description
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,

            [
                user_id,
                item_name.trim(),
                category.trim(),
                Number(current_quantity),
                unit.trim(),
                minimum_quantity !== undefined &&
                minimum_quantity !== null &&
                minimum_quantity !== ""
                    ? Number(minimum_quantity)
                    : 0,
                purchase_date || null,
                expiry_date || null,
                description
                    ? description.trim()
                    : null
            ]

        );


        // ==========================================
        // SUCCESS
        // ==========================================

        res.status(201).json({

            success: true,

            message:
                "Inventory item created successfully",

            data: {
                inventory_id: result.insertId
            }

        });


    } catch (error) {

        console.error(
            "Create inventory error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to create inventory item"

        });

    }

};


// ==================================================
// GET ALL INVENTORY ITEMS
// ==================================================

const getInventory = async (req, res) => {

    try {

        const user_id = req.user.user_id;


        const [rows] = await pool.query(

            `SELECT
                inventory_id,
                user_id,
                item_name,
                category,
                current_quantity,
                unit,
                minimum_quantity,
                purchase_date,
                expiry_date,
                description,
                created_at,
                updated_at
             FROM inventory
             WHERE user_id = ?
             ORDER BY inventory_id DESC`,

            [user_id]

        );


        res.json({

            success: true,

            message:
                "Inventory fetched successfully",

            data: rows

        });


    } catch (error) {

        console.error(
            "Get inventory error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to fetch inventory"

        });

    }

};


// ==================================================
// GET SINGLE INVENTORY ITEM
// ==================================================

const getInventoryItem = async (req, res) => {

    try {

        const user_id = req.user.user_id;
        const inventory_id = req.params.id;


        const [rows] = await pool.query(

            `SELECT
                inventory_id,
                user_id,
                item_name,
                category,
                current_quantity,
                unit,
                minimum_quantity,
                purchase_date,
                expiry_date,
                description,
                created_at,
                updated_at
             FROM inventory
             WHERE inventory_id = ?
             AND user_id = ?`,

            [
                inventory_id,
                user_id
            ]

        );


        if (rows.length === 0) {

            return res.status(404).json({

                success: false,

                message:
                    "Inventory item not found"

            });

        }


        res.json({

            success: true,

            message:
                "Inventory item fetched successfully",

            data: rows[0]

        });


    } catch (error) {

        console.error(
            "Get inventory item error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to fetch inventory item"

        });

    }

};


// ==================================================
// UPDATE INVENTORY ITEM
// ==================================================

const updateInventory = async (req, res) => {

    try {

        const user_id = req.user.user_id;
        const inventory_id = req.params.id;


        const {
            item_name,
            category,
            current_quantity,
            unit,
            minimum_quantity,
            purchase_date,
            expiry_date,
            description
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (
            !item_name ||
            !category ||
            current_quantity === undefined ||
            current_quantity === null ||
            !unit
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Item name, category, current quantity and unit are required"

            });

        }


        if (Number(current_quantity) < 0) {

            return res.status(400).json({

                success: false,

                message:
                    "Current quantity cannot be negative"

            });

        }


        // ==========================================
        // CHECK OWNERSHIP
        // ==========================================

        const [existing] = await pool.query(

            `SELECT inventory_id
             FROM inventory
             WHERE inventory_id = ?
             AND user_id = ?`,

            [
                inventory_id,
                user_id
            ]

        );


        if (existing.length === 0) {

            return res.status(404).json({

                success: false,

                message:
                    "Inventory item not found"

            });

        }


        // ==========================================
        // UPDATE
        // ==========================================

        await pool.query(

            `UPDATE inventory
             SET
                item_name = ?,
                category = ?,
                current_quantity = ?,
                unit = ?,
                minimum_quantity = ?,
                purchase_date = ?,
                expiry_date = ?,
                description = ?
             WHERE inventory_id = ?
             AND user_id = ?`,

            [
                item_name.trim(),
                category.trim(),
                Number(current_quantity),
                unit.trim(),

                minimum_quantity !== undefined &&
                minimum_quantity !== null &&
                minimum_quantity !== ""
                    ? Number(minimum_quantity)
                    : 0,

                purchase_date || null,
                expiry_date || null,

                description
                    ? description.trim()
                    : null,

                inventory_id,
                user_id
            ]

        );


        res.json({

            success: true,

            message:
                "Inventory item updated successfully"

        });


    } catch (error) {

        console.error(
            "Update inventory error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to update inventory item"

        });

    }

};


// ==================================================
// DELETE INVENTORY ITEM
// ==================================================

const deleteInventory = async (req, res) => {

    try {

        const user_id = req.user.user_id;
        const inventory_id = req.params.id;


        // ==========================================
        // CHECK OWNERSHIP
        // ==========================================

        const [existing] = await pool.query(

            `SELECT inventory_id
             FROM inventory
             WHERE inventory_id = ?
             AND user_id = ?`,

            [
                inventory_id,
                user_id
            ]

        );


        if (existing.length === 0) {

            return res.status(404).json({

                success: false,

                message:
                    "Inventory item not found"

            });

        }


        // ==========================================
        // DELETE
        // ==========================================

        await pool.query(

            `DELETE FROM inventory
             WHERE inventory_id = ?
             AND user_id = ?`,

            [
                inventory_id,
                user_id
            ]

        );


        res.json({

            success: true,

            message:
                "Inventory item deleted successfully"

        });


    } catch (error) {

        console.error(
            "Delete inventory error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to delete inventory item"

        });

    }

};


// ==================================================
// EXPORT
// ==================================================

module.exports = {

    createInventory,
    getInventory,
    getInventoryItem,
    updateInventory,
    deleteInventory

};