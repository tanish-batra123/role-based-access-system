import jwt from "jsonwebtoken";
import {randomUUID} from "crypto"

export const createAccessToken=(user)=>{
  const token=jwt.sign(
    {
        sub:user._id.toString(),role:user.role.name,jti:randomUUID()

    },process.env.ACCESS_SECRET,{expiresIn:'15m'}
  )
  return token;
}
// const REFRESH_TTL = 7 * 24 * 60 * 60;
export const createRefreshToken=(user,sid = randomUUID())=>{
  const jti = randomUUID();
    const token=jwt.sign(
    {
       sub:user._id.toString(),role:user.role.name,sid,jti

    },process.env.REFRESH_SECRET,{expiresIn:'7d'}
  )
  return { token, sid, jti };
}

export const verifyAccessToken=(token)=>{
   const decodedPayload=jwt.verify(token,process.env.ACCESS_SECRET);
   if(!decodedPayload)throw new Error("invalid token");
   return decodedPayload;
}

export const verifyRefreshToken=(token)=>{
  const decodedPayload=jwt.verify(token,process.env.REFRESH_SECRET);
  if(!decodedPayload)throw new Error("invalid token");
   return decodedPayload;
}

export const refreshTokenHttpOnlyCookie = {
    httpOnly: true,
    secure: false,
    sameSite: "strict",
    path: "/api/v1",
    maxAge: 7 * 24 * 60 * 60 * 1000
};