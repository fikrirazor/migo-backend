"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMiddleware = void 0;
const http_status_codes_1 = require("http-status-codes");
const errorMiddleware = (err, req, res, next) => {
    console.error(err.stack);
    let statusCode = err.statusCode || http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR;
    let message = err.message || 'Internal Server Error';
    if (err.name === 'ValidationError') {
        statusCode = http_status_codes_1.StatusCodes.BAD_REQUEST;
        message = 'Validation Error';
    }
    else if (err.name === 'CastError') {
        statusCode = http_status_codes_1.StatusCodes.BAD_REQUEST;
        message = 'Invalid ID format';
    }
    else if (err.code === 11000) {
        statusCode = http_status_codes_1.StatusCodes.CONFLICT;
        message = 'Duplicate field value entered';
    }
    res.status(statusCode).json({
        status: 'error',
        statusCode,
        message,
    });
};
exports.errorMiddleware = errorMiddleware;
//# sourceMappingURL=error.middleware.js.map