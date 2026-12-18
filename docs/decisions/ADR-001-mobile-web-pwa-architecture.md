# ADR-001: Mobile-Only Web App / PWA Architecture

- **Status:** Accepted (Product Owner approved)
- **Date:** 2026-12-18

## Context
The PRD defines Shadow Arena as a browser-based 3D laser-tag game using React, TypeScript, Three.js, React Three Fiber, Rapier, Zustand, and WebRTC DataChannels. During Phase 1 review, the product owner clarified that Shadow Arena will target **only a mobile app** experience.

## Problem
"Mobile app" could mean either a native/React Native application, a Capacitor wrapper, or a mobile-targeted browser web app / PWA. Replacing the browser stack with React Native (`expo-gl`, `react-native-webrtc`) would discard Rapier WASM web ergonomics, Three.js/R3F web tooling, Playwright browser verification, and static web deployment.

## Considered Alternatives
1. **Mobile Web App / PWA (Selected):** Keep React + Three.js/R3F + Rapier + WebRTC DataChannels; optimize layout, touch controls (`pointerdown`, dual virtual sticks/aim), safe-area insets (`100dvh`, `viewport-fit=cover`), and landscape match HUD for mobile browsers while keeping basic keyboard/mouse fallback for local dev and automated Playwright tests.
2. **Capacitor Hybrid App:** Wrap the same web app in native iOS/Android shells. Deferred—can wrap the static build later without changing core architecture.
3. **Native React Native / Expo App:** Complete stack replacement; rejected due to high WebRTC/3D physics porting complexity and divergence from PRD stack.

## Selected Approach & Trade-offs
- **Reasons:** Preserves 100% of the PRD privacy and web stack, enables instant zero-install play via shared room code URLs on mobile browsers, and keeps Playwright + Vitest automation reliable.
- **Trade-offs:** iOS Safari pointer/fullscreen APIs (`requestFullscreen`, Screen Orientation Lock) have platform restrictions; we must provide an adaptive orientation prompt overlay when in portrait during active 3D gameplay rather than relying solely on `screen.orientation.lock()`.
- **Security & Privacy Impact:** Zero app-store SDKs, zero native permission prompts (no camera/mic), standard web CSP and origin isolation.
