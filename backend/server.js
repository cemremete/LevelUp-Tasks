require('dotenv').config();

const { validateEnv } = require('./src/config/envValidator');
const logger = require('./src/config/logger');

// Validate environment variables before starting
validateEnv();

const http = require('http');
const app = require('./src/app');
const { initSocket } = require('./src/socket/socketHandler');

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

// init websocket
initSocket(server);

server.listen(PORT, () => {
  logger.info(`Server started on port ${PORT}`);
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

// handle shutdown gracefully
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down...');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});
