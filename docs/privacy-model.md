# Shadow Arena Privacy Model

**Core Principle:** Privacy by default. No account system, no user database, no match-history database, no Redis, and no analytics or advertising SDKs.

---

## 1. Data Classification

| Data | Purpose | Allowed Location | Persistent Server Storage |
| :--- | :--- | :--- | :--- |
| Temporary nickname | Lobby & HUD display | Browser memory & active room memory | Prohibited |
| Room code | Join a temporary match | Browser memory & active room memory | Prohibited |
| Temporary player ID & join token | Ephemeral room authorization | Browser memory & active room memory | Prohibited |
| Gameplay state (position, health, ammo, score) | Active match simulation | Host & peer browser memory | Prohibited |
| Match results | End-of-match summary | Browser memory (MVP) | Prohibited |
| User preferences (audio, sensitivity, graphics, reduced motion) | Local UX settings | Browser `localStorage` | Prohibited |
| IP address | Network routing, rate limiting | In-flight network stack / rate-limit window | No application retention |
| Email, phone, precise location, camera, microphone | Not needed | Never requested or collected | Prohibited |

---

## 2. Server Storage & Restart Behavior

- The signaling service holds active room state strictly in process memory (`Map` structures).
- No SQL/NoSQL database, Redis, persistent session store, or event queue is attached.
- When a room finishes, becomes empty, expires, or the host disconnects, its in-memory object is deleted.
- **Process restart:** All active rooms are immediately lost. This is an intentional privacy property.

---

## 3. Logging Rules

Application logs must **never** record:
- Nicknames, room codes, player IDs, or join tokens
- SDP offers/answers or ICE candidates
- Gameplay payloads or HTTP/WS request bodies
- Full client IP addresses

Permitted operational logs are restricted to structured, non-identifying health events (startup, shutdown, error category counts, aggregate active room count).

---

## 4. Browser Storage & Local Data Deletion

- **Allowed in `localStorage`:** User preferences only (`soundEnabled`, `musicEnabled`, `sensitivity`, `graphicsQuality`, `preferredWeapon`, `reducedMotion`).
- **Forbidden in `localStorage`:** Room codes, active join tokens, peer connection state, or player IDs.
- **Clear All Local Data:** A dedicated user control (Settings & Privacy screen) clears all application-managed keys in `localStorage` (and any future IndexedDB stores in P1) and works gracefully even when `localStorage` is restricted.
- **No fingerprinting & no `getUserMedia`:** Camera and microphone permissions are never requested; the game camera is strictly a Three.js virtual scene camera.

---

## 5. Infrastructure Path & Honest Privacy Claims

Because network packets require routing metadata, Shadow Arena **must not** claim "zero data is processed anywhere." The full infrastructure path includes:
1. **Static Web Host / CDN:** Serves frontend assets over HTTPS; provider access logs must be minimized or disabled where supported.
2. **Signaling Service & Reverse Proxy:** Observes client IP addresses for WebSocket transport and in-memory rate limiting; proxy access logs must avoid query strings/payloads and use minimal retention.
3. **STUN Server:** Observes client IP/port during NAT reflexive address discovery.
4. **TURN Relay Server:** Observes source/destination IPs and relays encrypted WebRTC media/data packets when direct P2P fails; self-hosted `coturn` with logging disabled/minimized and short-lived HMAC credentials is recommended.

Full deployment verification steps will be documented in `docs/deployment.md` in Milestone 5.
