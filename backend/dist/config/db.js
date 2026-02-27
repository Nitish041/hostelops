"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = void 0;
exports.testDbConnection = testDbConnection;
const pg_1 = require("pg");
const env_1 = require("./env");
console.log('DATABASE URL BEING USED:', env_1.env.databaseUrl);
exports.pool = new pg_1.Pool({
    connectionString: env_1.env.databaseUrl,
    ssl: env_1.env.nodeEnv === 'production' ? { rejectUnauthorized: false } : false,
});
async function testDbConnection() {
    const client = await exports.pool.connect();
    try {
        await client.query('SELECT 1');
    }
    finally {
        client.release();
    }
}
