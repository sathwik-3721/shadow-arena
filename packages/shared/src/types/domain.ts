export type GameMode = 'ffa' | 'teams';
export type TeamId = 'blue' | 'red';
export type WeaponId = 'pistol' | 'assault_rifle' | 'sniper';
export type RoomState = 'CREATED' | 'WAITING' | 'ACTIVE' | 'FINISHED' | 'DESTROYED';
export type GraphicsQuality = 'low' | 'medium' | 'high';

export interface MatchConfig {
  readonly mode: GameMode;
  readonly durationSec: number;
  readonly scoreLimit: number;
  readonly friendlyFire: boolean;
  readonly respawnEnabled: boolean;
}

export interface LobbyPlayer {
  readonly id: string;
  readonly nickname: string;
  readonly isHost: boolean;
  readonly ready: boolean;
  readonly team: TeamId | null;
  readonly weapon: WeaponId;
  readonly connected: boolean;
}

export interface PlayerMatchStats {
  readonly playerId: string;
  readonly nickname: string;
  readonly team: TeamId | null;
  readonly score: number;
  readonly eliminations: number;
  readonly deaths: number;
  readonly shotsFired: number;
  readonly shotsHit: number;
  readonly damageDealt: number;
}

export interface KillFeedEntry {
  readonly id: string;
  readonly attackerId: string;
  readonly attackerName: string;
  readonly victimId: string;
  readonly victimName: string;
  readonly weapon: WeaponId;
  readonly headshot: boolean;
  readonly timestampMs: number;
}

export interface MatchResults {
  readonly mode: GameMode;
  readonly winningTeam: TeamId | null;
  readonly winnerPlayerId: string | null;
  readonly durationSec: number;
  readonly teamScores: Readonly<Record<TeamId, number>>;
  readonly rankings: readonly PlayerMatchStats[];
  readonly endReason: 'score_limit' | 'timer_expired' | 'last_player_standing' | 'host_ended';
}

export type AppErrorCode =
  | 'INVALID_MESSAGE'
  | 'PAYLOAD_TOO_LARGE'
  | 'RATE_LIMITED'
  | 'ROOM_NOT_FOUND'
  | 'ROOM_FULL'
  | 'ROOM_ALREADY_STARTED'
  | 'ROOM_EXPIRED'
  | 'DUPLICATE_NICKNAME'
  | 'INVALID_NICKNAME'
  | 'UNAUTHORIZED'
  | 'TEAM_FULL'
  | 'NOT_ENOUGH_PLAYERS'
  | 'HOST_LEFT'
  | 'PEER_DISCONNECTED'
  | 'WEBRTC_FAILED';
