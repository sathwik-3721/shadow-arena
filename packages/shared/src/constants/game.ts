export const PROTOCOL_VERSION = 1 as const;

export const ROOM_CODE_LENGTH = 6;
/**
 * 32-character alphabet excluding ambiguous characters (0, 1, I, O).
 * Power-of-two length supports unbiased CSPRNG bitmask sampling.
 */
export const ROOM_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export const NICKNAME_MIN_LENGTH = 1;
export const NICKNAME_MAX_LENGTH = 16;

export const MIN_PLAYERS_TO_START = 2;
export const MAX_PLAYERS_PER_TEAM = 3;

export const MAX_PLAYERS_BY_MODE = {
  ffa: 4,
  teams: 6,
} as const;

export const MATCH_DURATION_OPTIONS_SEC = [180, 300, 600] as const;
export const DEFAULT_MATCH_DURATION_SEC = 300;

export const SCORE_LIMIT_OPTIONS_FFA = [10, 15, 25] as const;
export const DEFAULT_SCORE_LIMIT_FFA = 15;

export const SCORE_LIMIT_OPTIONS_TEAMS = [15, 25, 40] as const;
export const DEFAULT_SCORE_LIMIT_TEAMS = 25;

export const MAX_HEALTH = 100;
export const RESPAWN_DELAY_MS = 3_000;
export const SPAWN_PROTECTION_MS = 2_000;
export const SCORE_PER_ELIMINATION = 1;
export const FRIENDLY_FIRE_DEFAULT = false;

export const ARENA_BOUNDS = {
  halfWidth: 24,
  halfDepth: 24,
  height: 8,
  playerRadius: 0.45,
  playerEyeHeight: 1.6,
  playerMoveSpeed: 6.5,
} as const;

export const ROOM_TIMEOUTS_MS = {
  waitingInactivityMs: 15 * 60_000,
  activeDisconnectMs: 30_000,
  reconnectGraceMs: 15_000,
  maxMatchDurationMs: 15 * 60_000,
  sweepIntervalMs: 10_000,
} as const;

export const NETWORK_LIMITS = {
  maxSignalingMessageBytes: 16 * 1024,
  maxDataChannelMessageBytes: 8 * 1024,
  maxCreateRoomsPerMinutePerIp: 10,
  maxJoinAttemptsPerMinutePerIp: 30,
  maxSignalingMessagesPerSecond: 30,
  maxInputsPerSecond: 75,
  maxFireRequestsPerSecond: 20,
} as const;
