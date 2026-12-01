const pool = require("../config/database");

// ==========================================================
// GET FARMER REPORT
// ==========================================================

const getReport = async (req, res) => {
    try {

        // Logged-in user's ID
        const user_id = req.user.user_id;


        // ==================================================
        // TOTAL FARMS
        // ==================================================

        const [farmRows] = await pool.query(
            `
            SELECT COUNT(*) AS total_farms
            FROM farms
            WHERE user_id = ?
            `,
            [user_id]
        );


        // ==================================================
        // TOTAL CROPS
        // ==================================================

        const [cropRows] = await pool.query(
            `
            SELECT COUNT(*) AS total_crops
            FROM crops c
            INNER JOIN farms f
                ON c.farm_id = f.farm_id
            WHERE f.user_id = ?
            `,
            [user_id]
        );


        // ==================================================
        // TOTAL HARVEST
        // ==================================================

        const [harvestRows] = await pool.query(
            `
            SELECT
                COALESCE(SUM(h.quantity), 0) AS total_harvest
            FROM harvests h
            INNER JOIN crops c
                ON h.crop_id = c.crop_id
            INNER JOIN farms f
                ON c.farm_id = f.farm_id
            WHERE f.user_id = ?
            `,
            [user_id]
        );


        // ==================================================
        // TOTAL INCOME
        // ==================================================

        const [incomeRows] = await pool.query(
            `
            SELECT
                COALESCE(SUM(i.amount), 0) AS total_income
            FROM income i
            INNER JOIN farms f
                ON i.farm_id = f.farm_id
            WHERE f.user_id = ?
            `,
            [user_id]
        );


        // ==================================================
        // TOTAL EXPENSE
        // ==================================================

        const [expenseRows] = await pool.query(
            `
            SELECT
                COALESCE(SUM(e.amount), 0) AS total_expense
            FROM expenses e
            INNER JOIN farms f
                ON e.farm_id = f.farm_id
            WHERE f.user_id = ?
            `,
            [user_id]
        );


        // ==================================================
        // TOTAL INVENTORY ITEMS
        // ==================================================

        const [inventoryRows] = await pool.query(
            `
            SELECT COUNT(*) AS total_inventory
            FROM inventory
            WHERE user_id = ?
            `,
            [user_id]
        );


        // ==================================================
        // LOW STOCK ITEMS
        // ==================================================

        const [lowStockRows] = await pool.query(
            `
            SELECT COUNT(*) AS low_stock
            FROM inventory
            WHERE user_id = ?
            AND current_quantity <= minimum_quantity
            `,
            [user_id]
        );


        // ==================================================
        // CALCULATE PROFIT
        // ==================================================

        const totalIncome =
            Number(incomeRows[0].total_income || 0);

        const totalExpense =
            Number(expenseRows[0].total_expense || 0);

        const netProfit =
            totalIncome - totalExpense;


        // ==================================================
        // FINAL RESPONSE
        // ==================================================

        res.json({
            success: true,
            message: "Report generated successfully",

            data: {
                total_farms:
                    Number(farmRows[0].total_farms || 0),

                total_crops:
                    Number(cropRows[0].total_crops || 0),

                total_harvest:
                    Number(harvestRows[0].total_harvest || 0),

                total_income:
                    totalIncome,

                total_expense:
                    totalExpense,

                net_profit:
                    netProfit,

                total_inventory:
                    Number(
                        inventoryRows[0].total_inventory || 0
                    ),

                low_stock:
                    Number(
                        lowStockRows[0].low_stock || 0
                    )
            }
        });

    } catch (error) {

        console.error(
            "Generate report error:",
            error
        );

        res.status(500).json({
            success: false,
            message: "Failed to generate report"
        });
    }
};


// ==========================================================
// EXPORT
// ==========================================================

module.exports = {
    getReport
};