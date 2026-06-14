/**
 * Database Configuration
 * Handles MongoDB connection using Mongoose
 */

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/todo-app';

    // useNewUrlParser and useUnifiedTopology are deprecated in Mongoose 7+
    // and must NOT be passed — they cause errors with newer versions
    const connection = await mongoose.connect(mongoURI);

    console.log(`✓ MongoDB connected successfully: ${connection.connection.host}`);
    return connection;
  } catch (error) {
    console.error(`✗ Database connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
