"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const http_status_codes_1 = require("http-status-codes");
const router = (0, express_1.Router)();
router.get('/', (req, res) => {
    res.status(http_status_codes_1.StatusCodes.OK).json({
        status: 'success',
        message: 'API is running successfully!',
    });
});
router.get('/health', (req, res) => {
    res.status(http_status_codes_1.StatusCodes.OK).json({
        status: 'success',
        message: 'Health check passed',
    });
});
router.use((req, res) => {
    res.status(http_status_codes_1.StatusCodes.NOT_FOUND).json({
        status: 'fail',
        message: `Route ${req.originalUrl} not found`,
    });
});
exports.default = router;
//# sourceMappingURL=index.js.map