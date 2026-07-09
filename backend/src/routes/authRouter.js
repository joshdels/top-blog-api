import { Router } from "express";
import { loginMemberPost, signupPost } from "../controllers/authControllers.js";

export const authRouter = Router();

authRouter.post("/signup",  signupPost);
authRouter.post("/login", loginMemberPost);
