import { Router } from "express";
import { TaskController } from "../controllers/task.controller";
import { validateCreateTask } from "../middleware/task.validate";
import { verifyToken } from "../middleware/auth.middleware";

const router = Router();
const taskController = new TaskController();

router.post("/", verifyToken, validateCreateTask, taskController.createTask);
router.get("/", verifyToken, taskController.getTasks);

export default router;