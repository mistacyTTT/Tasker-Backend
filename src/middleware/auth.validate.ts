import { z } from "zod";
import { validate } from "./validate";

const signupSchema = z.object({
  name: z.string().min(1, "Name is required."),
  email: z.string().email("Invalid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

const verifyOTPSchema = z.object({
  email: z.string().email("Invalid email address."),
  otp: z.string().length(6, "OTP must be 6 digits."),
});

const loginSchema = z.object({
  email: z.string().email("Invalid email address."),
  password: z.string().min(1, "Password is required."),
});

export const validateSignup = validate(signupSchema);
export const validateVerifyOTP = validate(verifyOTPSchema);
export const validateLogin = validate(loginSchema);