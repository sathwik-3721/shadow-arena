import type { WeaponId } from '../types/domain.js';

export type FireStyle = 'semi_auto' | 'automatic' | 'single_shot';

export interface WeaponConfig {
  readonly id: WeaponId;
  readonly name: string;
  readonly role: string;
  readonly fireStyle: FireStyle;
  readonly baseDamage: number;
  readonly headshotMultiplier: number;
  readonly fireIntervalMs: number;
  readonly magazineSize: number;
  readonly reloadDurationMs: number;
  readonly maxRange: number;
  readonly beamColor: string;
}

export const WEAPONS: Readonly<Record<WeaponId, WeaponConfig>> = {
  pistol: {
    id: 'pistol',
    name: 'Pulse Pistol',
    role: 'Balanced',
    fireStyle: 'semi_auto',
    baseDamage: 25,
    headshotMultiplier: 1.5,
    fireIntervalMs: 250,
    magazineSize: 12,
    reloadDurationMs: 1300,
    maxRange: 70,
    beamColor: '#00C8FF',
  },
  assault_rifle: {
    id: 'assault_rifle',
    name: 'Arc Rifle',
    role: 'General use',
    fireStyle: 'automatic',
    baseDamage: 20,
    headshotMultiplier: 1.4,
    fireIntervalMs: 110,
    magazineSize: 30,
    reloadDurationMs: 1800,
    maxRange: 65,
    beamColor: '#536DFE',
  },
  sniper: {
    id: 'sniper',
    name: 'Rail Lancer',
    role: 'High damage',
    fireStyle: 'single_shot',
    baseDamage: 75,
    headshotMultiplier: 1.5,
    fireIntervalMs: 1100,
    magazineSize: 5,
    reloadDurationMs: 2300,
    maxRange: 120,
    beamColor: '#39D98A',
  },
} as const;

export const WEAPON_LIST: readonly WeaponConfig[] = [
  WEAPONS.pistol,
  WEAPONS.assault_rifle,
  WEAPONS.sniper,
];
