# Shadow Arena Threat Model

**Scope:** MVP host-authoritative WebRTC multiplayer + ephemeral WebSocket signaling.

---

## 1. Trust Boundaries & Inherent MVP Limitations

1. **Host Browser (Semi-Trusted Authority):**
   - **Limitation:** Because match state lives in the host player's browser, a malicious host can alter local memory, fabricate hits, or disconnect unfairly.
   - **Mitigation:** Documented transparently in UI/docs; MVP targets trusted private rooms among friends. Host-authoritative mode is **not** cheat-proof.
2. **Client Browsers (Untrusted):**
   - Clients send only intent (`game.input`, `game.fire`, `game.reload`).
   - Host validates fire rate cooldowns, magazine ammo, reload timers, spawn protection, friendly-fire rules, numeric bounds, and raycast geometry before accepting hits or awarding scores.
   - Client messages attempting to send `game.hit`, `game.score`, `game.elimination`, `game.state`, or `game.end` are rejected at schema validation (`clientToHostDataMessageSchema`).
3. **Signaling Server (Minimal Coordinator):**
   - Never trusts client-supplied `playerId` or `hostId` for authorization; derives identity from the bound WebSocket session and ephemeral `joinToken`.

---

## 2. Threat Matrix & Controls

| Threat | Vector | Control |
| :--- | :--- | :--- |
| Room code brute-forcing | Automated `room.join` floods | 6-char CSPRNG code (`32^6 = 1,073,741,824` combinations, excluding `O/0/I/1`), per-IP join rate limits (`30/min`), room capacity limits (4 FFA / 6 Teams), ephemeral `joinToken` for reconnects. |
| Malformed / oversized payloads | Oversized JSON, `NaN`/`Infinity`, prototype pollution | Strict byte-size check (`16 KiB` signaling, `8 KiB` DataChannel) before `JSON.parse`; Zod `.strict()` schemas with `finite()` bounds; `schema_mismatch` drops. |
| XSS via temporary nicknames | Script tags or control chars in nickname | `sanitizeNickname()` strips control chars and limits to 16 chars; React JSX escapes all rendered text; strict Content Security Policy (no `unsafe-inline` scripts). |
| Signaling DoS / resource exhaustion | Creating thousands of idle rooms | Per-IP `room.create` rate limit (`10/min`), `ROOM_TIMEOUTS_MS` automatic sweeping, max message rate (`30/s`), explicit WS disconnect cleanup. |
| WebRTC eavesdropping / spoofing | MITM on signaling or relay | Mandatory `HTTPS` and `WSS` in production; WebRTC DTLS encryption on DataChannels; short-lived TURN credentials. |
| Privacy leakage via logs | Logging SDP, ICE, IP, room codes, nicknames | Allowlisted structured logger; automated privacy tests inspecting captured log streams during simulated room lifecycles. |
