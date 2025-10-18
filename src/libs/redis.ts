import { createClient } from "redis";


export const redis = createClient();

redis.on('error', (err: any) => {
    console.error('Redis errro', err.message);
})

async function connectRedis() {
    if (!redis.isOpen) {
        await redis.connect();
        console.log("Redis connected");
    }
}

connectRedis().catch(console.error);