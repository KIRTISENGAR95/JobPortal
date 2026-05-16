const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
    try {
        let mongoUri = process.env.MONGO_URI;

        // Try connecting to MongoDB Atlas (or provided URI)
        if (process.env.NODE_ENV === 'development') {
            try {
                const conn = await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10000 });
                console.log(`Connected to MongoDB Atlas: ${conn.connection.host}`);
                return;
            } catch (error) {
                console.log('MongoDB Atlas connection failed, starting In-Memory MongoDB...');
                console.log('Error:', error.message);
                const mongoServer = await MongoMemoryServer.create();
                mongoUri = mongoServer.getUri();
            }
        }

        const conn = await mongoose.connect(mongoUri);
        console.log(`Connected to MongoDB Database: ${conn.connection.host}`);
    } catch (error) {
        console.log(`MongoDB Connection Error: ${error}`);
        process.exit(1);
    }
};

module.exports = connectDB;
