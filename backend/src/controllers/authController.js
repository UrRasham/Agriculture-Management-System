const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/database");

// ==============================
// REGISTER USER
// ==============================
const register = async (req, res) => {
    try {
        const {
            full_name,
            email,
            phone,
            password,
            address
        } = req.body;

        // Check required fields
        if (!full_name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Full name, email and password are required"
            });
        }

        // Check if email already exists
        const [existingUser] = await pool.query(
            "SELECT user_id FROM users WHERE email = ?",
            [email]
        );

        if (existingUser.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user
        const [result] = await pool.query(
            `INSERT INTO users
            (full_name, email, phone, password, role, address)
            VALUES (?, ?, ?, ?, 'farmer', ?)`,
            [
                full_name,
                email,
                phone || null,
                hashedPassword,
                address || null
            ]
        );

        res.status(201).json({
            success: true,
            message: "Registration successful",
            user: {
                user_id: result.insertId,
                full_name,
                email,
                role: "farmer"
            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        res.status(500).json({
            success: false,
            message: "Server error during registration"
        });
    }
};


// ==============================
// LOGIN USER
// ==============================
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // Find user
        const [users] = await pool.query(
            `SELECT
                user_id,
                full_name,
                email,
                phone,
                password,
                role,
                address,
                status
             FROM users
             WHERE email = ?`,
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const user = users[0];

        // Check account status
        if (user.status !== "active") {
            return res.status(403).json({
                success: false,
                message: "Your account is inactive"
            });
        }

        // Compare password
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                user_id: user.user_id,
                role: user.role,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.json({
            success: true,
            message: "Login successful",
            token,
            user: {
                user_id: user.user_id,
                full_name: user.full_name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                address: user.address
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        res.status(500).json({
            success: false,
            message: "Server error during login"
        });
    }
};


// ==============================
// GET CURRENT USER PROFILE
// ==============================
const getProfile = async (req, res) => {
    try {
        const [users] = await pool.query(
            `SELECT
                user_id,
                full_name,
                email,
                phone,
                role,
                address,
                status,
                created_at
             FROM users
             WHERE user_id = ?`,
            [req.user.user_id]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.json({
            success: true,
            user: users[0]
        });

    } catch (error) {
        console.error("Profile error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// ==============================
// UPDATE PROFILE
// ==============================
const updateProfile = async (req, res) => {
    try {
        const user_id = req.user.user_id;

        const {
            full_name,
            email,
            phone,
            address
        } = req.body;

        // Validate required fields
        if (!full_name || !email) {
            return res.status(400).json({
                success: false,
                message: "Full name and email are required"
            });
        }

        // Check whether email belongs to another user
        const [existingUser] = await pool.query(
            `SELECT user_id
             FROM users
             WHERE email = ?
             AND user_id != ?`,
            [email, user_id]
        );

        if (existingUser.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered by another user"
            });
        }

        // Update profile
        await pool.query(
            `UPDATE users
             SET
                full_name = ?,
                email = ?,
                phone = ?,
                address = ?
             WHERE user_id = ?`,
            [
                full_name,
                email,
                phone || null,
                address || null,
                user_id
            ]
        );

        // Get updated user
        const [users] = await pool.query(
            `SELECT
                user_id,
                full_name,
                email,
                phone,
                role,
                address,
                status,
                created_at
             FROM users
             WHERE user_id = ?`,
            [user_id]
        );

        res.json({
            success: true,
            message: "Profile updated successfully",
            user: users[0]
        });

    } catch (error) {
        console.error("Update profile error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while updating profile"
        });
    }
};


// ==============================
// CHANGE PASSWORD
// ==============================
const changePassword = async (req, res) => {
    try {
        const user_id = req.user.user_id;

        const {
            current_password,
            new_password
        } = req.body;

        // Validate fields
        if (!current_password || !new_password) {
            return res.status(400).json({
                success: false,
                message: "Current password and new password are required"
            });
        }

        // Password length validation
        if (new_password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "New password must be at least 6 characters"
            });
        }

        // Get current password
        const [users] = await pool.query(
            `SELECT password
             FROM users
             WHERE user_id = ?`,
            [user_id]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Verify current password
        const passwordMatch = await bcrypt.compare(
            current_password,
            users[0].password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect"
            });
        }

        // Make sure new password is different
        const samePassword = await bcrypt.compare(
            new_password,
            users[0].password
        );

        if (samePassword) {
            return res.status(400).json({
                success: false,
                message: "New password must be different from current password"
            });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(
            new_password,
            10
        );

        // Update password
        await pool.query(
            `UPDATE users
             SET password = ?
             WHERE user_id = ?`,
            [
                hashedPassword,
                user_id
            ]
        );

        res.json({
            success: true,
            message: "Password changed successfully"
        });

    } catch (error) {
        console.error("Change password error:", error);

        res.status(500).json({
            success: false,
            message: "Server error while changing password"
        });
    }
};


// ==============================
// EXPORT
// ==============================
module.exports = {
    register,
    login,
    getProfile,
    updateProfile,
    changePassword
};