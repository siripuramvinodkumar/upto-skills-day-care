const express = require("express");
const router = express.Router();

const {
    register,
    login,
    sendOtp,
    verifyOtp,
    resetPassword
} = require("../controllers/auth.controller");

// existing routes
router.post("/register", register);
router.post("/login", login);

// new OTP routes
router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);
router.post("/reset-password", resetPassword);

module.exports = router;