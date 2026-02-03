import app from './app';
import { env } from './config/env';
import { createLogger } from './utils/logger';

const logger = createLogger('Server');

app.listen(env.port, () => {
  logger.info(`Server running on port ${env.port}`);
  logger.info(`Environment: ${env.node_env}`);
});