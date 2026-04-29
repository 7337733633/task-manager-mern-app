import expresss from "express";
import validator from "../middlewares/validator.js";
import { loginSchema, registerSchema } from "../validators/authValidators.js";
import { register, login } from "../controllers/authController.js";
const router = expresss.Router();
router.post("/register", validator(registerSchema), register);
router.post("/login", validator(loginSchema), login);
export default router;
