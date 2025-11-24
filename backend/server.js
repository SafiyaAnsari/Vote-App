// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const candidateRoutes = require('./routes/candidateRoutes');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

connectDB();

app.use('/users', userRoutes);
app.use('/candidates', candidateRoutes);

app.get('/', (req, res) => res.send('Voting API running'));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
