import express from "express"
import { getProfileController, loginController, logoutController, refreshTokenController, registerController } from "../controllers/auth.controllers.js";
import { isAuthMiddleware } from "../../../shared/middlewares/isAuth.js";


export const authRouter=express.Router();

authRouter.post('/register',registerController);
authRouter.post('/login',loginController);
authRouter.get('/refresh',refreshTokenController);
authRouter.get('/logout',isAuthMiddleware,logoutController)
authRouter.get('/profile',isAuthMiddleware,getProfileController)