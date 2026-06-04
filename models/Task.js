const mongoose = require("mongoose");

// This defines the structure of your task data in MongoDB
const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please add a task title"],
    trim: true, // Removes extra spaces from the beginning/end
  },
  description: {
    type: String,
    required: [true, "Please add a description"],
  },
  completed: {
    type: Boolean,
    default: false, // New tasks will be uncompleted by default
  }
}, {
  timestamps: true // Automatically creates 'createdAt' and 'updatedAt' fields for you
});

// Export the model so our server routes can use it to talk to the DB
module.exports = mongoose.model("Task", TaskSchema);