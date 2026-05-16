const express = require('express');
require('express-async-errors');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const xss = require('xss-clean');
const mongoSanitize = require('express-mongo-sanitize');
const connectDB = require('./db/connect');
const errorMiddleware = require('./middleware/errorMiddleware');

// Load env vars
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));
app.use(helmet());
app.use(xss());
app.use(mongoSanitize());

// Routes
app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/job', require('./routes/jobRoutes'));

// Validation middleware
app.use(errorMiddleware);

app.get('/', (req, res) => {
    res.send('Welcome to Job Portal API');
});

// Port
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
