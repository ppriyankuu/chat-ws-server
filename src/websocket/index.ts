import { WebSocketServer } from "ws";
import { ConnectionMap } from "./types";
import { connectionHandler } from "./handlers/connectionHandler";

export function startWebSocketServer(port = 8080) {
    const wss = new WebSocketServer({ port });
    const connections: ConnectionMap = new Map();

    wss.on('connection', (ws, req) => connectionHandler(ws, req, connections));

    console.log(`WebSocket server running on ws://localhost:${port}`);
    return wss;
}