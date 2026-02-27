"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
const express_1 = __importDefault(require("express"));
const morgan_1 = __importDefault(require("morgan"));
const security_1 = require("./middleware/security");
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const complaintRoutes_1 = __importDefault(require("./routes/complaintRoutes"));
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
const errorHandler_1 = require("./middleware/errorHandler");
function createApp() {
    const app = (0, express_1.default)();
    // Core middleware
    app.use((0, morgan_1.default)('combined'));
    app.use(express_1.default.json());
    // Security & CORS
    app.use(security_1.securityHeaders);
    app.use(security_1.corsMiddleware);
    app.use(security_1.apiRateLimiter);
    // Health check
    app.get('/health', (_req, res) => {
        res.json({ status: 'ok' });
    });
    // API routes
    app.use('/api/auth', authRoutes_1.default);
    app.use('/api/complaints', complaintRoutes_1.default);
    app.use('/api/users', userRoutes_1.default);
    // Error handler
    app.use(errorHandler_1.errorHandler);
    return app;
}
