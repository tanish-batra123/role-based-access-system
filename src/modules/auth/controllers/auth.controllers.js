import { decode } from "jsonwebtoken";
import { createAccessToken, createRefreshToken, refreshTokenHttpOnlyCookie, verifyRefreshToken } from "../../../shared/utils/token.js";
import { login, logoutService, register, rotateRefreshToken } from "../services/auth.service.js";
import { UserModel } from "../models/user.js";
import { redis } from "../../../shared/config/redis.js";
import {randomUUID} from "crypto"

export const  registerController=async (req,res) => {
    const userInfo=req.body;

    const user=await register(userInfo);

    return res.status(201).json({ success: true,message:"user is register successfully"})

    
}
const REFRESH_TTL = 7 * 24 * 60 * 60;
export const sendToken=async(user,res)=>{
      const sid = randomUUID();
  const accessToken=createAccessToken(user);
  const { token: refreshToken, jti} = createRefreshToken(user, sid);
   await redis.set( `refresh-session:${sid}`,jti, { ex: REFRESH_TTL });
  res.cookie("refreshToken",refreshToken,refreshTokenHttpOnlyCookie)
  
  return accessToken;
  
}

export const refreshTokenController =async (req,res) => {
    const oldRefreshToken = req.cookies.refreshToken;

   
     if (!oldRefreshToken) {
        return res.status(401).json({
            success: false,
            message: "Refresh token not found"
        });
    }
     const decoded=verifyRefreshToken(oldRefreshToken);
     if (!decoded.sid || !decoded.jti || !decoded.sub) {
        return res.status(401).json({
            success: false,
            message: "Invalid refresh token"
        });
    }
      const user = await UserModel.findById(decoded.sub);

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "User not found"
        });
    }
    const {
        token: newRefreshToken,
        jti: newJti
    } = createRefreshToken(user, decoded.sid);
     const rotated = await rotateRefreshToken(
        decoded.sid,
        decoded.jti,
        newJti
    );
     if (!rotated) {
        return res.status(401).json({
            success: false,
            message: "Refresh token already used or revoked"
        });
    }

    const accessToken = createAccessToken(user);
    res.cookie(
        "refreshToken",
        newRefreshToken,
        refreshTokenHttpOnlyCookie
    );


    return res.status(200).json({
        success: true,
        accessToken
    });

}

export const loginController=async (req,res) => {
    const userInfo=req.body;
    const user=await login(userInfo);
    const accessToken=await sendToken(user,res);
     return res.status(201).json({
        success: true,
        message: "User login successfully",
        accessToken,
        user
    });
    
}


export const getProfileController = async (req, res) => {
    try {
        const user = await UserModel.findById(req.userId).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            user
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
export const logoutController = async (req, res) => {
        const decoded = req.user;
        console.log("decoded",decoded);
        

        await logoutService(decoded);

        
    res.clearCookie("refreshToken", refreshTokenHttpOnlyCookie);

    return res.status(200).json({
        success: true,
        message: "User logout successfully"
    });

};