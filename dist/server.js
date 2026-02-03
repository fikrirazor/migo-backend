"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const env_1 = require("./config/env");
const logger_1 = require("./utils/logger");
const logger = (0, logger_1.createLogger)('Server');
app_1.default.listen(env_1.env.port, () => {
    logger.info(`Server running on port ${env_1.env.port}`);
    logger.info(`Environment: ${env_1.env.node_env}`);
});
//# sourceMappingURL=server.js.map