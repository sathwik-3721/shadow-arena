# Shadow Arena Architecture

**Status:** Milestone 0 Foundation (shared contracts implemented; UI, 3D engine, and signaling implementation scheduled in Milestones 1–4)  
**Target Platform:** Mobile-first Browser Web App / PWA (with basic desktop mouse/keyboard fallback for local development and automated testing)

---

## 1. High-Level System Architecture

Shadow Arena separates presentation, simulation, peer-to-peer gameplay transport, and temporary signaling into distinct boundaries:

```text
+-------------------------------------------------------+
| Mobile Browser A (Host)                               |
|  - React UI (Menus, Lobby, Results, Mobile Touch HUD) |
|  - Zustand Stores (UI state + throttled HUD state)    |
|  - Three.js / R3F Renderer + Procedural Web Audio     |
|  - Authoritative Simulation + Rapier Physics          |
|  - WebRTC Star Manager (DataChannels: state, events)  |
|  - localStorage (user preferences only)               |
+---------------------------+---------------------------+
                            |
                            | WSS Signaling (ephemeral room setup, SDP, ICE)
                            v
+-------------------------------------------------------+
| Ephemeral Signaling Service (apps/signaling)          |
|  - Node.js + ws                                       |
|  - In-Memory RoomRegistry (no DB, no Redis)           |
|  - CSPRNG 6-char room codes + ephemeral joinTokens    |
|  - Rate limiter & Zod schema validation               |
+---------------------------+---------------------------+
                            ^
                            | WSS Signaling
                            |
+---------------------------+---------------------------+
| Mobile Browser B..N (Clients)                         |
|  - React UI + Mobile Touch Controls                   |
|  - Three.js / R3F Renderer + Client Interpolation     |
|  - WebRTC Peer Connection -> Host DataChannels        |
+-------------------------------------------------------+

Once connected, gameplay messages flow directly Browser <-> Host over WebRTC DataChannels
(with STUN / TURN fallback when direct peer-to-peer traversal fails).
```

---

## 2. Monorepo Boundaries

- `packages/shared` *(Implemented in Milestone 0)*:
  - Centralized weapon balance, match defaults, room timeouts, and network payload/rate limits (`constants/`).
  - Strict Zod runtime schemas (`schemas/messages.ts`) separating client-to-host inputs from host-to-client authoritative broadcasts.
  - Nickname sanitization & room code validation (`validation/identity.ts`).
  - Pure, rendering-free combat & match-end evaluators (`game-rules/matchRules.ts`).
- `apps/web` *(Planned Milestones 1–4)*:
  - Mobile-first dark sci-fi React UI (`100dvh`, `viewport-fit=cover`, safe-area insets, touch controls).
  - Portrait/adaptive menus and landscape-optimized 3D HUD with orientation guidance.
  - Decoupled Three.js/R3F scene and Rapier physics simulation.
  - WebRTC star-topology client & signaling client.
- `apps/signaling` *(Planned Milestone 3)*:
  - Minimal in-memory WebSocket signaling server.

---

## 3. Room Lifecycle State Machine

```text
CREATED ──> WAITING ──> ACTIVE ──> FINISHED ──> DESTROYED
               │          │            │
               └──────────┴────────────┴──> DESTROYED (host leaves, empty, or expired)
```

- **Timeouts (`ROOM_TIMEOUTS_MS`):**
  - Waiting-room inactivity: `15 minutes`
  - Active-room disconnect timeout: `30 seconds`
  - Reconnect grace period: `15 seconds`
  - Maximum match duration: `15 minutes`
  - Sweeper interval: `10 seconds`

---

## 4. Network Channels & Authority Model

- **Signaling (WSS):** Room creation/joining, readiness, team/weapon selection, match start/end notifications, SDP offer/answer relay, ICE candidate relay.
- **WebRTC `state` DataChannel:** Unordered, unreliable (`maxRetransmits: 0`) for high-frequency `game.input` (client -> host) and `game.state` snapshots (host -> clients).
- **WebRTC `events` DataChannel:** Ordered, reliable for `game.fire`, `game.reload`, `game.fire_fx`, `game.hit`, `game.elimination`, `game.score`, `game.end`.
- **Host Authority:** Clients never send health, damage, or score mutations. The host validates cooldowns, ammo, reload state, spawn protection, friendly fire, and raycast hits before broadcasting accepted events.
