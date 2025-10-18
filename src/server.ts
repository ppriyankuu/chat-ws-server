import { startWebSocketServer } from "./websocket";

async function startServer() {
    startWebSocketServer();
}

startServer().catch(err => {
    console.error('Server failed to start', err);
    process.exit(1);
})