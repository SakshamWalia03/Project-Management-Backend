import { Router } from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
  verifyEmail,
  resendVerificationEmail,
  refreshAccessToken,
  forgotPassword,
  resetForgotPassword,
  changePassword,
} from "../controllers/auth.controllers.js";
import { validate } from "../middlewares/validator.middleware.js";
import {
  userRegisterValidator,
  userLoginValidator,
  userChangeCurrentPasswordValidator,
  userForgotPasswordValidator,
} from "../validators/index.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

// POST /register - Register new user
router.post("/register", userRegisterValidator(), validate, registerUser);

// POST /login - User login
router.post("/login", userLoginValidator(), validate, loginUser);

// POST /refresh-token - Refresh access token
router.post("/refresh-token", refreshAccessToken);

// GET /verify-email/:verificationToken - Verify email
router.get("/verify-email/:verificationToken", verifyEmail);

// POST /forgot-password - Request password reset
router.post(
  "/forgot-password",
  userForgotPasswordValidator(),
  validate,
  forgotPassword,
);

// POST /reset-password/:resetToken - Reset forgotten password
router.post("/reset-password/:resetToken", verifyJWT, resetForgotPassword);

// POST /logout - User logout (secured)
router.post("/logout", verifyJWT, logoutUser);

// GET /current-user - Get current user info (secured)
router.get("/current-user", verifyJWT, getCurrentUser);

// POST /change-password - Change password (secured)
router.post(
  "/change-password",
  verifyJWT,
  userChangeCurrentPasswordValidator(),
  validate,
  changePassword,
);

// POST /resend-email-verification - Resend verification email (secured)
router.post("/resend-email-verification", verifyJWT, resendVerificationEmail);

export default router;