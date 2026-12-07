import express from "express"
import { errorMiddleware } from "./shared/middlewares/error.js";
import { authRouter } from "./modules/auth/routes/auth.route.js";
import cookieParser from "cookie-parser";
import { isAuthMiddleware } from "./shared/middlewares/isAuth.js";
import { redis } from "./shared/config/redis.js";

export const createApp=()=>{
    const app = express();
    app.use(express.json())
    app.use(cookieParser());
    app.get('/', (req, res) => {
        res.json({ message: "server is running" })
    })
    const testRedis = async () => {
    await redis.set("test", "Hello Redis", { ex: 30 });

    const result = await redis.get("test");

    console.log(result);
};

testRedis();
    app.use('/api/v1',authRouter);
    
    app.use(errorMiddleware);
    return app;
}

