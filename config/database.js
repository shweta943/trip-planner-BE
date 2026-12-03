import mongoose from 'mongoose';
const { MONGODB_URI, MONGODB_DB_NAME } = process.env;

export const connectDB = async () => {
    if (!MONGODB_URI || !MONGODB_DB_NAME) {
        throw new Error('MONGODB_URI and MONGODB_DB_NAME must be configured.');
    }

    try {
        await mongoose.connect(MONGODB_URI, { dbName: MONGODB_DB_NAME });
        console.log(`MongoDB connected to database: ${MONGODB_DB_NAME}`);
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        throw error;
    }
};
