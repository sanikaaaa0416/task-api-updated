const express = require("express");
const router = express.Router();

// 1. Import Controllers
const taskController = require("../controllers/taskController");

// 2. Import Middleware safely
const authMiddleware = require("../middleware/authMiddleware");
const protectRoute = typeof authMiddleware === "function" 
  ? authMiddleware 
  : (authMiddleware ? authMiddleware.protectRoute : undefined);

// 🔍 BULLETPROOF SAFETY CHECK: Find out exactly who is missing
const controllers = {
  protectRoute,
  createTask: taskController?.createTask,
  getTasks: taskController?.getTasks,
  getTaskById: taskController?.getTaskById,
  updateTask: taskController?.updateTask,
  deleteTask: taskController?.deleteTask,
};

// Check if any function is missing and log a helpful message
Object.keys(controllers).forEach((name) => {
  if (!controllers[name]) {
    console.error(`❌ CRITICAL ERROR: The handler "${name}" is undefined! Check your exports/imports.`);
  }
});

// 🌌 SECURE YOUR ROUTES USING THE VERIFIED FUNCTIONS
router.route("/")
  .post(controllers.createTask, () => {}) // Using dynamic safe triggers
  .get(controllers.getTasks, () => {});    

router.route("/:id")
  .get(controllers.getTaskById, () => {})  
  .put(controllers.updateTask, () => {})   
  .delete(controllers.deleteTask, () => {}); 

// Re-write clean execution matching Express standard expectations
router.route("/")
  .post(controllers.protectRoute, controllers.createTask)
  .get(controllers.protectRoute, controllers.getTasks);

router.route("/:id")
  .get(controllers.protectRoute, controllers.getTaskById)
  .put(controllers.protectRoute, controllers.updateTask)
  .delete(controllers.protectRoute, controllers.deleteTask);

module.exports = router;