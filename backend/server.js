const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '.env') });

const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const { connectDB, disconnectDB } = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const customerRoutes = require('./routes/customerRoutes');
const operationsRoutes = require('./routes/operationsRoutes');
const { requireAuth, requireRole } = require('./middleware/requireAuth');

const app = express();
const port = Number(process.env.PORT || 5000);
const allowedOrigins = (process.env.FRONTEND_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.disable('x-powered-by');
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json({ limit: '10kb' }));

app.use('/api/auth', authRoutes);
app.use('/api/customer', requireAuth, requireRole('customer'), customerRoutes);
app.use('/api/operations', requireAuth, requireRole('admin', 'staff'), operationsRoutes);

app.get('/api/health', (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  res.status(databaseConnected ? 200 : 503).json({
    status: databaseConnected ? 'ok' : 'unavailable',
    database: databaseConnected ? 'connected' : 'disconnected',
  });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  if (error && error.type === 'entity.too.large') {
    return res.status(413).json({ message: 'Request body is too large.' });
  }
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ message: 'Request body must be valid JSON.' });
  }

  const errorType = error && error.name ? error.name : 'Unknown error';
  console.error(`Request failed (${errorType}).`);
  return res.status(500).json({ message: 'Internal server error.' });
});

async function startServer() {
  if (!process.env.JWT_SECRET || Buffer.byteLength(process.env.JWT_SECRET, 'utf8') < 32) {
    console.error('JWT_SECRET must be set to a random value of at least 32 bytes.');
    process.exitCode = 1;
    return;
  }
  if (allowedOrigins.length === 0) {
    console.error('FRONTEND_ORIGIN must allow the frontend origin, such as http://localhost:3000.');
    process.exitCode = 1;
    return;
  }

  try {
    await connectDB();

    const server = app.listen(port, () => {
      console.log(`Backend server listening on port ${port}.`);
    });

    let shuttingDown = false;
    const shutdown = async (signal) => {
      if (shuttingDown) return;
      shuttingDown = true;
      console.log(`${signal} received. Shutting down gracefully.`);

      try {
        await new Promise((resolve, reject) => {
          server.close((error) => (error ? reject(error) : resolve()));
        });
      } catch {
        console.error('Error while closing the HTTP server.');
        process.exitCode = 1;
      }

      try {
        await disconnectDB();
        console.log('MongoDB disconnected.');
      } catch {
        console.error('Error while disconnecting from MongoDB.');
        process.exitCode = 1;
      }
    };

    process.on('SIGINT', () => void shutdown('SIGINT'));
    process.on('SIGTERM', () => void shutdown('SIGTERM'));
  } catch {
    console.error('Backend startup failed. The server was not started.');
    process.exitCode = 1;
  }
}

startServer();
