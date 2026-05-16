import mongoose from "mongoose";
import colors from "colors";
import { MongoMemoryServer } from 'mongodb-memory-server';

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
            family: 4, // Force IPv4
        });
        console.log(`MongoDB connected ${conn.connection.host}`.bgMagenta.white);
    } catch (error) {
        console.log(`MONGODB Atlas Error: ${error.message}`.bgRed.white);
        console.log('Falling back to Local In-Memory MongoDB...'.bgYellow.black);
        try {
            const mongoServer = await MongoMemoryServer.create();
            const mongoUri = mongoServer.getUri();
            const conn = await mongoose.connect(mongoUri);
            console.log(`In-Memory MongoDB connected: ${conn.connection.host}`.bgMagenta.white);
        } catch (memError) {
            console.log(`In-Memory MONGODB Error ${memError}`.bgRed.white);
        }
    }
};

export default connectDB;