// Import required packages
const mongoose = require("mongoose");
require("dotenv").config();

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Display connection status
mongoose.connection.once("open", () => {
  console.log("MongoDB Connected Successfully");
});
