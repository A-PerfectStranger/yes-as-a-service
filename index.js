const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// Load acceptance reasons from JSON
const reasons = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'reasons.json'), 'utf-8')
);

function getRandomReason(list = reasons) {
  return list[Math.floor(Math.random() * list.length)];
}

function createApp(options = {}) {
  const {
    rateLimitWindowMs = 60 * 1000, // 1 minute
    rateLimitMax = 120,
    trustProxy = 1
  } = options;

  const app = express();
  app.use(cors());
  app.set('trust proxy', trustProxy);

  // Health check endpoint (exempt from rate limiting)
  app.get('/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'yes-as-a-service',
      reasons: reasons.length
    });
  });

  // Rate limiter: 120 requests per minute per IP
  const limiter = rateLimit({
    windowMs: rateLimitWindowMs,
    max: rateLimitMax,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => {
      return req.headers['cf-connecting-ip'] || req.ip;
    },
    message: {
      error: 'Whoa there, optimist! Too many requests, please try again later. (120 reqs/min/IP)'
    }
  });

  app.use(limiter);

  // Random acceptance reason endpoint
  app.get('/yes', (req, res) => {
    const reason = getRandomReason();
    res.json({ reason });
  });

  return app;
}

const app = createApp();

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Yes-as-a-Service is enthusiastically running on port ${PORT}`);
  });
}

module.exports = { app, createApp, getRandomReason, reasons };
