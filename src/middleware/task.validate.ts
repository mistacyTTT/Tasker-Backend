import { z } from "zod";
import { validate } from "./validate";
import { Priority } from "../interfaces/task.interface";

const createTaskSchema = z.object({
  title: z.string().min(1, "Task title is required."),
  description: z.string().optional(),
  day: z.string().optional(),
  priority: z.nativeEnum(Priority).optional(),
  tags: z.array(z.string()).optional(),
  assignee: z.string().optional(),
  notify: z.string().optional(),
});

export const validateCreateTask = validate(createTaskSchema);