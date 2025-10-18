import { WebSocket } from "ws";
import { ConnectionMap } from "../types";
import { redis } from "../../libs/redis";
import { getOrCreateGroupChat, getOrCreatePrivateChat } from "../../services/chatService";
import { cacheMessages, getCachedMessages } from "../../services/messageService";
import { prisma } from "../../libs/prisma";
import { messageHandler } from "./messageHandler";
import { disconnectHandler } from "./disconnectHandler";

export async function connectionHandler(
    ws: WebSocket,
    req: any,
    connections: ConnectionMap
) {
    const url = new URL(req.url!, `http://localhost`);
    const userId = url.searchParams.get('userId');
    const to = url.searchParams.get('to');
    const groupId = url.searchParams.get('groupId');

    if (!userId) {
        ws.close(4001, 'Missing userId');
        return;
    }

    await redis.set(`online:${userId}`, '1', { expiration: { type: 'EX', value: 60 } });
    connections.set(userId, ws);

    let chatId: string;
    if (to) chatId = (await getOrCreatePrivateChat(userId, to)).id;
    else if (groupId) chatId = (await getOrCreateGroupChat(userId, groupId)).id;
    else {
        ws.close(4002, `Specify "to" or "groupId"`);
        return;
    }

    (ws as any).userData = { userId, chatId };

    const cached = await getCachedMessages(chatId);
    if (cached.length > 0) {
        ws.send(JSON.stringify({ type: 'history', messages: cached }));
    } else {
        const messages = await prisma.message.findMany({
            where: { chatId },
            orderBy: { createdAt: 'asc' },
        });
        ws.send(JSON.stringify({ type: 'history', messages }));
        await cacheMessages(chatId, messages);
    }
    ws.on('message', (data) => messageHandler(ws, data, connections));
    ws.on('close', () => disconnectHandler(userId, connections));
}