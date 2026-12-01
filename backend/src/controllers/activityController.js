const pool = require("../config/database");


// ==================================================
// CREATE ACTIVITY
// ==================================================

const createActivity = async (req, res) => {

    try {

        // Get logged-in user's ID
        const user_id = req.user.user_id;

        const {
            crop_id,
            activity_type,
            activity_date,
            description,
            quantity,
            unit,
            cost
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (!crop_id || !activity_type || !activity_date) {

            return res.status(400).json({
                success: false,
                message: "Crop, activity type and activity date are required"
            });

        }


        // ==========================================
        // CHECK CROP BELONGS TO LOGGED-IN USER
        // ==========================================

        const [crops] = await pool.query(
            `
            SELECT c.crop_id
            FROM crops c
            INNER JOIN farms f
                ON c.farm_id = f.farm_id
            WHERE c.crop_id = ?
            AND f.user_id = ?
            `,
            [crop_id, user_id]
        );


        if (crops.length === 0) {

            return res.status(403).json({
                success: false,
                message: "Crop not found or you do not have access to this crop"
            });

        }


        // ==========================================
        // INSERT ACTIVITY
        // ==========================================

        const [result] = await pool.query(
            `
            INSERT INTO activities (
                crop_id,
                activity_type,
                activity_date,
                description,
                quantity,
                unit,
                cost
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
            `,
            [
                crop_id,
                activity_type,
                activity_date,
                description || null,
                quantity || null,
                unit || null,
                cost || 0
            ]
        );


        // ==========================================
        // RESPONSE
        // ==========================================

        res.status(201).json({

            success: true,

            message: "Activity created successfully",

            activity: {
                activity_id: result.insertId,
                crop_id,
                activity_type,
                activity_date,
                description: description || null,
                quantity: quantity || null,
                unit: unit || null,
                cost: cost || 0
            }

        });

    } catch (error) {

        console.error(
            "Create activity error:",
            error
        );

        res.status(500).json({
            success: false,
            message: "Server error while creating activity"
        });

    }

};


// ==================================================
// GET ALL ACTIVITIES
// ==================================================

const getActivities = async (req, res) => {

    try {

        const user_id = req.user.user_id;


        const [activities] = await pool.query(
            `
            SELECT
                a.activity_id,
                a.crop_id,
                a.activity_type,
                a.activity_date,
                a.description,
                a.quantity,
                a.unit,
                a.cost,
                a.created_at,
                c.crop_name,
                f.farm_id,
                f.farm_name
            FROM activities a

            INNER JOIN crops c
                ON a.crop_id = c.crop_id

            INNER JOIN farms f
                ON c.farm_id = f.farm_id

            WHERE f.user_id = ?

            ORDER BY a.activity_date DESC,
                     a.created_at DESC
            `,
            [user_id]
        );


        res.status(200).json({

            success: true,

            count: activities.length,

            activities

        });

    } catch (error) {

        console.error(
            "Get activities error:",
            error
        );

        res.status(500).json({
            success: false,
            message: "Server error while fetching activities"
        });

    }

};


// ==================================================
// GET SINGLE ACTIVITY
// ==================================================

const getActivity = async (req, res) => {

    try {

        const user_id = req.user.user_id;

        const { id } = req.params;


        const [activities] = await pool.query(
            `
            SELECT
                a.activity_id,
                a.crop_id,
                a.activity_type,
                a.activity_date,
                a.description,
                a.quantity,
                a.unit,
                a.cost,
                a.created_at,
                c.crop_name,
                f.farm_id,
                f.farm_name
            FROM activities a

            INNER JOIN crops c
                ON a.crop_id = c.crop_id

            INNER JOIN farms f
                ON c.farm_id = f.farm_id

            WHERE a.activity_id = ?
            AND f.user_id = ?
            `,
            [id, user_id]
        );


        if (activities.length === 0) {

            return res.status(404).json({
                success: false,
                message: "Activity not found"
            });

        }


        res.status(200).json({

            success: true,

            activity: activities[0]

        });

    } catch (error) {

        console.error(
            "Get activity error:",
            error
        );

        res.status(500).json({
            success: false,
            message: "Server error while fetching activity"
        });

    }

};


// ==================================================
// UPDATE ACTIVITY
// ==================================================

const updateActivity = async (req, res) => {

    try {

        const user_id = req.user.user_id;

        const { id } = req.params;

        const {
            crop_id,
            activity_type,
            activity_date,
            description,
            quantity,
            unit,
            cost
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (!crop_id || !activity_type || !activity_date) {

            return res.status(400).json({
                success: false,
                message: "Crop, activity type and activity date are required"
            });

        }


        // ==========================================
        // CHECK CROP OWNERSHIP
        // ==========================================

        const [crops] = await pool.query(
            `
            SELECT c.crop_id
            FROM crops c
            INNER JOIN farms f
                ON c.farm_id = f.farm_id
            WHERE c.crop_id = ?
            AND f.user_id = ?
            `,
            [crop_id, user_id]
        );


        if (crops.length === 0) {

            return res.status(403).json({
                success: false,
                message: "Crop not found or you do not have access to this crop"
            });

        }


        // ==========================================
        // CHECK ACTIVITY OWNERSHIP
        // ==========================================

        const [existingActivity] = await pool.query(
            `
            SELECT a.activity_id
            FROM activities a

            INNER JOIN crops c
                ON a.crop_id = c.crop_id

            INNER JOIN farms f
                ON c.farm_id = f.farm_id

            WHERE a.activity_id = ?
            AND f.user_id = ?
            `,
            [id, user_id]
        );


        if (existingActivity.length === 0) {

            return res.status(404).json({
                success: false,
                message: "Activity not found"
            });

        }


        // ==========================================
        // UPDATE ACTIVITY
        // ==========================================

        await pool.query(
            `
            UPDATE activities
            SET
                crop_id = ?,
                activity_type = ?,
                activity_date = ?,
                description = ?,
                quantity = ?,
                unit = ?,
                cost = ?
            WHERE activity_id = ?
            `,
            [
                crop_id,
                activity_type,
                activity_date,
                description || null,
                quantity || null,
                unit || null,
                cost || 0,
                id
            ]
        );


        res.status(200).json({

            success: true,

            message: "Activity updated successfully"

        });

    } catch (error) {

        console.error(
            "Update activity error:",
            error
        );

        res.status(500).json({
            success: false,
            message: "Server error while updating activity"
        });

    }

};


// ==================================================
// DELETE ACTIVITY
// ==================================================

const deleteActivity = async (req, res) => {

    try {

        const user_id = req.user.user_id;

        const { id } = req.params;


        // ==========================================
        // CHECK ACTIVITY OWNERSHIP
        // ==========================================

        const [activities] = await pool.query(
            `
            SELECT a.activity_id
            FROM activities a

            INNER JOIN crops c
                ON a.crop_id = c.crop_id

            INNER JOIN farms f
                ON c.farm_id = f.farm_id

            WHERE a.activity_id = ?
            AND f.user_id = ?
            `,
            [id, user_id]
        );


        if (activities.length === 0) {

            return res.status(404).json({
                success: false,
                message: "Activity not found"
            });

        }


        // ==========================================
        // DELETE ACTIVITY
        // ==========================================

        await pool.query(
            `
            DELETE FROM activities
            WHERE activity_id = ?
            `,
            [id]
        );


        res.status(200).json({

            success: true,

            message: "Activity deleted successfully"

        });

    } catch (error) {

        console.error(
            "Delete activity error:",
            error
        );

        res.status(500).json({
            success: false,
            message: "Server error while deleting activity"
        });

    }

};


// ==================================================
// EXPORT
// ==================================================

module.exports = {

    createActivity,
    getActivities,
    getActivity,
    updateActivity,
    deleteActivity

};