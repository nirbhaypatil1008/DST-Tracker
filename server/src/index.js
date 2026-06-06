const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/ping', (req, res) => {
  res.json({ message: 'pong' });
});

// Routes
const authRouter = require('./routes/auth');
const problemsRouter = require('./routes/problems');
app.use('/api/auth', authRouter);
app.use('/api/problems', problemsRouter);

// API fallback for unknown endpoints
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

if (process.env.NODE_ENV === 'production') {
  const clientDist = path.resolve(__dirname, '..', '..', 'client', 'dist');
  app.use(express.static(clientDist));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

// Generic error handler
app.use((err, req, res, next) => {
  console.error("ERROR STACK:", err.stack || err);

  res.status(500).json({
    error: err.message || "Internal server error"
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
