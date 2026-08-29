import app from './app';
import { logger } from './utils/logger';

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info(`🚀 Enterprise CRM REST API Engine running on port ${PORT}`);
  logger.info(`🌐 Health check available at http://localhost:${PORT}/health`);
});
