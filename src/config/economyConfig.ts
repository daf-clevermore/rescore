import type { DifficultyMode } from '../types';

export interface CoinRewardTiers {
  oneStar: number;
  twoStars: number;
  threeStars: number;
}

export const economyConfig = {
  isDevFreeMode: false,
  autoResolvePrice: 50,
  initialBalance: 60,
  tutorialCompletionReward: 15,
  rewardsByDifficulty: {
    BEGINNER: { oneStar: 10, twoStars: 10, threeStars: 15 },
    ROOKIE: { oneStar: 15, twoStars: 15, threeStars: 20 },
    SKILLED: { oneStar: 20, twoStars: 20, threeStars: 25 },
    PRO: { oneStar: 25, twoStars: 30, threeStars: 35 },
    EXPERT: { oneStar: 35, twoStars: 40, threeStars: 45 },
    REALITY_CHANGER: { oneStar: 50, twoStars: 50, threeStars: 75 },
  } as Record<DifficultyMode, CoinRewardTiers>,
};

export function calculateStarRewardCoins(
  difficulty: DifficultyMode,
  isTutorial: boolean,
  previousBestStars: 0 | 1 | 2 | 3,
  newStars: 0 | 1 | 2 | 3,
): number {
  if (newStars <= previousBestStars) return 0;
  if (isTutorial) {
    return previousBestStars === 0 ? economyConfig.tutorialCompletionReward : 0;
  }

  const tiers = economyConfig.rewardsByDifficulty[difficulty];
  let earned = 0;
  if (previousBestStars < 1 && newStars >= 1) earned += tiers.oneStar;
  if (previousBestStars < 2 && newStars >= 2) earned += tiers.twoStars;
  if (previousBestStars < 3 && newStars >= 3) earned += tiers.threeStars;
  return earned;
}
