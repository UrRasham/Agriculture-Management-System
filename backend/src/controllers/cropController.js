const pool = require("../config/database");


// ==================================================
// CREATE CROP
// ==================================================

const createCrop = async (req, res) => {

    try {

        // Get logged-in user's ID
        const user_id = req.user.user_id;

        const {
            farm_id,
            category_id,
            crop_name,
            seed_type,
            planting_date,
            expected_harvest_date,
            crop_status,
            quantity_or_area,
            unit,
            notes
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (!farm_id || !crop_name) {

            return res.status(400).json({
                success: false,
                message: "Farm and crop name are required"
            });

        }


        // ==========================================
        // CHECK FARM BELONGS TO LOGGED-IN USER
        // ==========================================

        const [farms] = await pool.query(
            `
            SELECT farm_id
            FROM farms
            WHERE farm_id = ?
            AND user_id = ?
            `,
            [farm_id, user_id]
        );


        if (farms.length === 0) {

            return res.status(403).json({
                success: false,
                message: "Farm not found or you do not have access to this farm"
            });

        }


        // ==========================================
        // INSERT CROP
        // ==========================================

        const [result] = await pool.query(
            `
            INSERT INTO crops (
                farm_id,
                category_id,
                crop_name,
                seed_type,
                planting_date,
                expected_harvest_date,
                crop_status,
                quantity_or_area,
                unit,
                notes
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `,
            [
                farm_id,
                category_id || null,
                crop_name,
                seed_type || null,
                planting_date || null,
                expected_harvest_date || null,
                crop_status || "planned",
                quantity_or_area || null,
                unit || null,
                notes || null
            ]
        );


        // ==========================================
        // RESPONSE
        // ==========================================

        res.status(201).json({

            success: true,

            message: "Crop created successfully",

            crop: {
                crop_id: result.insertId,
                farm_id,
                category_id: category_id || null,
                crop_name,
                seed_type: seed_type || null,
                planting_date: planting_date || null,
                expected_harvest_date:
                    expected_harvest_date || null,
                crop_status: crop_status || "planned",
                quantity_or_area:
                    quantity_or_area || null,
                unit: unit || null,
                notes: notes || null
            }

        });

    } catch (error) {

        console.error("Create crop error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while creating crop"
        });

    }

};


// ==================================================
// GET ALL CROPS
// ==================================================

const getCrops = async (req, res) => {

    try {

        const user_id = req.user.user_id;


        const [crops] = await pool.query(
            `
            SELECT
                c.crop_id,
                c.farm_id,
                c.category_id,
                c.crop_name,
                c.seed_type,
                c.planting_date,
                c.expected_harvest_date,
                c.crop_status,
                c.quantity_or_area,
                c.unit,
                c.notes,
                c.created_at,
                c.updated_at,
                f.farm_name
            FROM crops c
            INNER JOIN farms f
                ON c.farm_id = f.farm_id
            WHERE f.user_id = ?
            ORDER BY c.created_at DESC
            `,
            [user_id]
        );


        res.status(200).json({

            success: true,

            count: crops.length,

            crops

        });

    } catch (error) {

        console.error("Get crops error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while fetching crops"
        });

    }

};


// ==================================================
// GET SINGLE CROP
// ==================================================

const getCrop = async (req, res) => {

    try {

        const user_id = req.user.user_id;

        const { id } = req.params;


        const [crops] = await pool.query(
            `
            SELECT
                c.crop_id,
                c.farm_id,
                c.category_id,
                c.crop_name,
                c.seed_type,
                c.planting_date,
                c.expected_harvest_date,
                c.crop_status,
                c.quantity_or_area,
                c.unit,
                c.notes,
                c.created_at,
                c.updated_at,
                f.farm_name
            FROM crops c
            INNER JOIN farms f
                ON c.farm_id = f.farm_id
            WHERE c.crop_id = ?
            AND f.user_id = ?
            `,
            [id, user_id]
        );


        if (crops.length === 0) {

            return res.status(404).json({
                success: false,
                message: "Crop not found"
            });

        }


        res.status(200).json({

            success: true,

            crop: crops[0]

        });

    } catch (error) {

        console.error("Get crop error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while fetching crop"
        });

    }

};


// ==================================================
// UPDATE CROP
// ==================================================

const updateCrop = async (req, res) => {

    try {

        const user_id = req.user.user_id;

        const { id } = req.params;

        const {
            farm_id,
            category_id,
            crop_name,
            seed_type,
            planting_date,
            expected_harvest_date,
            crop_status,
            quantity_or_area,
            unit,
            notes
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (!farm_id || !crop_name) {

            return res.status(400).json({
                success: false,
                message: "Farm and crop name are required"
            });

        }


        // ==========================================
        // CHECK FARM OWNERSHIP
        // ==========================================

        const [farms] = await pool.query(
            `
            SELECT farm_id
            FROM farms
            WHERE farm_id = ?
            AND user_id = ?
            `,
            [farm_id, user_id]
        );


        if (farms.length === 0) {

            return res.status(403).json({
                success: false,
                message: "Farm not found or you do not have access to this farm"
            });

        }


        // ==========================================
        // CHECK CROP OWNERSHIP
        // ==========================================

        const [existingCrop] = await pool.query(
            `
            SELECT c.crop_id
            FROM crops c
            INNER JOIN farms f
                ON c.farm_id = f.farm_id
            WHERE c.crop_id = ?
            AND f.user_id = ?
            `,
            [id, user_id]
        );


        if (existingCrop.length === 0) {

            return res.status(404).json({
                success: false,
                message: "Crop not found"
            });

        }


        // ==========================================
        // UPDATE
        // ==========================================

        await pool.query(
            `
            UPDATE crops
            SET
                farm_id = ?,
                category_id = ?,
                crop_name = ?,
                seed_type = ?,
                planting_date = ?,
                expected_harvest_date = ?,
                crop_status = ?,
                quantity_or_area = ?,
                unit = ?,
                notes = ?
            WHERE crop_id = ?
            `,
            [
                farm_id,
                category_id || null,
                crop_name,
                seed_type || null,
                planting_date || null,
                expected_harvest_date || null,
                crop_status || "planned",
                quantity_or_area || null,
                unit || null,
                notes || null,
                id
            ]
        );


        res.status(200).json({

            success: true,

            message: "Crop updated successfully"

        });

    } catch (error) {

        console.error("Update crop error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while updating crop"
        });

    }

};


// ==================================================
// DELETE CROP
// ==================================================

const deleteCrop = async (req, res) => {

    try {

        const user_id = req.user.user_id;

        const { id } = req.params;


        // ==========================================
        // CHECK OWNERSHIP
        // ==========================================

        const [existingCrop] = await pool.query(
            `
            SELECT c.crop_id
            FROM crops c
            INNER JOIN farms f
                ON c.farm_id = f.farm_id
            WHERE c.crop_id = ?
            AND f.user_id = ?
            `,
            [id, user_id]
        );


        if (existingCrop.length === 0) {

            return res.status(404).json({
                success: false,
                message: "Crop not found"
            });

        }


        // ==========================================
        // DELETE
        // ==========================================

        await pool.query(
            `
            DELETE FROM crops
            WHERE crop_id = ?
            `,
            [id]
        );


        res.status(200).json({

            success: true,

            message: "Crop deleted successfully"

        });

    } catch (error) {

        console.error("Delete crop error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while deleting crop"
        });

    }

};


// ==================================================
// EXPORT
// ==================================================

module.exports = {
    createCrop,
    getCrops,
    getCrop,
    updateCrop,
    deleteCrop
};