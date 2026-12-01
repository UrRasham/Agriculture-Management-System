const pool = require("../config/database");


// =====================================================
// CREATE HARVEST
// =====================================================

const createHarvest = async (req, res) => {

    try {

        const user_id = req.user.user_id;

        const {
            crop_id,
            harvest_date,
            quantity,
            unit,
            quality,
            selling_price,
            notes
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (
            !crop_id ||
            !harvest_date ||
            quantity === undefined ||
            !unit
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "Crop, harvest date, quantity and unit are required"
            });

        }


        if (Number(quantity) <= 0) {

            return res.status(400).json({
                success: false,
                message:
                    "Quantity must be greater than zero"
            });

        }


        if (
            selling_price !== undefined &&
            selling_price !== null &&
            Number(selling_price) < 0
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "Selling price cannot be negative"
            });

        }


        // ==========================================
        // CHECK CROP OWNERSHIP
        // ==========================================

        const [cropRows] = await pool.query(
            `
            SELECT
                c.crop_id,
                c.crop_name,
                f.farm_id,
                f.farm_name
            FROM crops c
            INNER JOIN farms f
                ON c.farm_id = f.farm_id
            WHERE c.crop_id = ?
            AND f.user_id = ?
            `,
            [crop_id, user_id]
        );


        if (cropRows.length === 0) {

            return res.status(403).json({
                success: false,
                message:
                    "You are not authorized to add a harvest for this crop"
            });

        }


        // ==========================================
        // CALCULATE TOTAL REVENUE
        // ==========================================

        const quantityValue = Number(quantity);

        const sellingPriceValue =
            selling_price === undefined ||
            selling_price === null ||
            selling_price === ""
                ? 0
                : Number(selling_price);


        const totalRevenue =
            quantityValue * sellingPriceValue;


        // ==========================================
        // INSERT HARVEST
        // ==========================================

        const [result] = await pool.query(
            `
            INSERT INTO harvests
            (
                crop_id,
                harvest_date,
                quantity,
                unit,
                quality,
                selling_price,
                total_revenue,
                notes
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `,
            [
                crop_id,
                harvest_date,
                quantityValue,
                unit,
                quality || null,
                sellingPriceValue,
                totalRevenue,
                notes || null
            ]
        );


        // ==========================================
        // RESPONSE
        // ==========================================

        res.status(201).json({

            success: true,

            message: "Harvest created successfully",

            harvest: {
                harvest_id: result.insertId,
                crop_id,
                harvest_date,
                quantity: quantityValue,
                unit,
                quality: quality || null,
                selling_price: sellingPriceValue,
                total_revenue: totalRevenue,
                notes: notes || null
            }

        });


    } catch (error) {

        console.error(
            "Create harvest error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Server error while creating harvest"

        });

    }

};



// =====================================================
// GET ALL HARVESTS
// =====================================================

const getHarvests = async (req, res) => {

    try {

        const user_id = req.user.user_id;


        const [harvests] = await pool.query(
            `
            SELECT
                h.harvest_id,
                h.crop_id,
                c.crop_name,
                f.farm_id,
                f.farm_name,
                h.harvest_date,
                h.quantity,
                h.unit,
                h.quality,
                h.selling_price,
                h.total_revenue,
                h.notes,
                h.created_at
            FROM harvests h

            INNER JOIN crops c
                ON h.crop_id = c.crop_id

            INNER JOIN farms f
                ON c.farm_id = f.farm_id

            WHERE f.user_id = ?

            ORDER BY h.harvest_date DESC,
                     h.harvest_id DESC
            `,
            [user_id]
        );


        res.json({

            success: true,

            count: harvests.length,

            harvests

        });


    } catch (error) {

        console.error(
            "Get harvests error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Server error while fetching harvests"

        });

    }

};



// =====================================================
// GET SINGLE HARVEST
// =====================================================

const getHarvestById = async (req, res) => {

    try {

        const user_id = req.user.user_id;

        const { id } = req.params;


        const [harvests] = await pool.query(
            `
            SELECT
                h.harvest_id,
                h.crop_id,
                c.crop_name,
                f.farm_id,
                f.farm_name,
                h.harvest_date,
                h.quantity,
                h.unit,
                h.quality,
                h.selling_price,
                h.total_revenue,
                h.notes,
                h.created_at
            FROM harvests h

            INNER JOIN crops c
                ON h.crop_id = c.crop_id

            INNER JOIN farms f
                ON c.farm_id = f.farm_id

            WHERE h.harvest_id = ?
            AND f.user_id = ?
            `,
            [id, user_id]
        );


        if (harvests.length === 0) {

            return res.status(404).json({

                success: false,

                message: "Harvest not found"

            });

        }


        res.json({

            success: true,

            harvest: harvests[0]

        });


    } catch (error) {

        console.error(
            "Get harvest error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Server error while fetching harvest"

        });

    }

};



// =====================================================
// UPDATE HARVEST
// =====================================================

const updateHarvest = async (req, res) => {

    try {

        const user_id = req.user.user_id;

        const { id } = req.params;


        const {
            crop_id,
            harvest_date,
            quantity,
            unit,
            quality,
            selling_price,
            notes
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (
            !crop_id ||
            !harvest_date ||
            quantity === undefined ||
            !unit
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Crop, harvest date, quantity and unit are required"

            });

        }


        if (Number(quantity) <= 0) {

            return res.status(400).json({

                success: false,

                message:
                    "Quantity must be greater than zero"

            });

        }


        // ==========================================
        // CHECK HARVEST OWNERSHIP
        // ==========================================

        const [existingHarvest] = await pool.query(
            `
            SELECT h.harvest_id

            FROM harvests h

            INNER JOIN crops c
                ON h.crop_id = c.crop_id

            INNER JOIN farms f
                ON c.farm_id = f.farm_id

            WHERE h.harvest_id = ?
            AND f.user_id = ?
            `,
            [id, user_id]
        );


        if (existingHarvest.length === 0) {

            return res.status(404).json({

                success: false,

                message:
                    "Harvest not found"

            });

        }


        // ==========================================
        // CHECK NEW CROP OWNERSHIP
        // ==========================================

        const [cropRows] = await pool.query(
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


        if (cropRows.length === 0) {

            return res.status(403).json({

                success: false,

                message:
                    "You are not authorized to use this crop"

            });

        }


        // ==========================================
        // CALCULATE REVENUE
        // ==========================================

        const quantityValue =
            Number(quantity);

        const sellingPriceValue =
            selling_price === undefined ||
            selling_price === null ||
            selling_price === ""
                ? 0
                : Number(selling_price);


        const totalRevenue =
            quantityValue *
            sellingPriceValue;


        // ==========================================
        // UPDATE
        // ==========================================

        await pool.query(
            `
            UPDATE harvests

            SET
                crop_id = ?,
                harvest_date = ?,
                quantity = ?,
                unit = ?,
                quality = ?,
                selling_price = ?,
                total_revenue = ?,
                notes = ?

            WHERE harvest_id = ?
            `,
            [
                crop_id,
                harvest_date,
                quantityValue,
                unit,
                quality || null,
                sellingPriceValue,
                totalRevenue,
                notes || null,
                id
            ]
        );


        res.json({

            success: true,

            message:
                "Harvest updated successfully",

            harvest: {

                harvest_id: Number(id),

                crop_id,

                harvest_date,

                quantity: quantityValue,

                unit,

                quality:
                    quality || null,

                selling_price:
                    sellingPriceValue,

                total_revenue:
                    totalRevenue,

                notes:
                    notes || null

            }

        });


    } catch (error) {

        console.error(
            "Update harvest error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Server error while updating harvest"

        });

    }

};



// =====================================================
// DELETE HARVEST
// =====================================================

const deleteHarvest = async (req, res) => {

    try {

        const user_id = req.user.user_id;

        const { id } = req.params;


        // ==========================================
        // CHECK OWNERSHIP
        // ==========================================

        const [harvests] = await pool.query(
            `
            SELECT h.harvest_id

            FROM harvests h

            INNER JOIN crops c
                ON h.crop_id = c.crop_id

            INNER JOIN farms f
                ON c.farm_id = f.farm_id

            WHERE h.harvest_id = ?
            AND f.user_id = ?
            `,
            [id, user_id]
        );


        if (harvests.length === 0) {

            return res.status(404).json({

                success: false,

                message:
                    "Harvest not found"

            });

        }


        // ==========================================
        // DELETE
        // ==========================================

        await pool.query(
            `
            DELETE FROM harvests
            WHERE harvest_id = ?
            `,
            [id]
        );


        res.json({

            success: true,

            message:
                "Harvest deleted successfully"

        });


    } catch (error) {

        console.error(
            "Delete harvest error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Server error while deleting harvest"

        });

    }

};



// =====================================================
// EXPORT
// =====================================================

module.exports = {
    createHarvest,
    getHarvests,
    getHarvestById,
    updateHarvest,
    deleteHarvest
};