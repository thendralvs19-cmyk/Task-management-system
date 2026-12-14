import express from "express";
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
} from "../controllers/taskController.js";

const router = express.Router();

// Keep /stats before /:id so "stats" is not treated as an ID.
router.get("/stats", getTaskStats);
router.route("/")
  .post(createTask)
  .get(getTasks);

router.route("/:id")
  .get(getTaskById)
  .patch(updateTask)
  .delete(deleteTask);

export default router;
