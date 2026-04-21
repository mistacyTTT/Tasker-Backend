import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { SignupInput, VerifyOTPInput, LoginInput } from "../interfaces/auth.interface";

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
    this.signup = this.signup.bind(this);
    this.verifyOTP = this.verifyOTP.bind(this);
    this.login = this.login.bind(this);
    this.logout = this.logout.bind(this);
  }

  async signup(req: Request, res: Response): Promise<void> {
    try {
      const input: SignupInput = req.body;
      const result = await this.authService.signup(input);
      const status = result.success ? 201 : 400;
      res.status(status).json(result);
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
    }
  }

  async verifyOTP(req: Request, res: Response): Promise<void> {
    try {
      const input: VerifyOTPInput = req.body;
      const result = await this.authService.verifyOTP(input);
      const status = result.success ? 200 : 400;
      res.status(status).json(result);
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
    }
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const input: LoginInput = req.body;
      const result = await this.authService.login(input);
      const status = result.success ? 200 : 400;

      if (result.success && result.token) {
        res.cookie("token", result.token, {
          httpOnly: false,
          maxAge: 7 * 24 * 60 * 60 * 1000,
          secure: false,
          sameSite: "lax",
          path: "/",
        });
      }

      res.status(status).json(result);
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
    }
  }

  logout(req: Request, res: Response): void {
    res.clearCookie("token", {
      httpOnly: false,
      sameSite: "lax",
      secure: false,
      path: "/",
    });
    res.status(200).json({ message: "Logged out successfully" });
  }
}