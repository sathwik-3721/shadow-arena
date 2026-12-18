# ADR-002: Host-Authoritative WebRTC Star Topology

- **Status:** Accepted (Product Owner approved)
- **Date:** 2026-12-18

## Context
Shadow Arena supports 2–4 players in Free For All and 2–6 players in Teams without dedicated authoritative game servers or persistent backend state.

## Problem
How should peer browsers exchange real-time state and resolve hits/scores fairly while keeping server infrastructure minimal and privacy-preserving?

## Considered Alternatives
1. **Host-Authoritative Star Topology (Selected):** Each client opens a WebRTC peer connection to the room host. Clients send `game.input` and `game.fire`/`game.reload` requests; the host simulates authoritative physics/hit validation and broadcasts `game.state` and combat events.
2. **Full Peer-to-Peer Mesh:** Every client connects to every other client (`N*(N-1)/2` connections) and resolves hits via consensus or client-side hit claims. Rejected: fragile on mobile networks (15 connections at 6 players) and trivial for any client to spoof hits/health.
3. **Dedicated Authoritative Game Server:** Strongest anti-cheat, but introduces significant server cost, scaling complexity, and latency infrastructure beyond MVP scope.

## Selected Approach & Trade-offs
- **Reasons:** Scales cleanly up to 6 players (at most 5 peer connections on the host), prevents clients from directly mutating health/scores, and requires zero authoritative game servers.
- **Limitations:** A malicious host can cheat, and if the host disconnects the match ends immediately (`"The host left. The match has ended."`).
- **Security & Privacy Impact:** Peers exchange IP addresses directly (or via TURN relay). Users must be informed of this in the Privacy screen; TURN fallback avoids exposing direct IPs only if forced, though standard ICE prefers direct P2P for latency.
