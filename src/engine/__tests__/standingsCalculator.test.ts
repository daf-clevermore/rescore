import { describe, expect, it } from 'vitest';
import { calculateGroupStandings } from '../standingsCalculator';
import type { MatchScore, ScenarioGroup } from '../../types';

const sampleGroup: ScenarioGroup = {
  groupId: 'TEST',
  qualifyCount: 2,
  playoffCount: 1,
  teams: [
    { id: 'A', name: 'Team A', fifaRank: 10, flag: '🏳️' },
    { id: 'B', name: 'Team B', fifaRank: 20, flag: '🏳️' },
    { id: 'C', name: 'Team C', fifaRank: 30, flag: '🏳️' },
    { id: 'D', name: 'Team D', fifaRank: 40, flag: '🏳️' },
  ],
  matches: [
    { id: 'm1', matchday: 1, home: 'A', away: 'B', homeScore: 0, awayScore: 0 },
    { id: 'm2', matchday: 1, home: 'C', away: 'D', homeScore: 0, awayScore: 0 },
    { id: 'm3', matchday: 2, home: 'A', away: 'C', homeScore: 0, awayScore: 0 },
    { id: 'm4', matchday: 2, home: 'B', away: 'D', homeScore: 0, awayScore: 0 },
    { id: 'm5', matchday: 3, home: 'A', away: 'D', homeScore: 0, awayScore: 0 },
    { id: 'm6', matchday: 3, home: 'B', away: 'C', homeScore: 0, awayScore: 0 },
  ],
  objectives: [],
};

describe('standingsCalculator', () => {
  it('mengurutkan tim berdasarkan Points, GD, dan GF serta menetapkan zona kualifikasi', () => {
    const scores: Record<string, MatchScore> = {
      m1: { homeScore: 2, awayScore: 0 }, // A > B
      m2: { homeScore: 1, awayScore: 0 }, // C > D
      m3: { homeScore: 1, awayScore: 0 }, // A > C
      m4: { homeScore: 2, awayScore: 0 }, // B > D
      m5: { homeScore: 1, awayScore: 0 }, // A > D
      m6: { homeScore: 1, awayScore: 1 }, // B = C
    };

    const result = calculateGroupStandings(sampleGroup, scores);
    expect(result.standings.map(item => item.teamId)).toEqual(['A', 'B', 'C', 'D']);
    expect(result.standings[0].points).toBe(9);
    expect(result.standings[0].zone).toBe('QUALIFIED');
    expect(result.standings[1].zone).toBe('QUALIFIED');
    expect(result.standings[2].zone).toBe('PLAYOFF');
    expect(result.standings[3].zone).toBe('ELIMINATED');
  });

  it('menyelesaikan tie 2 tim menggunakan Head-to-Head saat Pts, GD, dan GF sama', () => {
    // B mengalahkan A 1-0, tetapi A dan B berakhir dengan Pts=6, GD=+1, GF=2
    const scores: Record<string, MatchScore> = {
      m1: { homeScore: 0, awayScore: 1 }, // B > A (H2H milik B!)
      m2: { homeScore: 1, awayScore: 1 }, // C = D
      m3: { homeScore: 1, awayScore: 0 }, // A > C
      m4: { homeScore: 1, awayScore: 0 }, // B > D
      m5: { homeScore: 1, awayScore: 0 }, // A > D (A: 6pts, GF 2, GA 1, GD +1)
      m6: { homeScore: 0, awayScore: 1 }, // C > B (B: 6pts, GF 2, GA 1, GD +1)
    };

    const result = calculateGroupStandings(sampleGroup, scores);
    // Meskipun FIFA Rank A (10) lebih tinggi dari B (20), B unggul H2H atas A
    expect(result.standings[0].teamId).toBe('B');
    expect(result.standings[1].teamId).toBe('A');
  });

  it('menyelesaikan tie 3 tim menggunakan mini-league H2H', () => {
    // A, B, C sama-sama 4 poin, GD 0, GF 2 (D kalah/seri sesuai agar semua imbang)
    // D (#40) selalu kalah: A vs D 0-0 (A 1pt), B vs D 0-0, C vs D 0-0
    // Lebih mudah: semua laga lawan D berakhir 1-0 untuk A, B, C -> A,B,C punya 3pt + hasil antar mereka
    // Misal: C > A (1-0), A > B (2-1), B > C (1-0) -> Pts semua 6, GD: A=0+1=+1, B=0+1=+1, C=0+1=+1
    // GF total: A=3 (2+1), B=3 (1+1+1), C=2 (1+1) -> kita samakan GF juga:
    // A vs D = 0-0, B vs D = 1-1, C vs D = 1-1?
    // Pakai: D menang semua? Tidak, pakai D kalah 0-1 dari B & C, tapi seri lawan A?
    // Cara paling bersih: A, B, C saling ketemu (C>A 2-0, A>B 2-1, B>C 1-0) -> H2H: C(3pt, +1, GF2), A(3pt, -1, GF2), B(3pt, 0, GF2)
    // Lalu sesuaikan laga vs D supaya total Pts, GD, GF ketiganya identik:
    // A vs D = 2-0 (A total: 6pt, GD +1, GF 4)
    // B vs D = 2-1 (B total: 6pt, GD +1, GF 4)
    // C vs D = 2-2? Tidak, poin beda. C vs D = 2-1 -> C total: 6pt, GD +2, GF 4.
    // Maka: C>A 1-0, A>B 2-1, B>C 1-0 -> H2H: A(3pt, 0, GF2), B(3pt, 0, GF2), C(3pt, 0, GF1)
    // Total vs D: A>D 1-0 (A: 6pt, +1, GF3), B>D 1-0 (B: 6pt, +1, GF3), C>D 2-1 (C: 6pt, +1, GF3)
    const scores: Record<string, MatchScore> = {
      m1: { homeScore: 2, awayScore: 1 }, // A > B
      m2: { homeScore: 2, awayScore: 1 }, // C > D
      m3: { homeScore: 0, awayScore: 1 }, // C > A
      m4: { homeScore: 1, awayScore: 0 }, // B > D
      m5: { homeScore: 1, awayScore: 0 }, // A > D
      m6: { homeScore: 1, awayScore: 0 }, // B > C
    };

    const result = calculateGroupStandings(sampleGroup, scores);
    // Semua A, B, C punya 6 poin, GD +1, GF 3.
    // Di mini-league H2H: A dan B punya H2H GF = 2 (C hanya GF = 1 -> C posisi 3).
    // Lalu sub-kluster [A, B] dipecah lagi pakai H2H antara A dan B: A menang 2-1 atas B -> A #1, B #2!
    expect(result.standings.map(item => item.teamId)).toEqual(['A', 'B', 'C', 'D']);
  });

  it('menggunakan FIFA Ranking sebagai fallback terakhir jika seluruh statistik identik', () => {
    const scores: Record<string, MatchScore> = {
      m1: { homeScore: 0, awayScore: 0 },
      m2: { homeScore: 0, awayScore: 0 },
      m3: { homeScore: 0, awayScore: 0 },
      m4: { homeScore: 0, awayScore: 0 },
      m5: { homeScore: 0, awayScore: 0 },
      m6: { homeScore: 0, awayScore: 0 },
    };

    const result = calculateGroupStandings(sampleGroup, scores);
    expect(result.standings.map(item => item.teamId)).toEqual(['A', 'B', 'C', 'D']);
  });
});
