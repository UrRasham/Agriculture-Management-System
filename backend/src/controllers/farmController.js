const pool = require("../config/database");


// ==========================================
// CREATE FARM
// ==========================================

const createFarm = async (req, res) => {
    try {

        // Get logged-in user's ID from JWT
        const user_id = req.user.user_id;

        const {
            farm_name,
            location,
            land_area,
            land_unit,
            soil_type,
            irrigation_available,
            description
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (!farm_name || !location || !land_area) {
            return res.status(400).json({
                success: false,
                message: "Farm name, location and land area are required"
            });
        }


        // Land area must be greater than 0
        if (Number(land_area) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Farm land area must be greater than 0"
            });
        }


        // ==========================================
        // INSERT FARM
        // ==========================================

        const [result] = await pool.query(
            `INSERT INTO farms
            (
                user_id,
                farm_name,
                location,
                land_area,
                land_unit,
                soil_type,
                irrigation_available,
                description
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                user_id,
                farm_name,
                location,
                land_area,
                land_unit || "Ropani",
                soil_type || null,
                irrigation_available || false,
                description || null
            ]
        );


        // ==========================================
        // RESPONSE
        // ==========================================

        res.status(201).json({
            success: true,
            message: "Farm created successfully",
            farm: {
                farm_id: result.insertId,
                user_id,
                farm_name,
                location,
                land_area,
                land_unit: land_unit || "Ropani",
                soil_type: soil_type || null,
                irrigation_available: irrigation_available || false,
                description: description || null
            }
        });

    } catch (error) {

        console.error("Create farm error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while creating farm"
        });
    }
};



// ==========================================
// GET ALL FARMS OF LOGGED-IN FARMER
// ==========================================

const getFarms = async (req, res) => {
    try {

        // Get logged-in user's ID from JWT
        const user_id = req.user.user_id;


        const [farms] = await pool.query(
            `SELECT
                farm_id,
                user_id,
                farm_name,
                location,
                land_area,
                land_unit,
                soil_type,
                irrigation_available,
                description,
                created_at
             FROM farms
             WHERE user_id = ?
             ORDER BY created_at DESC`,
            [user_id]
        );


        res.json({
            success: true,
            count: farms.length,
            farms
        });

    } catch (error) {

        console.error("Get farms error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while fetching farms"
        });
    }
};



// ==========================================
// GET SINGLE FARM
// ==========================================

const getFarmById = async (req, res) => {
    try {

        const user_id = req.user.user_id;
        const { id } = req.params;


        const [farms] = await pool.query(
            `SELECT
                farm_id,
                user_id,
                farm_name,
                location,
                land_area,
                land_unit,
                soil_type,
                irrigation_available,
                description,
                created_at
             FROM farms
             WHERE farm_id = ?
             AND user_id = ?`,
            [id, user_id]
        );


        // Farm does not exist or belongs to another farmer
        if (farms.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Farm not found"
            });
        }


        res.json({
            success: true,
            farm: farms[0]
        });

    } catch (error) {

        console.error("Get farm error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while fetching farm"
        });
    }
};



// ==========================================
// UPDATE FARM
// ==========================================

const updateFarm = async (req, res) => {
    try {

        const user_id = req.user.user_id;
        const { id } = req.params;


        const {
            farm_name,
            location,
            land_area,
            land_unit,
            soil_type,
            irrigation_available,
            description
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (!farm_name || !location || !land_area) {
            return res.status(400).json({
                success: false,
                message: "Farm name, location and land area are required"
            });
        }


        if (Number(land_area) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Farm land area must be greater than 0"
            });
        }


        // ==========================================
        // UPDATE FARM
        // ==========================================

        const [result] = await pool.query(
            `UPDATE farms
             SET
                farm_name = ?,
                location = ?,
                land_area = ?,
                land_unit = ?,
                soil_type = ?,
                irrigation_available = ?,
                description = ?
             WHERE farm_id = ?
             AND user_id = ?`,
            [
                farm_name,
                location,
                land_area,
                land_unit || "Ropani",
                soil_type || null,
                irrigation_available || false,
                description || null,
                id,
                user_id
            ]
        );


        // Farm does not exist or belongs to another farmer
        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Farm not found or you do not have permission to update it"
            });
        }


        res.json({
            success: true,
            message: "Farm updated successfully"
        });

    } catch (error) {

        console.error("Update farm error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while updating farm"
        });
    }
};



// ==========================================
// DELETE FARM
// ==========================================

const deleteFarm = async (req, res) => {
    try {

        const user_id = req.user.user_id;
        const { id } = req.params;


        const [result] = await pool.query(
            `DELETE FROM farms
             WHERE farm_id = ?
             AND user_id = ?`,
            [id, user_id]
        );


        // Farm does not exist or belongs to another farmer
        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Farm not found or you do not have permission to delete it"
            });
        }


        res.json({
            success: true,
            message: "Farm deleted successfully"
        });

    } catch (error) {

        console.error("Delete farm error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while deleting farm"
        });
    }
};



// ==========================================
// EXPORT CONTROLLERS
// ==========================================

module.exports = {
    createFarm,
    getFarms,
    getFarmById,
    updateFarm,
    deleteFarm
};