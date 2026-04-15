export type Tier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export interface UserStats {
  credits: number;
  tier: Tier;
  consistency: number; // 0-100
  streak: number;
}

export interface Task {
  id: string;
  title: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  completed: boolean;
  createdAt: Date;
}

export const TIER_THRESHOLDS: Record<Tier, number> = {
  'Bronze': 0,
  'Silver': 100,
  'Gold': 500,
  'Platinum': 2000,
  'Diamond': 5000,
};

export function calculateTier(credits: number): Tier {
  if (credits >= TIER_THRESHOLDS.Diamond) return 'Diamond';
  if (credits >= TIER_THRESHOLDS.Platinum) return 'Platinum';
  if (credits >= TIER_THRESHOLDS.Gold) return 'Gold';
  if (credits >= TIER_THRESHOLDS.Silver) return 'Silver';
  return 'Bronze';
}

export function getCreditsForTask(difficulty: number, consistencyMultiplier: number): number {
  return Math.floor(difficulty * 10 * consistencyMultiplier);
}
