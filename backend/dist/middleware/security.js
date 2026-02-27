"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiRateLimiter = exports.corsMiddleware = exports.securityHeaders = void 0;
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const cors_1 = __importDefault(require("cors"));
const env_1 = require("../config/env");
exports.securityHeaders = (0, helmet_1.default)({
    contentSecurityPolicy: false,
});
exports.corsMiddleware = (0, cors_1.default)({
    origin: env_1.env.corsOrigin,
    credentials: true,
});
exports.apiRateLimiter = (0, express_rate_limit_1.default)({
    windowMs: env_1.env.rateLimitWindowMinutes * 60 * 1000,
    max: env_1.env.rateLimitMaxRequests,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        res.status(429).json({ message: 'Too many requests, please try again later.' });
    },
});
