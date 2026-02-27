"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const env_1 = require("./config/env");
const db_1 = require("./config/db");
async function startServer() {
    try {
        await (0, db_1.testDbConnection)();
        // eslint-disable-next-line no-console
        console.log('Database connection established');
    }
    catch (error) {
        // eslint-disable-next-line no-console
        console.error('Failed to connect to database', error);
        process.exit(1);
    }
    const app = (0, app_1.createApp)();
    app.listen(env_1.env.port, () => {
        // eslint-disable-next-line no-console
        console.log(`Server listening on port ${env_1.env.port}`);
    });
}
void startServer();
