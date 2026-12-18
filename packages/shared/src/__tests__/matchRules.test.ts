import { describe, expect, it } from 'vitest';
import { WEAPONS } from '../constants/weapons.js';
import {
  canFireWeapon,
  consumeWeaponShot,
  createInitialWeaponState,
  evaluateDamage,
  evaluateMatchEnd,
  resolveReloadIfComplete,
  startWeaponReload,
} from '../game-rules/matchRules.js';
import type { MatchConfig, PlayerMatchStats } from '../types/domain.js';

describe('weapons and match rules', () => {
  it('defines PRD base weapon damage values', () => {
    expect(WEAPONS.pistol.baseDamage).toBe(25);
    expect(WEAPONS.assault_rifle.baseDamage).toBe(20);
    expect(WEAPONS.sniper.baseDamage).toBe(75);
  });

  it('enforces fire cooldown, ammo consumption, and reload duration', () => {
    let state = createInitialWeaponState('sniper');
    expect(state.ammo).toBe(5);

    expect(canFireWeapon(state, 1000, true).allowed).toBe(true);
    state = consumeWeaponShot(state, 1000);
    expect(state.ammo).toBe(4);

    // Cooldown blocked before 1100ms
    expect(canFireWeapon(state, 1500, true)).toEqual({ allowed: false, reason: 'COOLDOWN' });
    expect(canFireWeapon(state, 2100, true).allowed).toBe(true);

    // Start reload
    state = startWeaponReload(state, 2200);
    expect(canFireWeapon(state, 2500, true)).toEqual({ allowed: false, reason: 'RELOADING' });

    // Complete reload after 2300ms
    state = resolveReloadIfComplete(state, 4500);
    expect(state.ammo).toBe(5);
    expect(state.reloadUntilMs).toBeNull();
  });

  it('ignores friendly fire and spawn protection when configured', () => {
    const protectedHit = evaluateDamage({
      weaponId: 'sniper',
      headshot: true,
      targetHealth: 100,
      targetAlive: true,
      targetSpawnProtected: true,
      attackerTeam: 'blue',
      targetTeam: 'red',
      mode: 'teams',
      friendlyFire: false,
      isSelfHit: false,
    });
    expect(protectedHit.applied).toBe(false);
    expect(protectedHit.ignoredReason).toBe('SPAWN_PROTECTED');

    const friendlyHit = evaluateDamage({
      weaponId: 'pistol',
      headshot: false,
      targetHealth: 100,
      targetAlive: true,
      targetSpawnProtected: false,
      attackerTeam: 'blue',
      targetTeam: 'blue',
      mode: 'teams',
      friendlyFire: false,
      isSelfHit: false,
    });
    expect(friendlyHit.applied).toBe(false);
    expect(friendlyHit.ignoredReason).toBe('FRIENDLY_FIRE');
  });

  it('calculates damage and elimination accurately', () => {
    const hit1 = evaluateDamage({
      weaponId: 'sniper',
      headshot: false,
      targetHealth: 100,
      targetAlive: true,
      targetSpawnProtected: false,
      attackerTeam: null,
      targetTeam: null,
      mode: 'ffa',
      friendlyFire: false,
      isSelfHit: false,
    });
    expect(hit1).toEqual({
      applied: true,
      damage: 75,
      remainingHealth: 25,
      eliminated: false,
    });

    const hit2 = evaluateDamage({
      weaponId: 'pistol',
      headshot: false,
      targetHealth: 25,
      targetAlive: true,
      targetSpawnProtected: false,
      attackerTeam: null,
      targetTeam: null,
      mode: 'ffa',
      friendlyFire: false,
      isSelfHit: false,
    });
    expect(hit2).toEqual({
      applied: true,
      damage: 25,
      remainingHealth: 0,
      eliminated: true,
    });
  });

  it('evaluates FFA score limit and deterministic tie-breaks', () => {
    const config: MatchConfig = {
      mode: 'ffa',
      durationSec: 300,
      scoreLimit: 10,
      friendlyFire: false,
      respawnEnabled: true,
    };

    const stats: PlayerMatchStats[] = [
      {
        playerId: 'p2',
        nickname: 'Bravo',
        team: null,
        score: 10,
        eliminations: 10,
        deaths: 3,
        shotsFired: 40,
        shotsHit: 20,
        damageDealt: 500,
      },
      {
        playerId: 'p1',
        nickname: 'Alpha',
        team: null,
        score: 8,
        eliminations: 8,
        deaths: 4,
        shotsFired: 35,
        shotsHit: 16,
        damageDealt: 400,
      },
    ];

    const res = evaluateMatchEnd({
      config,
      stats,
      elapsedSec: 120,
      activeConnectedPlayers: 2,
    });
    expect(res?.endReason).toBe('score_limit');
    expect(res?.winnerPlayerId).toBe('p2');
    expect(res?.rankings[0]?.playerId).toBe('p2');
  });

  it('evaluates Teams win when timer expires', () => {
    const config: MatchConfig = {
      mode: 'teams',
      durationSec: 300,
      scoreLimit: 25,
      friendlyFire: false,
      respawnEnabled: true,
    };

    const stats: PlayerMatchStats[] = [
      {
        playerId: 'p1',
        nickname: 'Alpha',
        team: 'blue',
        score: 12,
        eliminations: 12,
        deaths: 5,
        shotsFired: 50,
        shotsHit: 25,
        damageDealt: 600,
      },
      {
        playerId: 'p2',
        nickname: 'Bravo',
        team: 'red',
        score: 9,
        eliminations: 9,
        deaths: 8,
        shotsFired: 45,
        shotsHit: 18,
        damageDealt: 450,
      },
    ];

    const res = evaluateMatchEnd({
      config,
      stats,
      elapsedSec: 300,
      activeConnectedPlayers: 2,
    });
    expect(res?.endReason).toBe('timer_expired');
    expect(res?.winningTeam).toBe('blue');
    expect(res?.teamScores).toEqual({ blue: 12, red: 9 });
  });
});
