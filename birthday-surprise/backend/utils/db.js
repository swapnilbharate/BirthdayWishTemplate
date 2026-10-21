const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI || process.env.MONGO_URI.includes('<username>')) {
      console.log('MongoDB connection skipped: No valid URI provided. Running in view-only mode.');
      return;
    }
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    // Commented out process.exit to prevent server crash during UI testing
    // process.exit(1);
  }
};

module.exports = connectDB;
