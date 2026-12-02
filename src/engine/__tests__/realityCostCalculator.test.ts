import { describe, expect, it } from 'vitest';
import {
  calculateHighGoalTax,
  calculateMatchCost,
  calculateStarRating,
} from '../realityCostCalculator';

describe('realityCostCalculator', () => {
  it('menghitung pajak gol eksponensial di atas 3 gol sesuai GDD (+5, +12, +21)', () => {
    expect(calculateHighGoalTax(0)).toBe(0);
    expect(calculateHighGoalTax(3)).toBe(0);
    expect(calculateHighGoalTax(4)).toBe(5);
    expect(calculateHighGoalTax(5)).toBe(17); // 5 + 12
    expect(calculateHighGoalTax(6)).toBe(38); // 5 + 12 + 21
  });

  it('memberikan biaya 0 jika tim lebih kuat menang dengan <= 3 gol', () => {
    // Jepang (#15) menang 2-0 lawan tim rank #100
    const cost = calculateMatchCost('m1', 15, 100, 2, 0);
    expect(cost.totalCost).toBe(0);
    expect(cost.isUpset).toBe(false);
    expect(cost.tag).toBe('EXPECTED');
  });

  it('menghitung DrawCost = floor(|deltaR| * 0.25)', () => {
    // Tim rank #100 menahan imbang Jepang (#15) 0-0 -> floor(85 * 0.25) = 21
    const cost = calculateMatchCost('m1', 15, 100, 0, 0);
    expect(cost.upsetCost).toBe(21);
    expect(cost.marginCost).toBe(0);
    expect(cost.totalCost).toBe(21);
    expect(cost.tag).toBe('DRAW');
  });

  it('menghitung UpsetCost = floor(|deltaR| * 0.6) + 10', () => {
    // Tim rank #100 menang 1-0 lawan Jepang (#15) -> floor(85 * 0.6) + 10 = 61
    const cost = calculateMatchCost('m1', 15, 100, 0, 1);
    expect(cost.upsetCost).toBe(61);
    expect(cost.marginCost).toBe(0);
    expect(cost.totalCost).toBe(61);
    expect(cost.isUpset).toBe(true);
    expect(cost.tag).toBe('UPSET');
  });

  it('melipatgandakan UpsetCost 1.5x per gol margin > 3 untuk underdog dan menambah pajak gol', () => {
    // Tim rank #100 bantai Jepang (#15) 4-0:
    // baseUpset = 61, GD = 4 (1 gol ekstra -> round(61 * 1.5) = 92), highGoalTax(4) = 5 -> total 97
    const cost = calculateMatchCost('m1', 15, 100, 0, 4);
    expect(cost.upsetCost).toBe(61);
    expect(cost.totalCost).toBe(97);
    expect(cost.isUpset).toBe(true);
  });

  it('membuat kemenangan adu penalti underdog lebih murah dari menang waktu normal', () => {
    const normalUpset = calculateMatchCost('qf1', 15, 100, 0, 1, { isKnockout: true });
    const penaltyUpset = calculateMatchCost('qf1', 15, 100, 1, 1, {
      isKnockout: true,
      penaltyWinnerSide: 'AWAY',
    });

    expect(penaltyUpset.tag).toBe('PENALTY_UPSET');
    expect(penaltyUpset.totalCost).toBeLessThan(normalUpset.totalCost);
    expect(penaltyUpset.totalCost).toBeGreaterThan(21); // lebih mahal dari sekadar seri
  });

  it('menghitung rating bintang 0-3 berdasarkan threshold dan maxBudget', () => {
    const thresholds = { threeStars: 40, twoStars: 55, oneStar: 65 };
    expect(calculateStarRating(38, 65, thresholds)).toBe(3);
    expect(calculateStarRating(50, 65, thresholds)).toBe(2);
    expect(calculateStarRating(65, 65, thresholds)).toBe(1);
    expect(calculateStarRating(66, 65, thresholds)).toBe(0);
  });

  it('memberikan 0 Cost untuk skor asli real-life dan menambahkan HistoryShiftCost saat diubah', () => {
    const unchanged = calculateMatchCost('m1', 15, 125, 6, 0, {
      originalScore: { homeScore: 6, awayScore: 0 },
    });
    expect(unchanged.totalCost).toBe(0);
    expect(unchanged.tag).toBe('ORIGINAL');
    expect(unchanged.isEdited).toBe(false);

    // Ubah KSA 1-1 IDN -> KSA 1-2 IDN (gap 69, upset = 51, deltaGol = 1 -> +3 = 54)
    const edited = calculateMatchCost('m1', 56, 125, 1, 2, {
      originalScore: { homeScore: 1, awayScore: 1 },
    });
    expect(edited.upsetCost).toBe(51);
    expect(edited.historyShiftCost).toBe(3);
    expect(edited.totalCost).toBe(54);
    expect(edited.isEdited).toBe(true);
  });
});
