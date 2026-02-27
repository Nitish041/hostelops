"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const userModel_1 = require("../models/userModel");
const router = (0, express_1.Router)();
// Get current authenticated user profile
router.get('/me', auth_1.authenticateJwt, async (req, res) => {
    const user = await (0, userModel_1.findUserById)(req.user.id);
    if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
    }
    res.json({
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        role: user.role,
        isActive: user.is_active,
        createdAt: user.created_at,
    });
});
exports.default = router;
