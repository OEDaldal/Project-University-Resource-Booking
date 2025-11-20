const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { initializeDatabase } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

initializeDatabase();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
  res.json({ message: 'CampusBook API' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
