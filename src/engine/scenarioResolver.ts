import type { MatchScore, Scenario } from '../types';

// ============================================================
// Scenario Auto-Resolver — Solusi Terverifikasi untuk Seluruh 16 Skenario
// ============================================================

const wc2022KnockoutBrazilVsMoroccoSolution: Record<string, MatchScore> = {
  r16_1: { homeScore: 2, awayScore: 0 },
  r16_2: { homeScore: 2, awayScore: 0 },
  r16_3: { homeScore: 1, awayScore: 2 },
  r16_4: { homeScore: 2, awayScore: 0 },
  r16_5: { homeScore: 2, awayScore: 0 },
  r16_6: { homeScore: 2, awayScore: 0 },
  r16_7: { homeScore: 1, awayScore: 1, penaltyWinnerId: 'MAR' },
  r16_8: { homeScore: 2, awayScore: 0 },
  qf1: { homeScore: 1, awayScore: 2 },
  qf2: { homeScore: 0, awayScore: 2 },
  qf3: { homeScore: 1, awayScore: 2 },
  qf4: { homeScore: 1, awayScore: 1, penaltyWinnerId: 'MAR' },
  sf1: { homeScore: 1, awayScore: 2 },
  sf2: { homeScore: 1, awayScore: 1, penaltyWinnerId: 'MAR' },
  final: { homeScore: 2, awayScore: 1 },
};

const curatedOverridesByScenarioId: Record<string, Record<string, MatchScore>> = {
  // ── TUTORIAL ──────────────────────────────────────────────
  'tutorial-00-basics': {
    tut_e5: { homeScore: 1, awayScore: 1 }, // JPN 2-1 ESP -> 1-1 (ESP #1, GER #2, 3★ Cost)
  },

  // ── BEGINNER (4) ──────────────────────────────────────────
  'beginner-01-garuda-group-c': {
    c08: { homeScore: 2, awayScore: 3 },
    c11: { homeScore: 1, awayScore: 2 },
    c25: { homeScore: 0, awayScore: 1 },
    c30: { homeScore: 1, awayScore: 1 },
  },
  'beginner-02-cameroon-fortress': {
    bg4: { homeScore: 3, awayScore: 0 },
    bg6: { homeScore: 0, awayScore: 0 },
  },
  'beginner-03-group-e-redemption': {
    be3: { homeScore: 1, awayScore: 2 },
    be4: { homeScore: 0, awayScore: 1 },
  },
  'beginner-04-euro2024-albania-shock': {
    eu2: { homeScore: 1, awayScore: 2 }, // ITA 2-1 ALB -> 1-2 (ALB #2, GD 0, ITA GF 2)
  },

  // ── ROOKIE (4) ────────────────────────────────────────────
  'rookie-01-perfect-balance': {
    rd2: { homeScore: 2, awayScore: 1 },
    rd3: { homeScore: 1, awayScore: 1 },
    rd4: { homeScore: 1, awayScore: 1 },
  },
  'rookie-02-dual-front': {
    ra2: { homeScore: 1, awayScore: 1 },
    rb1: { homeScore: 2, awayScore: 0 },
    rb3: { homeScore: 1, awayScore: 0 },
    rb6: { homeScore: 1, awayScore: 1 },
  },
  'rookie-03-afc2023-garuda-rise': {
    afc2: { homeScore: 2, awayScore: 1 }, // IDN 1-3 IRQ -> 2-1
    afc4: { homeScore: 1, awayScore: 2 }, // VIE 0-1 IDN -> 1-2
    afc5: { homeScore: 1, awayScore: 1 }, // JPN 3-1 IDN -> 1-1
  },
  'rookie-04-copa2024-panama-jamaica': {
    cpb2: { homeScore: 1, awayScore: 1 }, // MEX 1-0 JAM -> 1-1
    cpb3: { homeScore: 1, awayScore: 2 }, // ECU 3-1 JAM -> 1-2
    cpc2: { homeScore: 1, awayScore: 2 }, // URU 3-1 PAN -> 1-2
  },

  // ── SKILLED (3) ───────────────────────────────────────────
  'skilled-01-underdog-wave': {
    sc4: { homeScore: 1, awayScore: 0 },
    sf2: { homeScore: 1, awayScore: 1 },
    sf3: { homeScore: 1, awayScore: 1 },
    sh1: { homeScore: 2, awayScore: 2 },
    sh6: { homeScore: 0, awayScore: 0 },
  },
  'skilled-02-afcon2023-giant-killers': {
    afa1: { homeScore: 0, awayScore: 1 }, // CIV 2-0 GNB -> 0-1
    afa4: { homeScore: 1, awayScore: 2 }, // CIV 0-1 NGA -> 1-2 (BTTS)
    afa6: { homeScore: 1, awayScore: 1 }, // GNB 0-1 NGA -> 1-1
    afb5: { homeScore: 3, awayScore: 2 }, // MOZ 2-2 GHA -> 3-2
    afb6: { homeScore: 2, awayScore: 1 }, // CPV 2-2 EGY -> 2-1
  },
  'skilled-03-concacaf2023-gold-rush': {
    gca1: { homeScore: 1, awayScore: 2 }, // USA 1-1 JAM -> 1-2
    gca2: { homeScore: 1, awayScore: 1 }, // TRI 3-0 SKN -> 1-1
    gcb2: { homeScore: 1, awayScore: 2 }, // MEX 4-0 HON -> 1-2
    gcc4: { homeScore: 1, awayScore: 1 }, // SLV 0-0 CRC -> 1-1
    gcc5: { homeScore: 2, awayScore: 3 }, // CRC 6-4 MTQ -> 2-3
    gcd6: { homeScore: 2, awayScore: 2 }, // CAN 4-2 CUB -> 2-2
  },

  // ── PRO (2) ───────────────────────────────────────────────
  'pro-01-wc2022-four-unlocked': {
    pc4: { homeScore: 1, awayScore: 0 },
    pe3: { homeScore: 1, awayScore: 2 },
    pe4: { homeScore: 0, awayScore: 1 },
    pg6: { homeScore: 0, awayScore: 0 },
    ph5: { homeScore: 2, awayScore: 1 },
    ph6: { homeScore: 1, awayScore: 1 },
    ...wc2022KnockoutBrazilVsMoroccoSolution,
  },
  'pro-02-wc2018-russia-rewrite': {
    // Grup D: CRO #1, NGA #2, ARG #3, ISL #4
    p2d4: { homeScore: 3, awayScore: 0 }, // NGA 2-0 ISL -> 3-0
    p2d5: { homeScore: 2, awayScore: 1 }, // NGA 1-2 ARG -> 2-1
    // Grup F: GER #1 > MEX #2 > SWE #3 > KOR #4
    p2f1: { homeScore: 2, awayScore: 1 }, // GER 0-1 MEX -> 2-1
    p2f5: { homeScore: 0, awayScore: 1 }, // KOR 2-0 GER -> 0-1
    p2f6: { homeScore: 1, awayScore: 0 }, // MEX 0-3 SWE -> 1-0
    // Grup H: SEN #1 (7pts), JPN #2 (5pts), COL #3 (3pts), POL #4 (1pt)
    p2h5: { homeScore: 1, awayScore: 1 }, // JPN 0-1 POL -> 1-1
    p2h6: { homeScore: 1, awayScore: 0 }, // SEN 0-1 COL -> 1-0
    // Knockout PD 2018
    r16_1: { homeScore: 1, awayScore: 2 }, // URU vs POR -> POR
    r16_2: { homeScore: 2, awayScore: 0 }, // FRA vs NGA -> FRA
    r16_3: { homeScore: 2, awayScore: 0 }, // BRA vs MEX -> BRA
    r16_4: { homeScore: 2, awayScore: 0 }, // BEL vs JPN -> BEL
    r16_5: { homeScore: 2, awayScore: 0 }, // ESP vs RUS -> ESP
    r16_6: { homeScore: 1, awayScore: 1, penaltyWinnerId: 'CRO' }, // CRO vs DEN -> Pen CRO
    r16_7: { homeScore: 2, awayScore: 0 }, // GER vs SUI -> GER
    r16_8: { homeScore: 0, awayScore: 2 }, // SEN vs ENG -> ENG
    qf1: { homeScore: 1, awayScore: 1, penaltyWinnerId: 'POR' }, // POR vs FRA -> Pen POR
    qf2: { homeScore: 2, awayScore: 1 }, // BRA vs BEL -> BRA
    qf3: { homeScore: 1, awayScore: 1, penaltyWinnerId: 'CRO' }, // ESP vs CRO -> Pen CRO
    qf4: { homeScore: 2, awayScore: 1 }, // GER vs ENG -> GER (SF!)
    sf1: { homeScore: 0, awayScore: 2 }, // POR vs BRA -> BRA
    sf2: { homeScore: 1, awayScore: 1, penaltyWinnerId: 'CRO' }, // CRO vs GER -> Pen CRO
    final: { homeScore: 0, awayScore: 1 }, // BRA vs CRO -> CRO Juara Clean Sheet!
  },

  // ── EXPERT (2) ────────────────────────────────────────────
  'expert-01-wc2022-masterplan': {
    ea2: { homeScore: 1, awayScore: 1 },
    eb3: { homeScore: 1, awayScore: 0 },
    eb6: { homeScore: 1, awayScore: 1 },
    ec4: { homeScore: 1, awayScore: 0 },
    ed22: { homeScore: 1, awayScore: 0 },
    ee23: { homeScore: 1, awayScore: 2 },
    ee24: { homeScore: 0, awayScore: 1 },
    ef2: { homeScore: 1, awayScore: 1 },
    ef3: { homeScore: 1, awayScore: 1 },
    eg26: { homeScore: 0, awayScore: 0 },
    eh1: { homeScore: 2, awayScore: 2 },
    eh6: { homeScore: 0, awayScore: 0 },
    ...wc2022KnockoutBrazilVsMoroccoSolution,
    r16_8: { homeScore: 0, awayScore: 1 },
    qf4: { homeScore: 2, awayScore: 0 },
  },
  'expert-02-wc2018-total-chaos': {
    // Grup A: URU #1, EGY #2, RUS #3, KSA #4
    e2a3: { homeScore: 1, awayScore: 2 },
    e2a6: { homeScore: 1, awayScore: 2 },
    // Grup B: IRN #1, ESP #2, POR #3, MAR #4
    e2b5: { homeScore: 2, awayScore: 1 },
    // Grup C: FRA #1, PER #2, DEN #3, AUS #4
    e2c2: { homeScore: 1, awayScore: 0 },
    e2c5: { homeScore: 0, awayScore: 1 },
    // Grup D: CRO #1, ISL #2, NGA #3, ARG #4
    e2d1: { homeScore: 1, awayScore: 2 },
    e2d4: { homeScore: 0, awayScore: 1 },
    e2d5: { homeScore: 1, awayScore: 1 },
    // Grup E: BRA #1, SRB #2, SUI #3, CRC #4
    e2e4: { homeScore: 2, awayScore: 1 },
    // Grup F: MEX #1, KOR #2, GER #3, SWE #4
    e2f4: { homeScore: 3, awayScore: 0 },
    e2f6: { homeScore: 1, awayScore: 0 },
    // Grup G: BEL #1 > ENG #2 > TUN #3 > PAN #4
    e2g2: { homeScore: 1, awayScore: 1 },
    e2g4: { homeScore: 1, awayScore: 1 },
    e2g5: { homeScore: 1, awayScore: 0 },
    // Grup H: JPN #1 > SEN #2 > COL #3 > POL #4 (Reverse FIFA Order!)
    e2h3: { homeScore: 2, awayScore: 1 },
    e2h5: { homeScore: 1, awayScore: 1 },
    e2h6: { homeScore: 1, awayScore: 0 },
    // Knockout PD 2018
    r16_1: { homeScore: 1, awayScore: 1, penaltyWinnerId: 'URU' }, // URU (#14) upset ESP (#10)
    r16_2: { homeScore: 2, awayScore: 0 }, // FRA vs ISL -> FRA
    r16_3: { homeScore: 2, awayScore: 0 }, // BRA vs KOR -> BRA
    r16_4: { homeScore: 2, awayScore: 0 }, // BEL vs SEN -> BEL
    r16_5: { homeScore: 1, awayScore: 0 }, // IRN vs EGY -> IRN
    r16_6: { homeScore: 1, awayScore: 1, penaltyWinnerId: 'CRO' }, // CRO (#20) upset PER (#11)
    r16_7: { homeScore: 2, awayScore: 0 }, // MEX vs SRB -> MEX
    r16_8: { homeScore: 0, awayScore: 2 }, // JPN vs ENG -> ENG
    qf1: { homeScore: 1, awayScore: 1, penaltyWinnerId: 'URU' }, // URU vs FRA -> Pen URU (FRA out in QF!)
    qf2: { homeScore: 1, awayScore: 1, penaltyWinnerId: 'BEL' }, // BRA vs BEL -> Pen BEL
    qf3: { homeScore: 0, awayScore: 2 }, // IRN vs CRO -> CRO
    qf4: { homeScore: 0, awayScore: 2 }, // MEX vs ENG -> ENG
    sf1: { homeScore: 0, awayScore: 2 }, // URU vs BEL -> BEL (GD 2!)
    sf2: { homeScore: 0, awayScore: 2 }, // CRO vs ENG -> ENG
    final: { homeScore: 2, awayScore: 1 }, // BEL vs ENG -> BEL Juara!
  },

  // ── REALITY-CHANGER (1) ───────────────────────────────────
  'reality-changer-01-wc2022-apex': {
    rca2: { homeScore: 1, awayScore: 1 },
    rcb3: { homeScore: 1, awayScore: 0 },
    rcb6: { homeScore: 1, awayScore: 1 },
    rcc4: { homeScore: 1, awayScore: 0 },
    rcd2: { homeScore: 1, awayScore: 0 },
    rce3: { homeScore: 1, awayScore: 2 },
    rce4: { homeScore: 0, awayScore: 1 },
    rcf2: { homeScore: 1, awayScore: 1 },
    rcf3: { homeScore: 1, awayScore: 1 },
    rcg6: { homeScore: 0, awayScore: 0 },
    rch5: { homeScore: 2, awayScore: 1 },
    rch6: { homeScore: 1, awayScore: 1 },
    ...wc2022KnockoutBrazilVsMoroccoSolution,
  },
};

export function resolveScenarioScores(scenario: Scenario): Record<string, MatchScore> | null {
  const overrides = curatedOverridesByScenarioId[scenario.id];
  if (!overrides) return null;

  const resolved: Record<string, MatchScore> = {};
  for (const group of scenario.groups) {
    for (const match of group.matches) {
      resolved[match.id] = {
        homeScore: match.homeScore,
        awayScore: match.awayScore,
      };
    }
  }
  if (scenario.knockoutTemplate) {
    for (const koMatch of scenario.knockoutTemplate) {
      resolved[koMatch.id] = {
        homeScore: 0,
        awayScore: 0,
        penaltyWinnerId: null,
      };
    }
  }

  for (const [matchId, score] of Object.entries(overrides)) {
    resolved[matchId] = { ...score };
  }

  return resolved;
}
