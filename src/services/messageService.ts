import { prisma } from "../libs/prisma";
import { redis } from "../libs/redis";

const CACHE_LIMIT = 50;

export async function getCachedMessages(chatId: string): Promise<{}[]> {
    const cached = await redis.lRange(`chat:${chatId}:messages`, 0, -1);
    return cached.map((m) => JSON.parse(m))
}

export async function cacheMessages(chatId: string, messages: {}[]): Promise<void> {
    for (const msg of messages) {
        await redis.lPush(`chat:${chatId}:message`, JSON.stringify(msg));
    }
    await redis.lTrim(`chat:${chatId}:message`, 0, CACHE_LIMIT - 1);
}

export async function saveMessage(content: string, senderId: string, chatId: string) {
    const saved = await prisma.message.create({
        data: { content, senderId, chatId },
        include: { sender: true },
    });

    await redis.lPush(`chat:${chatId}:messages`, JSON.stringify(saved));
    await redis.lTrim(`chat:${chatId}:messages`, 0, CACHE_LIMIT - 1);

    return saved;
}