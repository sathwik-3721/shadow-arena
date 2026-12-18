# ADR-003: Ephemeral In-Memory Signaling Service

- **Status:** Accepted (Product Owner approved)
- **Date:** 2026-12-18

## Context
Players must be able to create private rooms with a short room code and establish WebRTC peer connections without accounts or server-side data persistence.

## Problem
How should rooms and WebRTC signaling (offer, answer, ICE) be coordinated without retaining user or match data?

## Considered Alternatives
1. **Single-Instance In-Memory Node.js + WebSocket Service (Selected):** Stores active rooms, temporary player IDs, and ephemeral `joinToken`s in process memory only, with TTL sweepers and zero external stores.
2. **Redis-Backed Multi-Instance Signaling:** Allows horizontal scaling across nodes, but violates the strict privacy rule prohibiting Redis and persistent/shared room caches.
3. **Serverless Pub/Sub / Managed Signaling:** Introduces third-party metadata processing and retention outside our control.

## Selected Approach & Trade-offs
- **Reasons:** Enforces the privacy guarantee by construction—process restart wipes all rooms, zero DB/Redis dependencies, minimal operational footprint.
- **Trade-offs:** Limited to a single signaling process in MVP; horizontal scaling later requires explicit product-owner approval of an ephemeral coordination design.
- **Security & Privacy Impact:** Eliminates persistent server-side room/player records; requires strict in-memory TTL sweeping to prevent memory leaks and strict allowlist logging to prevent SDP/ICE/nickname/room-code exposure.
