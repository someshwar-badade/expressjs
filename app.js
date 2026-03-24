require('dotenv').config();
const express = require('express');
const dotenv = require('dotenv');
const { connectDB, sequelize } = require('./config/db');

console.log("DB Config:", {
  name: process.env.EXPRESS_DB_NAME,
  user: process.env.EXPRESS_DB_USER,
  pass: process.env.EXPRESS_DB_PASS,
  host: process.env.EXPRESS_DB_HOST,
});
connectDB();

const app = express();
app.use(express.json());

// Routes
app.use('/api', require('./routes/web'));

// Sync DB (like migrate)
sequelize.sync({ alter: true });

app.listen(3000, () => {
  console.log("Server running on port 3000");
});