"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createComplaint = createComplaint;
exports.listComplaintsForUser = listComplaintsForUser;
exports.listComplaintsForAdmin = listComplaintsForAdmin;
exports.updateComplaintStatus = updateComplaintStatus;
const db_1 = require("../config/db");
async function createComplaint(params) {
    const result = await db_1.pool.query(`INSERT INTO complaints (user_id, title, category, description, priority)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`, [params.userId, params.title, params.category, params.description, params.priority]);
    return result.rows[0];
}
async function listComplaintsForUser(userId) {
    const result = await db_1.pool.query(`SELECT * FROM complaints
     WHERE user_id = $1
     ORDER BY created_at DESC`, [userId]);
    return result.rows;
}
async function listComplaintsForAdmin(filters) {
    const conditions = [];
    const values = [];
    if (filters.status) {
        conditions.push(`status = $${conditions.length + 1}`);
        values.push(filters.status);
    }
    if (filters.category) {
        conditions.push(`category = $${conditions.length + 1}`);
        values.push(filters.category);
    }
    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const result = await db_1.pool.query(`SELECT * FROM complaints
     ${whereClause}
     ORDER BY created_at DESC`, values);
    return result.rows;
}
async function updateComplaintStatus(params) {
    const result = await db_1.pool.query(`UPDATE complaints
     SET status = $1,
         admin_notes = COALESCE($2, admin_notes),
         updated_at = NOW()
     WHERE id = $3
     RETURNING *`, [params.status, params.adminNotes || null, params.complaintId]);
    return result.rows[0] || null;
}
