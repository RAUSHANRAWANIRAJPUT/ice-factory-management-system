const mongoose = require('mongoose');

async function connectDB() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    console.error(
      'MongoDB connection failed: MONGODB_URI is not configured. Add it to backend/.env.'
    );
    throw new Error('MONGODB_URI is not configured. Add it to backend/.env.');
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected successfully.');
  } catch (error) {
    const errorType = error && error.name ? error.name : 'Unknown error';
    const reason =
      error && error.codeName === 'AtlasError'
        ? 'Atlas rejected authentication; verify the database username, password, and password encoding'
        : 'check MONGODB_URI and Atlas network/access settings';
    console.error(
      `MongoDB connection failed (${errorType}). Please ${reason}.`
    );
    throw error;
  }
}

async function disconnectDB() {
  await mongoose.disconnect();
}

module.exports = { connectDB, disconnectDB };
