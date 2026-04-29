import joi from "joi";

export const createUserSchema= joi.object({
    name: joi.string().min(3).max(50).required(),
    email: joi.string().email().required(),
    password:joi.string().min(16).required(),
    role: joi.string().valid("user","admin").optional(),
});

export const updateUserSchema = joi.object({
    name: joi.string().min(3).max(50).required(),
    email: joi.string().email().required(),
    password: joi.string().min(16).required(),
    role: joi.string().valid("user", "admin").optional(),
  })
  .min(1);