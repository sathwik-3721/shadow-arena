import {
  NICKNAME_MAX_LENGTH,
  NICKNAME_MIN_LENGTH,
  ROOM_CODE_ALPHABET,
  ROOM_CODE_LENGTH,
} from '../constants/game.js';

// eslint-disable-next-line no-control-regex
const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F-\u009F]/g;
const COLLAPSE_SPACES_REGEX = /\s+/g;

export interface NicknameValidationResult {
  readonly valid: boolean;
  readonly sanitized: string;
  readonly reason?: 'EMPTY' | 'TOO_LONG';
}

/**
 * Removes control characters, collapses repeated whitespace, and trims edges.
 * HTML escaping is handled at render time by React JSX.
 */
export function sanitizeNickname(raw: string): string {
  return raw.replace(CONTROL_CHARS_REGEX, '').replace(COLLAPSE_SPACES_REGEX, ' ').trim();
}

export function validateNickname(raw: string): NicknameValidationResult {
  const sanitized = sanitizeNickname(raw);
  if (sanitized.length < NICKNAME_MIN_LENGTH) {
    return { valid: false, sanitized, reason: 'EMPTY' };
  }
  if (sanitized.length > NICKNAME_MAX_LENGTH) {
    return {
      valid: false,
      sanitized: sanitized.slice(0, NICKNAME_MAX_LENGTH).trim(),
      reason: 'TOO_LONG',
    };
  }
  return { valid: true, sanitized };
}

export function normalizeRoomCode(raw: string): string {
  return raw.replace(CONTROL_CHARS_REGEX, '').trim().toUpperCase();
}

export function isValidRoomCode(raw: string): boolean {
  const normalized = normalizeRoomCode(raw);
  if (normalized.length !== ROOM_CODE_LENGTH) {
    return false;
  }
  for (let i = 0; i < normalized.length; i += 1) {
    const ch = normalized.charAt(i);
    if (!ROOM_CODE_ALPHABET.includes(ch)) {
      return false;
    }
  }
  return true;
}
