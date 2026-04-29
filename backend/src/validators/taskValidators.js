import joi from "joi";

export const createTaskSchema = joi.object({
  title: joi.string().min(4).max(50).required(),
  description: joi.string().allow("").optional(),
  status: joi.string().valid("pending", "in_progress", "completed").optional(),
  priority: joi.string().valid("low", "medium", "high").optional(),
  dueDate: joi.date().optional().allow(null),
  UserId: joi.string().optional()
});

export const updateTaskSchema = joi.object({
  title: joi.string().min(4).max(50).optional(),
  description: joi.string().allow("").optional(),
  status: joi.string().valid("pending", "in_progress", "completed").optional(),
  priority: joi.string().valid("low", "medium", "high").optional(),
  dueDate: joi.date().allow(null),
  UserId: joi.string().max(16).optional(),
}).min(1);