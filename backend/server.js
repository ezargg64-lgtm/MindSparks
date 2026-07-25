require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const { apiLimiter } = require('./src/middleware/rateLimiters');
const errorHandler = require('./src/middleware/errorHandler');

const uploadRoutes = require('./src/routes/uploadRoutes');
const quizRoutes = require('./src/routes/quizRoutes');
const historyRoutes = require('./src/routes/historyRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Helmet Security Headers
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        scriptSrc: ["'self'"],
        imgSrc: ["'self'", 'data:', 'https:'],
      },
    },
  })
);

// 2. CORS setup
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  })
);

// 3. Global Rate Limiter
app.use('/api/', apiLimiter);

// 4. Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 5. Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    app: 'MindSparks API',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// 6. Mount API Routes
app.use('/api/upload', uploadRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/history', historyRoutes);

// 7. Error Handling Middleware
app.use(errorHandler);

// Start Server if run directly
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 MindSparks API server listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
