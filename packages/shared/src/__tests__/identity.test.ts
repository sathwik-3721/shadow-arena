import { describe, expect, it } from 'vitest';
import {
  isValidRoomCode,
  normalizeRoomCode,
  sanitizeNickname,
  validateNickname,
} from '../validation/identity.js';

describe('identity validation', () => {
  it('strips control characters and collapses whitespace in nicknames', () => {
    expect(sanitizeNickname('  Nova\u0000\u0007   Pilot\n ')).toBe('Nova Pilot');
  });

  it('rejects empty nicknames after sanitization', () => {
    const res = validateNickname(' \u0000\t ');
    expect(res.valid).toBe(false);
    expect(res.reason).toBe('EMPTY');
  });

  it('rejects nicknames longer than 16 characters', () => {
    const res = validateNickname('VeryLongPlayerName123');
    expect(res.valid).toBe(false);
    expect(res.reason).toBe('TOO_LONG');
    expect(res.sanitized.length).toBeLessThanOrEqual(16);
  });

  it('accepts valid nicknames within 1..16 chars', () => {
    const res = validateNickname('LaserFox_07');
    expect(res.valid).toBe(true);
    expect(res.sanitized).toBe('LaserFox_07');
  });

  it('normalizes and validates 6-char room codes excluding ambiguous chars O/0/I/1', () => {
    expect(normalizeRoomCode(' ab2c3d ')).toBe('AB2C3D');
    expect(isValidRoomCode('ab2c3d')).toBe(true);
    expect(isValidRoomCode('AB0C3D')).toBe(false);
    expect(isValidRoomCode('ABOC3D')).toBe(false);
    expect(isValidRoomCode('AB1C3D')).toBe(false);
    expect(isValidRoomCode('ABIC3D')).toBe(false);
    expect(isValidRoomCode('ABC')).toBe(false);
  });
});
