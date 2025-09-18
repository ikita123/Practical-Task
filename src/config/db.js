const mongoose = require('mongoose');
const { DB } = require('../utils/constants');

const connectDB = async () => {
  try {

    if (!process.env.MONGO_URI) {
      console.error('Error: MONGO_URI not set in .env');
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    
    });

    console.log(DB.CONNECTED);

    mongoose.connection.on('error', (err) => {
      console.error(`${DB.ERROR}:`, err.message);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn(`${DB.DISCONNECTED}`);
    });

  } catch (err) {
    console.error(`${DB.ERROR}:`, err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
