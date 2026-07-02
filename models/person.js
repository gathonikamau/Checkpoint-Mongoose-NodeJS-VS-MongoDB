const mongoose = require("mongoose");

// Create Person Schema
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  age: Number,

  favoriteFoods: [String],
});

// Export the model
module.exports = mongoose.model("Person", personSchema);
