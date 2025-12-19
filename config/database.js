const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }
    
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error('\nPlease check:');
    console.error('1. Your .env file exists and has MONGODB_URI set');
    console.error('2. Your MongoDB connection string is correct');
    console.error('3. Your IP is whitelisted in MongoDB Atlas');
    console.error('4. Your database password is correct\n');
    process.exit(1);
  }
};

module.exports = connectDB;

