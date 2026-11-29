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
     console.log('usert pass',password,user.password)
    const isHash=await compareHash(password,user.password);
    
    if(!isHash){
        throw new Error("password is not correct");
    }

    return user;
    
}

const logoutController=async(req,res)=>{
    

}
