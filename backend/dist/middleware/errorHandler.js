"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
// Centralized error handler to avoid leaking internals
function errorHandler(err, _req, res, _next) {
    // eslint-disable-next-line no-console
    console.error(err);
    const status = 500;
    const message = 'Internal server error';
    res.status(status).json({ message });
}
