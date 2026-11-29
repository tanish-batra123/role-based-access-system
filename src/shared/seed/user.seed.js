import { roleModel } from "../../modules/auth/models/role.js";
import { UserModel } from "../../modules/auth/models/user.js";
import { hashPassword } from "../utils/hashToken.js";

export const userSeed=async () => {
   
     const adminRole = await roleModel.findOne({name:'admin'});
    const user={
        name:'Tanish Batra',
        email:'tanishbatra397@gmail.com',
        password:await hashPassword(process.env.ADMIN_PASSWORD),
        role:adminRole,
    
    }
     try {
        await UserModel.create(user);
    } catch (error) {
        console.log("admin is already present")
    }
    
}