import http from "http"
import { createApp } from "./app.js"
import { connectDB } from "./shared/db/connection.js";
import { permissionSeed } from "./shared/seed/permission.seed.js";
import { roleSeed } from "./shared/seed/roles.seed.js";
import { userSeed } from "./shared/seed/user.seed.js";

const promiseDb = connectDB()
promiseDb.then(async() => {
    console.log("db is connected successfully");
    await permissionSeed();
   await  roleSeed();
    await userSeed();
    const server = http.createServer(createApp());
    const PORT = process.env.PORT || 3000
    server.listen(PORT, (err) => {
        if (err) {
            console.log('error in server running ', err);
            process.exit(1);
        } else {
            console.log(`server is running on ${PORT}`);
        }
    })

}).catch((err) => {
    console.log('DB Crash ', err);
    process.exit(1);
})
