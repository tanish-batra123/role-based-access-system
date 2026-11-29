import { decode } from "jsonwebtoken";
import { createAccessToken, createRefreshToken, refreshTokenHttpOnlyCookie, verifyRefreshToken } from "../../../shared/utils/token.js";
import { login, register } from "../services/auth.service.js";
import { UserModel } from "../models/user.js";

export const  registerController=async (req,res) => {
    const userInfo=req.body;

    const user=await register(userInfo);

    return res.status(201).json({ success: true,message:"user is register successfully"})

    
}

export const sendToken=(user,res)=>{
  const accessToken=createAccessToken(user);
  const refreshToken=createRefreshToken(user);

  res.cookie("refreshToken",refreshToken,refreshTokenHttpOnlyCookie)
  
  return accessToken;
  
}

export const refreshTokenController =async (req,res) => {
    const refreshToken=req.cookies.refreshToken;
   
     if (!refreshToken) {
        return res.status(401).json({
            success: false,
            message: "Refresh token not found"
        });
    }
     const decoded=verifyRefreshToken(refreshToken);
     const user=await UserModel.findById(decoded.sub);
      if (!user) {
        return res.status(401).json({
            success: false,
            message: "User not found"
        });
    }

    const accessToken = createAccessToken(user);

    return res.status(200).json({
        success: true,
        accessToken
    });

}

export const loginController=async (req,res) => {
    const userInfo=req.body;
    const user=await login(userInfo);
    const accessToken=sendToken(user,res);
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

    res.clearCookie("refreshToken", refreshTokenHttpOnlyCookie);

    return res.status(200).json({
        success: true,
        message: "User logout successfully"
    });

};