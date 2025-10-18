import { redis } from "../../libs/redis";
import { ConnectionMap } from "../types";

export function disconnectHandler(
    userId: string,
    connections: ConnectionMap
) {
    connections.delete(userId);
    redis.del(`online:${userId}`);
    console.log(`User ${userId} disconnected`);
} 