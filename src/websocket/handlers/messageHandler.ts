import { WebSocket, RawData } from 'ws';
import { ConnectionMap } from '../types';
import { saveMessage } from '../../services/messageService';
import { broadcastToChat } from '../utils/broadcast';

export async function messageHandler(
    ws: WebSocket,
    data: RawData,
    connections: ConnectionMap
) {
    try {
        const msg = JSON.parse(data.toString())
        const { content } = msg;
        const { userId, chatId } = (ws as any).userData;

        const saved = await saveMessage(content, userId, chatId);
        await broadcastToChat(chatId, connections, { type: 'message', payload: saved });
    } catch (error) {
        console.error('Message handler error:', error);
    }
}