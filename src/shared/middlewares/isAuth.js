import { redis } from "../config/redis.js";
import { verifyAccessToken } from "../utils/token.js";

export const isAuthMiddleware=async (req,res,next) => {
    const headers=req.headers.authorization;
  if(!headers){
        return res.status(401).json({message:'Access Token Missing'});
    }

     try {
        const token = headers.split(' ')[1] 
      const decodedPayload=verifyAccessToken(token);
      
      const isBlacklisted=await redis.get( `blacklist:${decodedPayload.jti}` );
      if (isBlacklisted) {
            return res.status(401).json({
                success: false,
                message: "Token revoked. Please login again"
            });
        }
        console.log("dp",decodedPayload)
      req.user = decodedPayload;
      req.userId=decodedPayload.sub;
      req.role=decodedPayload.role;
      next();
     } catch (error) {
         res.status(401).json({message:'Invalid or Expire Token'});
     }
}