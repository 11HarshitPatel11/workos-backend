
require('dotenv').config({ override: true });

console.log('ENV CHECK:', process.env.MONGO_URI);





const express = require('express');
const mongoose = require('mongoose');
const connectDB = require('./src/config/db');







const app = express();
app.use(express.json());

connectDB();

app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});