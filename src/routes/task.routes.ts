import { Router } from "express";
import { TaskController } from "../controllers/task.controller";
import { TaskValidator } from "../middleware/task.validate";
import { verifyToken } from "../middleware/auth.middleware";

const router = Router();
const taskController = new TaskController();
const taskValidator = new TaskValidator();

router.post("/", verifyToken, taskValidator.validateCreateTask.bind(taskValidator), taskController.createTask);
router.get("/", verifyToken, taskController.getTasks);

export default router;