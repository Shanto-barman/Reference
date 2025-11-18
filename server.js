const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./src/core/db');
const router = require('./app');

dotenv.config();
const app = express();

app.use(express.json());

// connect to MongoDB
connectDB();

app.use('/api', router);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`🚀 Server running on port ${port}`));
