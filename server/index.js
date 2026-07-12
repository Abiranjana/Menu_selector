require('dotenv').config();

const express = require('express');
const cors = require('cors');

const { errorHandler } = require('./lib/middleware');

// Route imports
const authRoutes = require('./routes/auth');
const preferencesRoutes = require('./routes/preferences');
const mealsRoutes = require('./routes/meals');
const categoriesRoutes = require('./routes/categories');
const recommendationsRoutes = require('./routes/recommendations');
const historyRoutes = require('./routes/history');
const exploreRoutes = require('./routes/explore');

const app = express();
const PORT = process.env.PORT || 3001;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

// ── Middleware ────────────────────────────────────────
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true,
}));
app.use(express.json());

// ── Routes ───────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/preferences', preferencesRoutes);
app.use('/api/meals', mealsRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/recommendations', recommendationsRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/explore', exploreRoutes);

// ── Health Check ─────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── Error Handler (must be last) ─────────────────────
app.use(errorHandler);

// ── Start Server ─────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  🍽️  MealMind API running on http://localhost:${PORT}`);
  console.log(`  📋 Routes: /api/auth, /api/meals, /api/recommendations, /api/history, /api/preferences, /api/explore`);
  console.log(`  🌐 CORS: ${FRONTEND_URL}\n`);
});
