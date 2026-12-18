import { describe, expect, it } from 'vitest';
import { PROTOCOL_VERSION } from '../constants/game.js';
import {
  clientSignalingMessageSchema,
  clientToHostDataMessageSchema,
  hostToClientDataMessageSchema,
  parseValidatedMessage,
} from '../schemas/messages.js';

describe('network message validation', () => {
  it('accepts valid room.create signaling message', () => {
    const raw = JSON.stringify({
      v: PROTOCOL_VERSION,
      type: 'room.create',
      nickname: 'Alpha',
      mode: 'ffa',
      weapon: 'pistol',
    });
    const parsed = parseValidatedMessage(raw, clientSignalingMessageSchema);
    expect(parsed.ok).toBe(true);
  });

  it('rejects oversized payloads', () => {
    const raw = JSON.stringify({
      v: PROTOCOL_VERSION,
      type: 'room.create',
      nickname: 'A'.repeat(500),
      mode: 'ffa',
    });
    const parsed = parseValidatedMessage(raw, clientSignalingMessageSchema, 64);
    expect(parsed).toEqual({ ok: false, error: 'PAYLOAD_TOO_LARGE' });
  });

  it('rejects client attempts to send host-authoritative messages like game.hit or game.score', () => {
    const fakeHit = JSON.stringify({
      v: PROTOCOL_VERSION,
      type: 'game.hit',
      attackerId: 'p1',
      targetId: 'p2',
      damage: 100,
      headshot: true,
      remainingHealth: 0,
    });
    const parsed = parseValidatedMessage(fakeHit, clientToHostDataMessageSchema);
    expect(parsed).toEqual({ ok: false, error: 'SCHEMA_MISMATCH' });
  });

  it('rejects out-of-range numeric values on game.input', () => {
    const badInput = JSON.stringify({
      v: PROTOCOL_VERSION,
      type: 'game.input',
      seq: 1,
      moveX: 50,
      moveZ: 0,
      yaw: 0,
      pitch: 0,
    });
    const parsed = parseValidatedMessage(badInput, clientToHostDataMessageSchema);
    expect(parsed).toEqual({ ok: false, error: 'SCHEMA_MISMATCH' });
  });

  it('accepts valid host game.state broadcast', () => {
    const state = JSON.stringify({
      v: PROTOCOL_VERSION,
      type: 'game.state',
      tick: 120,
      remainingSec: 280,
      players: [
        {
          id: 'p1',
          pos: { x: 1, y: 1.6, z: -2 },
          yaw: 0.5,
          pitch: -0.1,
          health: 100,
          ammo: 12,
          reloading: false,
          alive: true,
          spawnProtected: false,
          weapon: 'pistol',
          team: null,
        },
      ],
    });
    const parsed = parseValidatedMessage(state, hostToClientDataMessageSchema);
    expect(parsed.ok).toBe(true);
  });
});
