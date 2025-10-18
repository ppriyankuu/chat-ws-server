# Chat WebSocket Server
- A real-time WebSocket server for a chat application that supports private (1-to-1) and group chats.
- Messages are cached in `Redis` for quick access and saved in a `PostgreSQL` database via `Prisma` for persistence.
- `ws` for the Websocket lib.
- `ts` as the choice of language.


## Folder structure
```
prisma/
└── prisma.schema          # Database models
src/
├── server.ts              # Entry point
├── libs/                    
│   ├── prisma.ts          # Single prisma instance 
│   └── redis.ts           # Initialize redis and export the instance
├── websocket/
│   ├── index.ts           # WebSocket server setup
│   ├── handlers/          # Connection, message, and disconnect handlers
│   ├── utils/             # Broadcast helpers
│   └── types.ts
└── services/
    ├── chatService.ts     # Chat creation and lookup
    └── messageService.ts  # Message storage and caching
```