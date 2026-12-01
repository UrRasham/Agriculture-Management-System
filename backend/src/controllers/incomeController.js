const pool = require("../config/database");


// ==================================================
// CREATE INCOME
// ==================================================

const createIncome = async (req, res) => {
    try {

        const user_id = req.user.user_id;

        const {
            farm_id,
            crop_id,
            source,
            description,
            amount,
            income_date
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (
            !farm_id ||
            !source ||
            !amount ||
            !income_date
        ) {
            return res.status(400).json({
                success: false,
                message: "Farm, source, amount and income date are required"
            });
        }


        if (Number(amount) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Amount must be greater than 0"
            });
        }


        // ==========================================
        // CHECK FARM OWNERSHIP
        // ==========================================

        const [farms] = await pool.query(
            `SELECT farm_id
             FROM farms
             WHERE farm_id = ?
             AND user_id = ?`,
            [farm_id, user_id]
        );


        if (farms.length === 0) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to add income for this farm"
            });
        }


        // ==========================================
        // CHECK CROP OWNERSHIP
        // ==========================================

        if (crop_id) {

            const [crops] = await pool.query(
                `SELECT c.crop_id
                 FROM crops c
                 INNER JOIN farms f
                 ON c.farm_id = f.farm_id
                 WHERE c.crop_id = ?
                 AND c.farm_id = ?
                 AND f.user_id = ?`,
                [crop_id, farm_id, user_id]
            );


            if (crops.length === 0) {
                return res.status(403).json({
                    success: false,
                    message: "You are not authorized to use this crop"
                });
            }
        }


        // ==========================================
        // INSERT INCOME
        // ==========================================

        const [result] = await pool.query(
            `INSERT INTO income
            (
                farm_id,
                crop_id,
                source,
                description,
                amount,
                income_date
            )
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                farm_id,
                crop_id || null,
                source,
                description || null,
                amount,
                income_date
            ]
        );


        // ==========================================
        // RESPONSE
        // ==========================================

        res.status(201).json({
            success: true,
            message: "Income created successfully",
            data: {
                income_id: result.insertId
            }
        });


    } catch (error) {

        console.error("Create income error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while creating income"
        });
    }
};



// ==================================================
// GET ALL INCOMES
// ==================================================

const getIncomes = async (req, res) => {

    try {

        const user_id = req.user.user_id;


        const [rows] = await pool.query(
            `SELECT
                i.income_id,
                i.farm_id,
                i.crop_id,
                f.farm_name,
                c.crop_name,
                i.source,
                i.description,
                i.amount,
                i.income_date,
                i.created_at
             FROM income i

             INNER JOIN farms f
             ON i.farm_id = f.farm_id

             LEFT JOIN crops c
             ON i.crop_id = c.crop_id

             WHERE f.user_id = ?

             ORDER BY i.income_date DESC,
                      i.income_id DESC`,
            [user_id]
        );


        res.json({
            success: true,
            data: rows
        });


    } catch (error) {

        console.error("Get incomes error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while fetching incomes"
        });
    }
};



// ==================================================
// GET SINGLE INCOME
// ==================================================

const getIncome = async (req, res) => {

    try {

        const user_id = req.user.user_id;
        const income_id = req.params.id;


        const [rows] = await pool.query(
            `SELECT
                i.income_id,
                i.farm_id,
                i.crop_id,
                f.farm_name,
                c.crop_name,
                i.source,
                i.description,
                i.amount,
                i.income_date,
                i.created_at

             FROM income i

             INNER JOIN farms f
             ON i.farm_id = f.farm_id

             LEFT JOIN crops c
             ON i.crop_id = c.crop_id

             WHERE i.income_id = ?
             AND f.user_id = ?`,
            [income_id, user_id]
        );


        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Income not found"
            });
        }


        res.json({
            success: true,
            data: rows[0]
        });


    } catch (error) {

        console.error("Get income error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while fetching income"
        });
    }
};



// ==================================================
// UPDATE INCOME
// ==================================================

const updateIncome = async (req, res) => {

    try {

        const user_id = req.user.user_id;
        const income_id = req.params.id;

        const {
            farm_id,
            crop_id,
            source,
            description,
            amount,
            income_date
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (
            !farm_id ||
            !source ||
            !amount ||
            !income_date
        ) {
            return res.status(400).json({
                success: false,
                message: "Farm, source, amount and income date are required"
            });
        }


        if (Number(amount) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Amount must be greater than 0"
            });
        }


        // ==========================================
        // CHECK FARM OWNERSHIP
        // ==========================================

        const [farms] = await pool.query(
            `SELECT farm_id
             FROM farms
             WHERE farm_id = ?
             AND user_id = ?`,
            [farm_id, user_id]
        );


        if (farms.length === 0) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to use this farm"
            });
        }


        // ==========================================
        // CHECK CROP OWNERSHIP
        // ==========================================

        if (crop_id) {

            const [crops] = await pool.query(
                `SELECT c.crop_id
                 FROM crops c

                 INNER JOIN farms f
                 ON c.farm_id = f.farm_id

                 WHERE c.crop_id = ?
                 AND c.farm_id = ?
                 AND f.user_id = ?`,
                [crop_id, farm_id, user_id]
            );


            if (crops.length === 0) {
                return res.status(403).json({
                    success: false,
                    message: "You are not authorized to use this crop"
                });
            }
        }


        // ==========================================
        // CHECK INCOME OWNERSHIP
        // ==========================================

        const [existing] = await pool.query(
            `SELECT i.income_id
             FROM income i

             INNER JOIN farms f
             ON i.farm_id = f.farm_id

             WHERE i.income_id = ?
             AND f.user_id = ?`,
            [income_id, user_id]
        );


        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Income not found"
            });
        }


        // ==========================================
        // UPDATE
        // ==========================================

        await pool.query(
            `UPDATE income
             SET
                farm_id = ?,
                crop_id = ?,
                source = ?,
                description = ?,
                amount = ?,
                income_date = ?

             WHERE income_id = ?`,
            [
                farm_id,
                crop_id || null,
                source,
                description || null,
                amount,
                income_date,
                income_id
            ]
        );


        res.json({
            success: true,
            message: "Income updated successfully"
        });


    } catch (error) {

        console.error("Update income error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while updating income"
        });
    }
};



// ==================================================
// DELETE INCOME
// ==================================================

const deleteIncome = async (req, res) => {

    try {

        const user_id = req.user.user_id;
        const income_id = req.params.id;


        // ==========================================
        // CHECK OWNERSHIP
        // ==========================================

        const [rows] = await pool.query(
            `SELECT i.income_id

             FROM income i

             INNER JOIN farms f
             ON i.farm_id = f.farm_id

             WHERE i.income_id = ?
             AND f.user_id = ?`,
            [income_id, user_id]
        );


        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Income not found"
            });
        }


        // ==========================================
        // DELETE
        // ==========================================

        await pool.query(
            `DELETE FROM income
             WHERE income_id = ?`,
            [income_id]
        );


        res.json({
            success: true,
            message: "Income deleted successfully"
        });


    } catch (error) {

        console.error("Delete income error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while deleting income"
        });
    }
};



// ==================================================
// EXPORT
// ==================================================

module.exports = {
    createIncome,
    getIncomes,
    getIncome,
    updateIncome,
    deleteIncome
};