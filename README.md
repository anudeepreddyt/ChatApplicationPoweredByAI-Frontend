# Quiet — AI chat frontend

React + Vite + TypeScript frontend for the updated Spring Boot archive. No backend modifications or secrets included.

## Run locally
Use Node 20.19+ or 22 and npm. Start the backend on port 8080, with its database and AI provider configured. Then run:

```sh
npm install
npm run dev
```
Open http://localhost:5173 (use localhost, not 127.0.0.1, because the backend origin allowlist is exact). The default Vite proxy handles `/api` and `/ws`. For direct connections copy `.env` to `.env.local` and set `VITE_API_BASE_URL=http://localhost:8080` and `VITE_WS_URL=ws://localhost:8080/ws`.

## Production
`npm run build` creates `dist`. Serve it with SPA history fallback and a same-origin reverse proxy for `/api` and `/ws` (WebSocket upgrade). Alternatively configure public HTTPS/WSS endpoints in the environment before building. Add the deployed frontend origin to both backend CORS and WebSocket allowlists. Do not place secrets in VITE variables.

## Integration
Uses actual plain-text JWT login, profile, conversation list/create/delete, message history, account deletion and signout endpoints. STOMP CONNECT carries Bearer token; subscribes to `/user/queue/chat/{id}` and publishes to `/app/chat/{id}`. CHUNK appends, DONE and ERROR reconcile persisted history. REST fallback only occurs before a WebSocket publish. A timed-out request is not automatically retried. Session storage retains the token through reloads in the same tab; it is still accessible to JavaScript, so XSS protection is important. Theme preference is stored locally.

Registration remains 5–10 characters per the uploaded UserRegisterDTO, login accepts up to 64. Profile and ERROR support are present in the updated backend. The frontend does not expose internal configuration in the UI. Backend still needs server-side concurrency controls for multiple tabs, immediate socket revocation, and deployment origin configuration. The backend uses username-scoped streaming events without request IDs; multiple sessions generating in the same conversation may interfere. The frontend prevents concurrent sends within its own session only.

## Verification status
Source contract reviewed against the uploaded Java controllers, DTOs and WebSocket configuration. npm registry DNS resolution failed in the generation environment, so dependency installation, TypeScript build, browser rendering and live backend integration could not be verified. No claim of passing tests is made.

Manual test checklist: register, sign in, load profile, create each category, send streaming message, switch chats during streaming, verify title/history after DONE, trigger ERROR, disconnect before sending and verify REST fallback, disconnect during streaming and verify no automatic duplicate send, refresh, search, delete conversation, sign out, delete account, test theme and mobile layout. Verify unauthorized conversation access on the backend separately.
