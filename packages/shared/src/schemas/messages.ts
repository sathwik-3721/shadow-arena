import { z } from 'zod';
import {
  DEFAULT_MATCH_DURATION_SEC,
  FRIENDLY_FIRE_DEFAULT,
  MAX_HEALTH,
  MAX_PLAYERS_BY_MODE,
  NETWORK_LIMITS,
  NICKNAME_MAX_LENGTH,
  PROTOCOL_VERSION,
  ROOM_CODE_LENGTH,
} from '../constants/game.js';

const finiteNum = (min: number, max: number): z.ZodNumber =>
  z.number().finite().min(min).max(max);

export const gameModeSchema = z.enum(['ffa', 'teams']);
export const teamIdSchema = z.enum(['blue', 'red']);
export const weaponIdSchema = z.enum(['pistol', 'assault_rifle', 'sniper']);

export const vec3Schema = z
  .object({
    x: finiteNum(-200, 200),
    y: finiteNum(-50, 100),
    z: finiteNum(-200, 200),
  })
  .strict();

export const unitDirSchema = z
  .object({
    x: finiteNum(-1.01, 1.01),
    y: finiteNum(-1.01, 1.01),
    z: finiteNum(-1.01, 1.01),
  })
  .strict();

export const matchConfigSchema = z
  .object({
    mode: gameModeSchema,
    durationSec: z.number().int().min(60).max(900).default(DEFAULT_MATCH_DURATION_SEC),
    scoreLimit: z.number().int().min(5).max(100),
    friendlyFire: z.boolean().default(FRIENDLY_FIRE_DEFAULT),
    respawnEnabled: z.boolean().default(true),
  })
  .strict();

export const lobbyPlayerSchema = z
  .object({
    id: z.string().min(1).max(64),
    nickname: z.string().min(1).max(NICKNAME_MAX_LENGTH),
    isHost: z.boolean(),
    ready: z.boolean(),
    team: teamIdSchema.nullable(),
    weapon: weaponIdSchema,
    connected: z.boolean(),
  })
  .strict();

const roomCodeField = z.string().length(ROOM_CODE_LENGTH);
const playerIdField = z.string().min(1).max(64);
const joinTokenField = z.string().min(16).max(128);
const nicknameField = z.string().min(1).max(NICKNAME_MAX_LENGTH * 2);

const errorCodeSchema = z.enum([
  'INVALID_MESSAGE',
  'PAYLOAD_TOO_LARGE',
  'RATE_LIMITED',
  'ROOM_NOT_FOUND',
  'ROOM_FULL',
  'ROOM_ALREADY_STARTED',
  'ROOM_EXPIRED',
  'DUPLICATE_NICKNAME',
  'INVALID_NICKNAME',
  'UNAUTHORIZED',
  'TEAM_FULL',
  'NOT_ENOUGH_PLAYERS',
  'HOST_LEFT',
  'PEER_DISCONNECTED',
  'WEBRTC_FAILED',
]);

/* -------------------------------------------------------------------------- */
/* WebSocket Signaling Schemas                                                */
/* -------------------------------------------------------------------------- */

export const clientSignalingMessageSchema = z.discriminatedUnion('type', [
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.create'),
      nickname: nicknameField,
      mode: gameModeSchema,
      weapon: weaponIdSchema.default('pistol'),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.join'),
      roomCode: roomCodeField,
      nickname: nicknameField,
      weapon: weaponIdSchema.default('pistol'),
      joinToken: joinTokenField.optional(),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.leave'),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.ready'),
      ready: z.boolean(),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.select_team'),
      team: teamIdSchema,
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.select_weapon'),
      weapon: weaponIdSchema,
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.update_config'),
      durationSec: z.number().int().min(60).max(900),
      scoreLimit: z.number().int().min(5).max(100),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.start'),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.finish'),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('signal.offer'),
      targetPlayerId: playerIdField,
      sdp: z.string().min(1).max(12_000),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('signal.answer'),
      targetPlayerId: playerIdField,
      sdp: z.string().min(1).max(12_000),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('signal.ice'),
      targetPlayerId: playerIdField,
      candidate: z
        .object({
          candidate: z.string().max(2048),
          sdpMid: z.string().max(64).nullable().optional(),
          sdpMLineIndex: z.number().int().min(0).max(64).nullable().optional(),
        })
        .strict(),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('connection.ping'),
      sentAtMs: finiteNum(0, Number.MAX_SAFE_INTEGER),
    })
    .strict(),
]);

export const serverSignalingMessageSchema = z.discriminatedUnion('type', [
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.created'),
      roomCode: roomCodeField,
      playerId: playerIdField,
      joinToken: joinTokenField,
      config: matchConfigSchema,
      players: z.array(lobbyPlayerSchema).max(MAX_PLAYERS_BY_MODE.teams),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.joined'),
      roomCode: roomCodeField,
      playerId: playerIdField,
      joinToken: joinTokenField,
      hostId: playerIdField,
      config: matchConfigSchema,
      players: z.array(lobbyPlayerSchema).max(MAX_PLAYERS_BY_MODE.teams),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.player_joined'),
      player: lobbyPlayerSchema,
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.player_left'),
      playerId: playerIdField,
      reason: z.enum(['left', 'disconnected', 'timeout']),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.state_sync'),
      config: matchConfigSchema,
      players: z.array(lobbyPlayerSchema).max(MAX_PLAYERS_BY_MODE.teams),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.started'),
      config: matchConfigSchema,
      players: z.array(lobbyPlayerSchema).max(MAX_PLAYERS_BY_MODE.teams),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('room.ended'),
      reason: z.enum(['host_left', 'expired', 'finished', 'empty']),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('signal.offer'),
      fromPlayerId: playerIdField,
      sdp: z.string().min(1).max(12_000),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('signal.answer'),
      fromPlayerId: playerIdField,
      sdp: z.string().min(1).max(12_000),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('signal.ice'),
      fromPlayerId: playerIdField,
      candidate: z
        .object({
          candidate: z.string().max(2048),
          sdpMid: z.string().max(64).nullable().optional(),
          sdpMLineIndex: z.number().int().min(0).max(64).nullable().optional(),
        })
        .strict(),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('connection.pong'),
      sentAtMs: finiteNum(0, Number.MAX_SAFE_INTEGER),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('connection.error'),
      code: errorCodeSchema,
      message: z.string().min(1).max(200),
    })
    .strict(),
]);

/* -------------------------------------------------------------------------- */
/* WebRTC DataChannel Schemas (Client -> Host vs Host -> Client)              */
/* -------------------------------------------------------------------------- */

export const clientToHostDataMessageSchema = z.discriminatedUnion('type', [
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('game.input'),
      seq: z.number().int().min(0).max(10_000_000),
      moveX: finiteNum(-1, 1),
      moveZ: finiteNum(-1, 1),
      yaw: finiteNum(-Math.PI * 4, Math.PI * 4),
      pitch: finiteNum(-Math.PI / 2, Math.PI / 2),
      jump: z.boolean().optional(),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('game.fire'),
      seq: z.number().int().min(0).max(10_000_000),
      origin: vec3Schema,
      direction: unitDirSchema,
      clientTimeMs: finiteNum(0, Number.MAX_SAFE_INTEGER),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('game.reload'),
      seq: z.number().int().min(0).max(10_000_000),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('connection.ping'),
      sentAtMs: finiteNum(0, Number.MAX_SAFE_INTEGER),
    })
    .strict(),
]);

export const playerSnapshotSchema = z
  .object({
    id: playerIdField,
    pos: vec3Schema,
    yaw: finiteNum(-Math.PI * 4, Math.PI * 4),
    pitch: finiteNum(-Math.PI / 2, Math.PI / 2),
    health: z.number().int().min(0).max(MAX_HEALTH),
    ammo: z.number().int().min(0).max(100),
    reloading: z.boolean(),
    alive: z.boolean(),
    spawnProtected: z.boolean(),
    weapon: weaponIdSchema,
    team: teamIdSchema.nullable(),
  })
  .strict();

export const playerMatchStatsSchema = z
  .object({
    playerId: playerIdField,
    nickname: z.string().min(1).max(NICKNAME_MAX_LENGTH),
    team: teamIdSchema.nullable(),
    score: z.number().int().min(0).max(10_000),
    eliminations: z.number().int().min(0).max(10_000),
    deaths: z.number().int().min(0).max(10_000),
    shotsFired: z.number().int().min(0).max(1_000_000),
    shotsHit: z.number().int().min(0).max(1_000_000),
    damageDealt: z.number().int().min(0).max(10_000_000),
  })
  .strict();

export const hostToClientDataMessageSchema = z.discriminatedUnion('type', [
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('game.state'),
      tick: z.number().int().min(0).max(100_000_000),
      remainingSec: z.number().int().min(0).max(900),
      players: z.array(playerSnapshotSchema).max(MAX_PLAYERS_BY_MODE.teams),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('game.fire_fx'),
      shooterId: playerIdField,
      weapon: weaponIdSchema,
      origin: vec3Schema,
      endPoint: vec3Schema,
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('game.hit'),
      attackerId: playerIdField,
      targetId: playerIdField,
      damage: z.number().int().min(1).max(500),
      headshot: z.boolean(),
      remainingHealth: z.number().int().min(0).max(MAX_HEALTH),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('game.elimination'),
      id: z.string().min(1).max(64),
      attackerId: playerIdField,
      attackerName: z.string().min(1).max(NICKNAME_MAX_LENGTH),
      victimId: playerIdField,
      victimName: z.string().min(1).max(NICKNAME_MAX_LENGTH),
      weapon: weaponIdSchema,
      headshot: z.boolean(),
      timestampMs: finiteNum(0, Number.MAX_SAFE_INTEGER),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('game.score'),
      teamScores: z
        .object({
          blue: z.number().int().min(0).max(10_000),
          red: z.number().int().min(0).max(10_000),
        })
        .strict(),
      playerScores: z.array(playerMatchStatsSchema).max(MAX_PLAYERS_BY_MODE.teams),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('game.end'),
      results: z
        .object({
          mode: gameModeSchema,
          winningTeam: teamIdSchema.nullable(),
          winnerPlayerId: playerIdField.nullable(),
          durationSec: z.number().int().min(0).max(900),
          teamScores: z
            .object({
              blue: z.number().int().min(0).max(10_000),
              red: z.number().int().min(0).max(10_000),
            })
            .strict(),
          rankings: z.array(playerMatchStatsSchema).max(MAX_PLAYERS_BY_MODE.teams),
          endReason: z.enum(['score_limit', 'timer_expired', 'last_player_standing', 'host_ended']),
        })
        .strict(),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('connection.pong'),
      sentAtMs: finiteNum(0, Number.MAX_SAFE_INTEGER),
    })
    .strict(),
  z
    .object({
      v: z.literal(PROTOCOL_VERSION),
      type: z.literal('connection.error'),
      code: errorCodeSchema,
      message: z.string().min(1).max(200),
    })
    .strict(),
]);

export type ClientSignalingMessage = z.infer<typeof clientSignalingMessageSchema>;
export type ServerSignalingMessage = z.infer<typeof serverSignalingMessageSchema>;
export type ClientToHostDataMessage = z.infer<typeof clientToHostDataMessageSchema>;
export type HostToClientDataMessage = z.infer<typeof hostToClientDataMessageSchema>;
export type PlayerSnapshot = z.infer<typeof playerSnapshotSchema>;

export type ParseMessageResult<T> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly error: 'PAYLOAD_TOO_LARGE' | 'INVALID_JSON' | 'SCHEMA_MISMATCH' };

const textEncoder = new TextEncoder();

export function parseValidatedMessage<T>(
  raw: string,
  schema: z.ZodType<T>,
  maxBytes: number = NETWORK_LIMITS.maxSignalingMessageBytes,
): ParseMessageResult<T> {
  if (textEncoder.encode(raw).byteLength > maxBytes) {
    return { ok: false, error: 'PAYLOAD_TOO_LARGE' };
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(raw);
  } catch {
    return { ok: false, error: 'INVALID_JSON' };
  }

  const result = schema.safeParse(parsedJson);
  if (!result.success) {
    return { ok: false, error: 'SCHEMA_MISMATCH' };
  }

  return { ok: true, data: result.data };
}
