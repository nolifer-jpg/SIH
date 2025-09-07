const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const farmRoutes = require('./routes/farms');
const biosecurityRoutes = require('./routes/biosecurity');
const incidentRoutes = require('./routes/incidents');
const dashboardRoutes = require('./routes/dashboard');

const app = express();
const PORT = process.env.PORT || 5000;

// Database connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/farms', farmRoutes);
app.use('/api/biosecurity', biosecurityRoutes);
app.use('/api/incidents', incidentRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date(), 
    service: 'Farm Biosecurity API',
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Farm Biosecurity API running on port ${PORT}`);
  console.log(`📋 Available endpoints:`);
  console.log(`   POST /api/auth/register - Register new user`);
  console.log(`   POST /api/auth/login - User login`);
  console.log(`   GET  /api/farms - Get farms`);
  console.log(`   POST /api/farms - Create farm`);
  console.log(`   GET  /api/biosecurity/checklist/:type - Get checklist`);
  console.log(`   POST /api/biosecurity/check - Submit biosecurity check`);
  console.log(`   POST /api/incidents - Report incident`);
  console.log(`   GET  /api/dashboard - Get dashboard data`);
});

module.exports = app;