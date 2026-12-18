import {
  MAX_HEALTH,
  MAX_PLAYERS_PER_TEAM,
  SCORE_PER_ELIMINATION,
} from '../constants/game.js';
import { WEAPONS } from '../constants/weapons.js';
import type {
  LobbyPlayer,
  MatchConfig,
  MatchResults,
  PlayerMatchStats,
  TeamId,
  WeaponId,
} from '../types/domain.js';

export interface WeaponRuntimeState {
  readonly weaponId: WeaponId;
  readonly ammo: number;
  readonly lastFireAtMs: number;
  readonly reloadUntilMs: number | null;
}

export function createInitialWeaponState(weaponId: WeaponId): WeaponRuntimeState {
  return {
    weaponId,
    ammo: WEAPONS[weaponId].magazineSize,
    lastFireAtMs: -Infinity,
    reloadUntilMs: null,
  };
}

export function resolveReloadIfComplete(
  state: WeaponRuntimeState,
  nowMs: number,
): WeaponRuntimeState {
  if (state.reloadUntilMs !== null && nowMs >= state.reloadUntilMs) {
    return {
      ...state,
      ammo: WEAPONS[state.weaponId].magazineSize,
      reloadUntilMs: null,
    };
  }
  return state;
}

export function canFireWeapon(
  state: WeaponRuntimeState,
  nowMs: number,
  playerAlive: boolean,
): { readonly allowed: boolean; readonly reason?: 'DEAD' | 'RELOADING' | 'NO_AMMO' | 'COOLDOWN' } {
  if (!playerAlive) {
    return { allowed: false, reason: 'DEAD' };
  }
  const updated = resolveReloadIfComplete(state, nowMs);
  if (updated.reloadUntilMs !== null) {
    return { allowed: false, reason: 'RELOADING' };
  }
  if (updated.ammo <= 0) {
    return { allowed: false, reason: 'NO_AMMO' };
  }
  const weapon = WEAPONS[updated.weaponId];
  if (nowMs - updated.lastFireAtMs < weapon.fireIntervalMs) {
    return { allowed: false, reason: 'COOLDOWN' };
  }
  return { allowed: true };
}

export function consumeWeaponShot(
  state: WeaponRuntimeState,
  nowMs: number,
): WeaponRuntimeState {
  const updated = resolveReloadIfComplete(state, nowMs);
  return {
    ...updated,
    ammo: Math.max(0, updated.ammo - 1),
    lastFireAtMs: nowMs,
  };
}

export function startWeaponReload(
  state: WeaponRuntimeState,
  nowMs: number,
): WeaponRuntimeState {
  const updated = resolveReloadIfComplete(state, nowMs);
  const weapon = WEAPONS[updated.weaponId];
  if (updated.reloadUntilMs !== null || updated.ammo >= weapon.magazineSize) {
    return updated;
  }
  return {
    ...updated,
    reloadUntilMs: nowMs + weapon.reloadDurationMs,
  };
}

export interface DamageInput {
  readonly weaponId: WeaponId;
  readonly headshot: boolean;
  readonly targetHealth: number;
  readonly targetAlive: boolean;
  readonly targetSpawnProtected: boolean;
  readonly attackerTeam: TeamId | null;
  readonly targetTeam: TeamId | null;
  readonly mode: MatchConfig['mode'];
  readonly friendlyFire: boolean;
  readonly isSelfHit: boolean;
}

export interface DamageOutcome {
  readonly applied: boolean;
  readonly damage: number;
  readonly remainingHealth: number;
  readonly eliminated: boolean;
  readonly ignoredReason?: 'TARGET_DEAD' | 'SPAWN_PROTECTED' | 'FRIENDLY_FIRE' | 'SELF_HIT';
}

export function evaluateDamage(input: DamageInput): DamageOutcome {
  if (input.isSelfHit) {
    return {
      applied: false,
      damage: 0,
      remainingHealth: input.targetHealth,
      eliminated: false,
      ignoredReason: 'SELF_HIT',
    };
  }
  if (!input.targetAlive || input.targetHealth <= 0) {
    return {
      applied: false,
      damage: 0,
      remainingHealth: 0,
      eliminated: false,
      ignoredReason: 'TARGET_DEAD',
    };
  }
  if (input.targetSpawnProtected) {
    return {
      applied: false,
      damage: 0,
      remainingHealth: input.targetHealth,
      eliminated: false,
      ignoredReason: 'SPAWN_PROTECTED',
    };
  }
  if (
    input.mode === 'teams' &&
    !input.friendlyFire &&
    input.attackerTeam !== null &&
    input.attackerTeam === input.targetTeam
  ) {
    return {
      applied: false,
      damage: 0,
      remainingHealth: input.targetHealth,
      eliminated: false,
      ignoredReason: 'FRIENDLY_FIRE',
    };
  }

  const weapon = WEAPONS[input.weaponId];
  const rawDamage = input.headshot
    ? Math.round(weapon.baseDamage * weapon.headshotMultiplier)
    : weapon.baseDamage;
  const remainingHealth = Math.max(0, Math.min(MAX_HEALTH, input.targetHealth - rawDamage));
  const actualDamage = input.targetHealth - remainingHealth;

  return {
    applied: true,
    damage: actualDamage,
    remainingHealth,
    eliminated: remainingHealth === 0,
  };
}

/**
 * Deterministic ranking order:
 * 1. Score (descending)
 * 2. Eliminations (descending)
 * 3. Deaths (ascending)
 * 4. Damage dealt (descending)
 * 5. Player ID (ascending lexical tie-break)
 */
export function sortPlayerRankings(stats: readonly PlayerMatchStats[]): PlayerMatchStats[] {
  return [...stats].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.eliminations !== a.eliminations) return b.eliminations - a.eliminations;
    if (a.deaths !== b.deaths) return a.deaths - b.deaths;
    if (b.damageDealt !== a.damageDealt) return b.damageDealt - a.damageDealt;
    return a.playerId.localeCompare(b.playerId);
  });
}

export function computeTeamScores(
  stats: readonly PlayerMatchStats[],
): Readonly<Record<TeamId, number>> {
  let blue = 0;
  let red = 0;
  for (const player of stats) {
    if (player.team === 'blue') blue += player.score;
    if (player.team === 'red') red += player.score;
  }
  return { blue, red };
}

export function evaluateMatchEnd(params: {
  readonly config: MatchConfig;
  readonly stats: readonly PlayerMatchStats[];
  readonly elapsedSec: number;
  readonly activeConnectedPlayers: number;
}): MatchResults | null {
  const { config, stats, elapsedSec, activeConnectedPlayers } = params;
  const rankings = sortPlayerRankings(stats);
  const teamScores = computeTeamScores(stats);

  let endReason: MatchResults['endReason'] | null = null;

  if (config.mode === 'ffa') {
    const topPlayer = rankings[0];
    if (topPlayer && topPlayer.score >= config.scoreLimit) {
      endReason = 'score_limit';
    } else if (!config.respawnEnabled && activeConnectedPlayers <= 1 && stats.length >= 2) {
      endReason = 'last_player_standing';
    } else if (elapsedSec >= config.durationSec) {
      endReason = 'timer_expired';
    }
  } else {
    if (teamScores.blue >= config.scoreLimit || teamScores.red >= config.scoreLimit) {
      endReason = 'score_limit';
    } else if (elapsedSec >= config.durationSec) {
      endReason = 'timer_expired';
    }
  }

  if (endReason === null) {
    return null;
  }

  let winningTeam: TeamId | null = null;
  let winnerPlayerId: string | null = null;

  if (config.mode === 'teams') {
    if (teamScores.blue > teamScores.red) {
      winningTeam = 'blue';
    } else if (teamScores.red > teamScores.blue) {
      winningTeam = 'red';
    } else {
      // Deterministic tie-break for Teams: top-ranked player's team if tied on points
      winningTeam = rankings[0]?.team ?? 'blue';
    }
  } else {
    winnerPlayerId = rankings[0]?.playerId ?? null;
  }

  return {
    mode: config.mode,
    winningTeam,
    winnerPlayerId,
    durationSec: Math.min(config.durationSec, Math.max(0, Math.round(elapsedSec))),
    teamScores,
    rankings,
    endReason,
  };
}

export function assignBalancedTeam(players: readonly LobbyPlayer[]): TeamId {
  let blueCount = 0;
  let redCount = 0;
  for (const p of players) {
    if (p.team === 'blue') blueCount += 1;
    if (p.team === 'red') redCount += 1;
  }
  if (blueCount <= redCount && blueCount < MAX_PLAYERS_PER_TEAM) {
    return 'blue';
  }
  if (redCount < MAX_PLAYERS_PER_TEAM) {
    return 'red';
  }
  return 'blue';
}

export function awardEliminationPoints(currentScore: number): number {
  return currentScore + SCORE_PER_ELIMINATION;
}
