import { PermissionModel } from "../../modules/auth/models/permission.js";
import { roleModel } from "../../modules/auth/models/role.js"
import { PERMISSION_SEED } from "./permission.seed.js"
const p=PERMISSION_SEED;
export const ROLE_SEED={
    user:[p.PROFILE_READ,p.PROFILE_UPDATE],
    admin:Object.values(p),
    guest:[p.PROFILE_READ]
}
export const roleSeed=async () => {
     for(let role in ROLE_SEED){
        const permissionId=await PermissionModel.find({name:{$in:ROLE_SEED[role]}});
        await roleModel.updateOne({name:role},{name:role,permissions:permissionId.map((e)=>e.id)},{upsert:true})
     }
     console.log("role seed is done");
}