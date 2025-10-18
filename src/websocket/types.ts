import { WebSocket } from 'ws';

export interface SocketData {
    userId: string;
    chatId: string;
}

export type ConnectionMap = Map<string, WebSocket & { userData?: SocketData }>