const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/subjects', require('./routes/subjectRoutes'));
app.use('/api/mcqs', require('./routes/mcqRoutes'));
app.use('/api/dsa', require('./routes/dsaRoutes'));
app.use('/api/notes', require('./routes/noteRoutes'));
app.use('/api/activity', require('./routes/activityRoutes'));

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Placement Preparation Platform API' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
