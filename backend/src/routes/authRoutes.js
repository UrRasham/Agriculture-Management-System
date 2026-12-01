const express = require("express");

const {
    register,
    login,
    getProfile,
    updateProfile,
    changePassword
} = require("../controllers/authController");

const {
    authenticate
} = require("../middleware/authMiddleware");

const router = express.Router();


// ==============================
// REGISTER
// ==============================
router.post("/register", register);


// ==============================
// LOGIN
// ==============================
router.post("/login", login);


// ==============================
// GET CURRENT PROFILE
// ==============================
router.get(
    "/profile",
    authenticate,
    getProfile
);


// ==============================
// UPDATE PROFILE
// ==============================
router.put(
    "/profile",
    authenticate,
    updateProfile
);


// ==============================
// CHANGE PASSWORD
// ==============================
router.put(
    "/change-password",
    authenticate,
    changePassword
);


module.exports = router;