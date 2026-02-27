"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findUserByEmail = findUserByEmail;
exports.findUserById = findUserById;
exports.createUser = createUser;
const db_1 = require("../config/db");
async function findUserByEmail(email) {
    const result = await db_1.pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] || null;
}
async function findUserById(id) {
    const result = await db_1.pool.query('SELECT * FROM users WHERE id = $1', [id]);
    return result.rows[0] || null;
}
async function createUser(params) {
    const result = await db_1.pool.query(`INSERT INTO users (full_name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     RETURNING *`, [params.fullName, params.email, params.passwordHash, params.role || 'student']);
    return result.rows[0];
}
