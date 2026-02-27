"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const complaintModel_1 = require("../models/complaintModel");
const router = (0, express_1.Router)();
// Student: create complaint
router.post('/', auth_1.authenticateJwt, (0, auth_1.authorizeRoles)('student'), async (req, res) => {
    const { title, category, description, priority } = req.body;
    if (!title || !category || !description || !priority) {
        res
            .status(400)
            .json({ message: 'title, category, description, and priority are required' });
        return;
    }
    const complaint = await (0, complaintModel_1.createComplaint)({
        userId: req.user.id,
        title,
        category,
        description,
        priority,
    });
    res.status(201).json(complaint);
});
// Student: list own complaints
router.get('/my', auth_1.authenticateJwt, (0, auth_1.authorizeRoles)('student'), async (req, res) => {
    const complaints = await (0, complaintModel_1.listComplaintsForUser)(req.user.id);
    res.json(complaints);
});
// Admin: list complaints with filters
router.get('/', auth_1.authenticateJwt, (0, auth_1.authorizeRoles)('admin'), async (req, res) => {
    const { status, category } = req.query;
    const complaints = await (0, complaintModel_1.listComplaintsForAdmin)({
        status,
        category,
    });
    res.json(complaints);
});
// Admin: update complaint status
router.patch('/:id/status', auth_1.authenticateJwt, (0, auth_1.authorizeRoles)('admin'), async (req, res) => {
    const { id } = req.params;
    const { status, adminNotes } = req.body;
    if (!status) {
        res.status(400).json({ message: 'status is required' });
        return;
    }
    const updated = await (0, complaintModel_1.updateComplaintStatus)({
        complaintId: id,
        status,
        adminNotes,
    });
    if (!updated) {
        res.status(404).json({ message: 'Complaint not found' });
        return;
    }
    res.json(updated);
});
exports.default = router;
