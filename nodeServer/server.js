// server.js

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const errorHandler = require('./middleware/errorHandler');


connectDB('mongodb://localhost:27017/ayurnutri');

const app = express();

// security middlewares
app.use(helmet());
app.use(express.json());
app.use(cors({
  origin: true, // adjust in production: list your frontend origin
  credentials: true
}));

// basic rate limiter for auth endpoints
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 30,
  message: 'Too many requests from this IP, please try again shortly'
});
app.use('/api/auth', limiter);

app.use('/api/auth', authRoutes);

// health
app.get('/hello', (req, res) => res.json({ msg: 'hello from ayurnutri backend' }));

// error handler
app.use(errorHandler);

app.listen(8080, () => {
  console.log(`Server running on port localhost`);
});
