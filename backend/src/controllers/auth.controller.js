const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const otpStore = require("../utils/otpStore");

const {
    findUserByEmail,
    createUser
} = require("../models/user.model");


// 🔐 REGISTER
exports.register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const existingUser = await findUserByEmail(email);

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await createUser({
            name,
            email,
            password_hash: hashedPassword,
            role: role || "parent"
        });

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: newUser
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// 🔐 LOGIN WITH PASSWORD
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await findUserByEmail(email);

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.json({
            success: true,
            token,
            user
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// 📩 SEND OTP
exports.sendOtp = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await findUserByEmail(email);

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User not found"
            });
        }

        // generate random 6-digit otp
        const otp = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        // store otp
        otpStore[email] = otp;

        console.log("=================================");
        console.log("EMAIL:", email);
        console.log("OTP:", otp);
        console.log("=================================");

        res.json({
            success: true,
            message: "OTP sent successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// ✅ VERIFY OTP
exports.verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        // check otp exists
        if (!otpStore[email]) {
            return res.status(400).json({
                success: false,
                message: "OTP not found"
            });
        }

        // compare otp
        if (otpStore[email] !== otp) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }

        // find user
        const user = await findUserByEmail(email);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // generate token
        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        // remove otp after successful verification
        delete otpStore[email];

        res.json({
            success: true,
            message: "OTP verified successfully",
            token,
            user
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

// 🔒 RESET PASSWORD
exports.resetPassword = async (req, res) => {

    try {

        const { email, newPassword } = req.body;

        // find user
        const user = await findUserByEmail(email);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // hash new password
        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );

        // update password
        const { pool } = require("../config/db");

        await pool.query(
            `
            UPDATE users
            SET password_hash = $1
            WHERE email = $2
            `,
            [hashedPassword, email]
        );

        res.json({
            success: true,
            message: "Password reset successful"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};