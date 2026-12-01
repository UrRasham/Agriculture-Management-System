const pool = require("../config/database");


// ==================================================
// CREATE EXPENSE
// ==================================================

const createExpense = async (req, res) => {

    try {

        const user_id = req.user.user_id;

        const {
            farm_id,
            crop_id,
            category,
            description,
            amount,
            expense_date
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (!farm_id) {

            return res.status(400).json({
                success: false,
                message: "Farm is required"
            });

        }

        if (!category || !category.trim()) {

            return res.status(400).json({
                success: false,
                message: "Expense category is required"
            });

        }

        if (
            amount === undefined ||
            amount === null ||
            amount === ""
        ) {

            return res.status(400).json({
                success: false,
                message: "Expense amount is required"
            });

        }

        if (Number(amount) <= 0) {

            return res.status(400).json({
                success: false,
                message: "Expense amount must be greater than 0"
            });

        }

        if (!expense_date) {

            return res.status(400).json({
                success: false,
                message: "Expense date is required"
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
                message: "You are not authorized to add an expense to this farm"
            });

        }


        // ==========================================
        // CHECK CROP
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
                [
                    crop_id,
                    farm_id,
                    user_id
                ]
            );


            if (crops.length === 0) {

                return res.status(403).json({
                    success: false,
                    message: "You are not authorized to use this crop for this expense"
                });

            }

        }


        // ==========================================
        // INSERT EXPENSE
        // ==========================================

        const [result] = await pool.query(
            `INSERT INTO expenses
            (
                farm_id,
                crop_id,
                category,
                description,
                amount,
                expense_date
            )
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                farm_id,
                crop_id || null,
                category.trim(),
                description || null,
                Number(amount),
                expense_date
            ]
        );


        // ==========================================
        // RESPONSE
        // ==========================================

        res.status(201).json({

            success: true,

            message: "Expense created successfully",

            expense_id: result.insertId

        });

    } catch (error) {

        console.error(
            "Create expense error:",
            error
        );

        res.status(500).json({

            success: false,

            message: "Server error while creating expense"

        });

    }

};



// ==================================================
// GET ALL EXPENSES
// ==================================================

const getExpenses = async (req, res) => {

    try {

        const user_id = req.user.user_id;


        const [expenses] = await pool.query(

            `SELECT
                e.expense_id,
                e.farm_id,
                e.crop_id,
                e.category,
                e.description,
                e.amount,
                e.expense_date,
                e.created_at,

                f.farm_name,

                c.crop_name

             FROM expenses e

             INNER JOIN farms f
                ON e.farm_id = f.farm_id

             LEFT JOIN crops c
                ON e.crop_id = c.crop_id

             WHERE f.user_id = ?

             ORDER BY e.expense_date DESC,
                      e.expense_id DESC`,

            [user_id]

        );


        res.json({

            success: true,

            expenses

        });

    } catch (error) {

        console.error(
            "Get expenses error:",
            error
        );

        res.status(500).json({

            success: false,

            message: "Server error while fetching expenses"

        });

    }

};



// ==================================================
// GET SINGLE EXPENSE
// ==================================================

const getExpense = async (req, res) => {

    try {

        const user_id = req.user.user_id;

        const { id } = req.params;


        const [expenses] = await pool.query(

            `SELECT
                e.expense_id,
                e.farm_id,
                e.crop_id,
                e.category,
                e.description,
                e.amount,
                e.expense_date,
                e.created_at,

                f.farm_name,

                c.crop_name

             FROM expenses e

             INNER JOIN farms f
                ON e.farm_id = f.farm_id

             LEFT JOIN crops c
                ON e.crop_id = c.crop_id

             WHERE e.expense_id = ?
             AND f.user_id = ?`,

            [
                id,
                user_id
            ]

        );


        if (expenses.length === 0) {

            return res.status(404).json({

                success: false,

                message: "Expense not found"

            });

        }


        res.json({

            success: true,

            expense: expenses[0]

        });

    } catch (error) {

        console.error(
            "Get expense error:",
            error
        );

        res.status(500).json({

            success: false,

            message: "Server error while fetching expense"

        });

    }

};



// ==================================================
// UPDATE EXPENSE
// ==================================================

const updateExpense = async (req, res) => {

    try {

        const user_id = req.user.user_id;

        const { id } = req.params;

        const {
            farm_id,
            crop_id,
            category,
            description,
            amount,
            expense_date
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (!farm_id) {

            return res.status(400).json({

                success: false,

                message: "Farm is required"

            });

        }

        if (!category || !category.trim()) {

            return res.status(400).json({

                success: false,

                message: "Expense category is required"

            });

        }

        if (
            amount === undefined ||
            amount === null ||
            amount === ""
        ) {

            return res.status(400).json({

                success: false,

                message: "Expense amount is required"

            });

        }

        if (Number(amount) <= 0) {

            return res.status(400).json({

                success: false,

                message: "Expense amount must be greater than 0"

            });

        }

        if (!expense_date) {

            return res.status(400).json({

                success: false,

                message: "Expense date is required"

            });

        }


        // ==========================================
        // CHECK EXPENSE OWNERSHIP
        // ==========================================

        const [existing] = await pool.query(

            `SELECT e.expense_id
             FROM expenses e
             INNER JOIN farms f
                ON e.farm_id = f.farm_id
             WHERE e.expense_id = ?
             AND f.user_id = ?`,

            [
                id,
                user_id
            ]

        );


        if (existing.length === 0) {

            return res.status(404).json({

                success: false,

                message: "Expense not found"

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

            [
                farm_id,
                user_id
            ]

        );


        if (farms.length === 0) {

            return res.status(403).json({

                success: false,

                message: "You are not authorized to use this farm"

            });

        }


        // ==========================================
        // CHECK CROP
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

                [
                    crop_id,
                    farm_id,
                    user_id
                ]

            );


            if (crops.length === 0) {

                return res.status(403).json({

                    success: false,

                    message: "You are not authorized to use this crop"

                });

            }

        }


        // ==========================================
        // UPDATE
        // ==========================================

        await pool.query(

            `UPDATE expenses

             SET
                farm_id = ?,
                crop_id = ?,
                category = ?,
                description = ?,
                amount = ?,
                expense_date = ?

             WHERE expense_id = ?`,

            [
                farm_id,
                crop_id || null,
                category.trim(),
                description || null,
                Number(amount),
                expense_date,
                id
            ]

        );


        res.json({

            success: true,

            message: "Expense updated successfully"

        });

    } catch (error) {

        console.error(
            "Update expense error:",
            error
        );

        res.status(500).json({

            success: false,

            message: "Server error while updating expense"

        });

    }

};



// ==================================================
// DELETE EXPENSE
// ==================================================

const deleteExpense = async (req, res) => {

    try {

        const user_id = req.user.user_id;

        const { id } = req.params;


        // ==========================================
        // CHECK OWNERSHIP
        // ==========================================

        const [expenses] = await pool.query(

            `SELECT e.expense_id
             FROM expenses e

             INNER JOIN farms f
                ON e.farm_id = f.farm_id

             WHERE e.expense_id = ?
             AND f.user_id = ?`,

            [
                id,
                user_id
            ]

        );


        if (expenses.length === 0) {

            return res.status(404).json({

                success: false,

                message: "Expense not found"

            });

        }


        // ==========================================
        // DELETE
        // ==========================================

        await pool.query(

            `DELETE FROM expenses
             WHERE expense_id = ?`,

            [id]

        );


        res.json({

            success: true,

            message: "Expense deleted successfully"

        });

    } catch (error) {

        console.error(
            "Delete expense error:",
            error
        );

        res.status(500).json({

            success: false,

            message: "Server error while deleting expense"

        });

    }

};



// ==================================================
// EXPORT
// ==================================================

module.exports = {

    createExpense,

    getExpenses,

    getExpense,

    updateExpense,

    deleteExpense

};