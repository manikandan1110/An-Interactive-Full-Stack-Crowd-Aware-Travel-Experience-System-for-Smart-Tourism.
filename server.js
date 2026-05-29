require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const locationRoutes = require('./routes/location.routes');
const crowdRoutes = require('./routes/crowd.routes');
const gamificationRoutes = require('./routes/gamification.routes');
const bookingRoutes = require('./routes/booking.routes');
const searchRoutes = require('./routes/search.routes');
const adminRoutes = require('./routes/admin.routes');
const placeDetailsRoutes = require('./routes/placeDetails.routes');
const messageRoutes = require('./routes/message.routes');

const app = express();

let isReady = false;
let startupError = null;

// Startup Error Protection Middleware
app.use((req, res, next) => {
  if (startupError) {
    return res.status(500).send(`
      <h2>Backend Startup Error</h2>
      <p>The application encountered a fatal error during startup and failed to load.</p>
      <pre>${startupError.stack || startupError.message || startupError}</pre>
    `);
  }
  if (!isReady) {
    return res.status(503).send('<h2>Server is starting up...</h2><p>Please wait or refresh in a few seconds.</p>');
  }
  next();
});

app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/locations', locationRoutes);
app.use('/crowd', crowdRoutes);
app.use('/gamification', gamificationRoutes);
app.use('/booking', bookingRoutes);
app.use('/search', searchRoutes);
app.use('/admin', adminRoutes);
app.use('/places', placeDetailsRoutes);
app.use('/messages', messageRoutes);

const { MongoMemoryServer } = require('mongodb-memory-server');

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`HTTP Server is running on port ${PORT}. Attempting to boot database...`);
});

// Prevent unhandled promise rejections from crashing the whole node process safely
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception thrown:', error);
});

// If port is busy, handle it automatically
server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is busy. Exiting to prevent port cycling.`);
    process.exit(1);
  } else {
    startupError = e;
  }
});

// Connect to MongoDB In-Memory Server safely
const startServer = async () => {
  try {
    const mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    
    await mongoose.connect(uri);
    console.log('Connected to In-Memory MongoDB Successfully (Zero Config)');
    
    // Auto-seed required 30 default Tamil Nadu tourism locations if DB is empty
    const seedDatabase = require('./seedRunner');
    await seedDatabase();
    
    isReady = true;
    console.log('Server is fully ready!');
  } catch (err) {
    startupError = err;
    console.error('Backend Startup Error:', err);
  }
};

startServer();
