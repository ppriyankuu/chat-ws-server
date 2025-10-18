import { WebSocket } from 'ws';
import { prisma } from "../../libs/prisma";
import { ConnectionMap } from "../types";

export async function broadcastToChat(
    chatId: string,
    connection: ConnectionMap,
    message: any
) {
    const chat = await prisma.chat.findUnique({
        where: { id: chatId },
        include: { members: true },
    });

    if (!chat) return;

    for (const member of chat.members) {
        const socket = connection.get(member.id);
        if (socket && socket.readyState == WebSocket.OPEN) {
            socket.send(JSON.stringify(message));
        }
    }
}