const mongoose = require('mongoose');

async function connectToDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      // If using MongoDB Atlas or TLS-enabled server:
      tls: true, // enable TLS/SSL
      // tlsCAFile: '/path/to/ca-certificate.crt', // uncomment if you need a CA file
    });
    console.log("Connected to DB");
  } catch (err) {
    console.error("Error connecting to MongoDB:", err);
  }
}

module.exports = connectToDB;
