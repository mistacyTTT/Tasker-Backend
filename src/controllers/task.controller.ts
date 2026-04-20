import { Request, Response } from "express";
import { TaskService } from "../services/task.service";
import { TaskInput } from "../interfaces/task.interface";

export class TaskController {
  private taskService: TaskService;

  constructor() {
    this.taskService = new TaskService();

    
    this.createTask = this.createTask.bind(this);
    this.getTasks = this.getTasks.bind(this);
  }

  async createTask(req: Request, res: Response): Promise<void> {
    try {
      const userId: number = (req as any).user.id;
      const input: TaskInput = req.body;
      const result = await this.taskService.createTask(userId, input);
      res.status(201).json(result);
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: "Something went wrong. Please try again.",
      });
    }
  }

  async getTasks(req: Request, res: Response): Promise<void> {
    try {
      const userId: number = (req as any).user.id;
      const result = await this.taskService.getTasks(userId);
      res.status(200).json(result);
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: "Something went wrong. Please try again.",
      });
    }
  }
}
