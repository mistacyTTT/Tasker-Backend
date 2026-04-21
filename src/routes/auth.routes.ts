import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { validateSignup, validateVerifyOTP, validateLogin } from "../middleware/auth.validate";

const router = Router();
const authController = new AuthController();

router.post("/signup", validateSignup, authController.signup);
router.post("/verify-otp", validateVerifyOTP, authController.verifyOTP);
router.post("/login", validateLogin, authController.login);
router.post("/logout", authController.logout);

export default router;