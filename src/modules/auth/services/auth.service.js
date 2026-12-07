
import { redis } from "../../../shared/config/redis.js";
import { compareHash, hashPassword } from "../../../shared/utils/hashToken.js";
import { roleModel } from "../models/role.js";
import { UserModel } from "../models/user.js"

export const register = async (userInfo) => {
    const { name, email, password, role } = userInfo;
    const existingUser = await UserModel.findOne({ name, email });
    if (existingUser) {
        throw new Error(" user already exist");
    } else {
        if (role == 'admin') {
            throw new Error(" admin registration is not allowed");
        }
        const hashpwd = await hashPassword(password);
        const roleDoc = await roleModel.findOne({ name: role });
        if (!roleDoc) {
            throw new Error("Invalid role");
        }

        const user=await UserModel.create({
            name, email, password: hashpwd, role: roleDoc._id
        })

        return user;

    }
}

export const login=async (userInfo) => {
    const{email,password}=userInfo;

    const user=await UserModel.findOne({email});

    if(!user){
        throw new Error("user is not exist");
    }
    const isHash=await compareHash(password,user.password);
    
    if(!isHash){
        throw new Error("password is not correct");
    }

    return user;
    
}
export const rotateRefreshToken = async (sid, oldJti, newJti) => {
    const key = `refresh-session:${sid}`;
//atomicity implement kri h
    const script = `
        local current = redis.call("GET", KEYS[1])

        if current ~= ARGV[1] then
            return 0
        end

        redis.call("SET", KEYS[1], ARGV[2], "EX", ARGV[3])

        return 1
    `;

    const result = await redis.eval(
        script,
        [key],
        [oldJti, newJti, 7 * 24 * 60 * 60]
    );

    return Number(result) === 1;
};

export const logoutService=async(decoded)=>{
    const remainingTime=decoded.exp-Math.floor(Date.now()/1000);
    if(remainingTime > 0){
        await redis.set(`blacklist:${decoded.jti}`,"revoked",{ex:remainingTime})
    }
    return true;

}
