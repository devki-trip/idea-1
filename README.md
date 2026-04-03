# Random Video Chat MVP (Omegle/Azar-style)

Scalable MVP for anonymous 1-on-1 random video chat with:
- Next.js frontend (React + Tailwind)
- Express backend
- Socket.io signaling server
- WebRTC peer-to-peer media connection
- MongoDB for reports/moderation data

## Project Structure

```txt
.
├── backend
│   ├── package.json
│   ├── .env.example
│   └── src
│       ├── app.js
│       ├── index.js
│       ├── config
│       │   ├── db.js
│       │   └── env.js
│       ├── controllers
│       │   └── report.controller.js
│       ├── middleware
│       │   └── rateLimit.js
│       ├── models
│       │   └── Report.js
│       ├── routes
│       │   ├── health.routes.js
│       │   └── report.routes.js
│       ├── services
│       │   ├── matchmaking.service.js
│       │   └── socketState.service.js
│       ├── socket
│       │   └── socketHandlers.js
│       └── utils
│           └── ipCountry.js
└── frontend
    ├── package.json
    ├── .env.example
    ├── next.config.js
    ├── postcss.config.js
    ├── tailwind.config.js
    └── src
        ├── app
        │   ├── globals.css
        │   ├── layout.js
        │   └── page.js
        ├── hooks
        │   └── useChatClient.js
        └── lib
            └── socket.js
```

## Features

- Anonymous users (no login)
- Random queue-based 1-on-1 matching
- WebRTC video/audio between strangers
- Socket.io signaling (offer/answer/ICE)
- Basic text chat in-session
- `Next` button (leave current peer and requeue)
- Report endpoint + socket report event
- Basic per-IP rate limiting
- Optional country detection from request IP
- Clean modular architecture for future scaling

## Run Locally

## 1) Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend runs on `http://localhost:4000`.

## 2) Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Frontend runs on `http://localhost:3000`.

## Environment Variables

### Backend (`backend/.env`)

- `PORT=4000`
- `MONGODB_URI=mongodb://127.0.0.1:27017/random-video-chat`
- `CLIENT_URL=http://localhost:3000`
- `CORS_ORIGIN=http://localhost:3000`
- `RATE_LIMIT_WINDOW_MS=60000`
- `RATE_LIMIT_MAX=120`

### Frontend (`frontend/.env.local`)

- `NEXT_PUBLIC_API_URL=http://localhost:4000`
- `NEXT_PUBLIC_SOCKET_URL=http://localhost:4000`

## WebSocket Event Contract

### Client -> Server

- `queue:join`
- `queue:leave`
- `match:next`
- `signal:offer`
- `signal:answer`
- `signal:ice-candidate`
- `chat:message`
- `user:report`

### Server -> Client

- `queue:waiting`
- `match:found`
- `peer:disconnected`
- `signal:offer`
- `signal:answer`
- `signal:ice-candidate`
- `chat:message`
- `error:event`

## Notes for Scaling Later

- Replace in-memory queue/state with Redis + pub/sub.
- Move WebRTC TURN credentials to managed service.
- Add auth/anti-abuse layers (device fingerprinting, bans).
- Add AI moderation worker pipeline (placeholder included).
