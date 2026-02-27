"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../config/env");
const userModel_1 = require("../models/userModel");
const router = (0, express_1.Router)();
router.post('/register', async (req, res) => {
    const { fullName, email, password } = req.body;
    if (!fullName || !email || !password) {
        return res.status(400).json({ message: 'fullName, email, and password are required' });
    }
    const existing = await (0, userModel_1.findUserByEmail)(email);
    if (existing) {
        return res.status(409).json({ message: 'Email already registered' });
    }
    const passwordHash = await bcryptjs_1.default.hash(password, 10);
    const user = await (0, userModel_1.createUser)({ fullName, email, passwordHash });
    const tokenPayload = {
        id: user.id,
        email: user.email,
        role: user.role,
    };
    const signOptions = {
        expiresIn: env_1.env.jwtExpiresIn,
    };
    const token = jsonwebtoken_1.default.sign(tokenPayload, env_1.env.jwtSecret, signOptions);
    return res.status(201).json({
        token,
        user: {
            id: user.id,
            fullName: user.full_name,
            email: user.email,
            role: user.role,
        },
    });
});
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'email and password are required' });
    }
    const user = await (0, userModel_1.findUserByEmail)(email);
    if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }
    const passwordMatch = await bcryptjs_1.default.compare(password, user.password_hash);
    if (!passwordMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }
    const tokenPayload = {
        id: user.id,
        email: user.email,
        role: user.role,
    };
    const signOptions = {
        expiresIn: env_1.env.jwtExpiresIn,
    };
    const token = jsonwebtoken_1.default.sign(tokenPayload, env_1.env.jwtSecret, signOptions);
    return res.json({
        token,
        user: {
            id: user.id,
            fullName: user.full_name,
            email: user.email,
            role: user.role,
        },
    });
});
exports.default = router;
