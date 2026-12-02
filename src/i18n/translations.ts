import type { DifficultyMode, KnockoutRound, Scenario } from '../types';

export type Language = 'en' | 'id';
export type ThemeMode = 'dark' | 'light';

export const brandInfo = {
  name: 'Rescore',
  tagline: 'Rewrite the score, reshape the script',
};

export interface Translations {
  // Brand & Header
  genreBadge: string;
  heroSubtitlePrefix: string;
  heroSubtitleSuffix: string;
  howToPlay: string;
  tutorialCta: string;
  tutorialTitle: string;
  tutorialSubtitle: string;
  tutorialCompletedBadge: string;
  tutorialPlayNow: string;
  tutorialReplay: string;
  coinLabel: string;
  coinShort: string;
  filterAll: string;
  draftBadge: string;
  objectivesUnit: string;
  maxCostLabel: (max: number) => string;
  footerTieBreaker: string;
  toggleSoundOn: string;
  toggleSoundOff: string;
  toggleLightMode: string;
  toggleDarkMode: string;
  switchLanguageLabel: string;

  // TopBar & Gameplay
  backToScenarios: string;
  viewFullDescription: string;
  resolveButton: string;
  resolveTooltip: (price: number, coinName: string) => string;
  resolveInsufficientCoins: (price: number, coinName: string) => string;
  surrenderButton: string;
  surrenderTooltip: string;
  undoTooltip: string;
  redoTooltip: string;
  resetTooltip: string;
  resetDisabledAutoResolveTooltip: string;
  realityCostLabel: string;
  overBudgetLabel: (over: number) => string;
  starThresholdsTooltip: (s3: number, s2: number, s1: number) => string;
  allObjectivesButton: (passed: number, total: number) => string;
  tierTooltip: (tierLabel: string) => string;
  knockoutTab: string;
  groupPrefix: (groupId: string) => string;

  // Bottom CTA
  rewriteButton: string;
  viewSolutionButton: string;
  ctaReady: (stars: number) => string;
  ctaObjectivesProgress: (passed: number, total: number) => string;
  ctaOverBudget: (over: number) => string;
  ctaSurrenderedBanner: string;
  ctaHintDesktop: string;

  // Standings
  standingsHeading: (groupLabel: string) => string;
  lockedBadge: string;
  goalsCount: (count: number) => string;
  colTeam: string;
  colPlayed: string;
  colWon: string;
  colDrawn: string;
  colLost: string;
  colGd: string;
  colPts: string;
  zoneQualified: string;
  zonePlayoff: string;
  zoneEliminated: string;

  // MatchList & Knockout
  lockedGroupNotice: string;
  filterAllMatches: (count: number) => string;
  filterEditedMatches: (count: number) => string;
  noMatchesInFilter: string;
  matchdayLabel: (md: number) => string;
  resetMatchTooltip: string;
  costOriginal: string;
  costUpset: (cost: number) => string;
  costAnomaly: (cost: number) => string;
  costDraw: (cost: number) => string;
  costEdit: (cost: number) => string;
  costPenalty: (cost: number) => string;
  costZero: string;
  waitingTeam: string;
  penaltyLabel: string;
  allRounds: string;
  championLabel: string;
  matchesCount: (count: number) => string;
  roundTitles: Record<KnockoutRound, string>;

  // Tutorial Coach
  tutorialStep1: string;
  tutorialStep2: string;
  tutorialStep3: string;
  tutorialStepDone: string;

  // Surrender Modal
  surrenderModalTitle: string;
  surrenderModalDesc: string;
  surrenderModalWarning: string;
  surrenderCancel: string;
  surrenderConfirm: string;

  // Result Modal & Share
  resultBannerSuccess: string;
  resultBannerSurrendered: string;
  ratingLabels: Record<0 | 1 | 2 | 3, string>;
  surrenderedSubtitle: string;
  newRecordBadge: string;
  coinsEarnedBadge: (coins: number) => string;
  noCoinsSurrendered: string;
  threeStarHint: (threshold: number) => string;
  tabFinalStandings: string;
  tabMatchdayResults: string;
  tabKnockout: string;
  originalScoreTag: (home: number, away: number) => string;
  colWdlCompact: string;
  shareButton: string;
  copiedButton: string;
  nextScenarioPrefix: string;
  optimizeAgain: string;
  tryWithoutSurrender: string;
  scenarioListButton: string;
  shareFooterText: string;

  // How To Play Modal
  htpTitle: string;
  htpSubtitle: string;
  htpStep1Title: string;
  htpStep1Body: string;
  htpStep2Title: string;
  htpStep2Body: string;
  htpStep3Title: string;
  htpStep3Body: string;
  htpStep4Title: string;
  htpStep4Body: string;
  htpPlayTutorial: string;
  htpClose: string;

  // Difficulty summaries
  difficultySummaries: Record<DifficultyMode, string>;
}

const idTranslations: Translations = {
  genreBadge: 'Strategi Sepak Bola · Puzzle Logika',
  heroSubtitlePrefix:
    'Rewrite the score, reshape the script — ubah skor pertandingan asli untuk mewujudkan skenario sepak bola paling liar tanpa membuat',
  heroSubtitleSuffix: 'jebol.',
  howToPlay: 'Cara Main',
  tutorialCta: 'Tutorial',
  tutorialTitle: 'Baru di Rescore? Coba Tutorial 1 Menit',
  tutorialSubtitle:
    'Ubah 1 pertandingan Grup E PD 2022 untuk memahami Reality Cost, Objektif, dan tombol Rewrite (+15 Koin).',
  tutorialCompletedBadge: 'Selesai',
  tutorialPlayNow: 'Mulai Tutorial',
  tutorialReplay: 'Main Ulang',
  coinLabel: 'Koin Rescore',
  coinShort: 'Koin',
  filterAll: 'Semua',
  draftBadge: 'Berjalan',
  objectivesUnit: 'Syarat',
  maxCostLabel: max => `Maks ${max} Cost`,
  footerTieBreaker:
    'Tie-breaker standar FIFA: Poin → Selisih Gol → Gol Masuk → Head-to-Head → Ranking FIFA',
  toggleSoundOn: 'Nyalakan suara',
  toggleSoundOff: 'Matikan suara',
  toggleLightMode: 'Beralih ke Light Mode',
  toggleDarkMode: 'Beralih ke Dark Mode',
  switchLanguageLabel: 'Ganti bahasa ke English',

  backToScenarios: 'Kembali ke daftar skenario',
  viewFullDescription: 'Lihat deskripsi lengkap skenario',
  resolveButton: 'Resolve',
  resolveTooltip: (price, coinName) =>
    `Auto-Resolve solusi 3★ (${price} ${coinName})`,
  resolveInsufficientCoins: (price, coinName) =>
    `Butuh ${price} ${coinName} untuk Auto-Resolve (dapatkan koin dari progres level!)`,
  surrenderButton: 'Menyerah',
  surrenderTooltip: 'Reveal kunci jawaban secara gratis (tanpa koin & tanpa bintang)',
  undoTooltip: 'Undo (Ctrl+Z)',
  redoTooltip: 'Redo (Ctrl+Y)',
  resetTooltip: 'Reset ke skor asli',
  resetDisabledAutoResolveTooltip: 'Reset skor dinonaktifkan setelah Auto-Resolve',
  realityCostLabel: 'Reality Cost',
  overBudgetLabel: over => `OVER BUDGET (+${over})`,
  starThresholdsTooltip: (s3, s2, s1) =>
    `Ambang Bintang — 3★: ≤ ${s3} Cost · 2★: ≤ ${s2} Cost · 1★: ≤ ${s1} Cost`,
  allObjectivesButton: (passed, total) => `Semua Syarat (${passed}/${total})`,
  tierTooltip: tierLabel => `Tier ${tierLabel}`,
  knockoutTab: 'Knockout',
  groupPrefix: groupId => `Grup ${groupId}`,

  rewriteButton: 'Rewrite',
  viewSolutionButton: 'Lihat Ringkasan',
  ctaReady: stars => `Siap Rewrite · Proyeksi ${stars}★`,
  ctaObjectivesProgress: (passed, total) => `${passed}/${total} syarat terpenuhi`,
  ctaOverBudget: over => `Over-budget +${over} Cost`,
  ctaSurrenderedBanner: 'Mode Menyerah aktif · Kunci jawaban ditampilkan (0 Koin)',
  ctaHintDesktop: 'Skor awal mengikuti hasil asli · Tekan - / + untuk mengatur skor',

  standingsHeading: groupLabel => `Klasemen · ${groupLabel}`,
  lockedBadge: 'Terkunci',
  goalsCount: count => `${count} Gol`,
  colTeam: 'Tim',
  colPlayed: 'P',
  colWon: 'W',
  colDrawn: 'D',
  colLost: 'L',
  colGd: 'GD',
  colPts: 'Pts',
  zoneQualified: 'Lolos',
  zonePlayoff: 'Playoff',
  zoneEliminated: 'Gugur',

  lockedGroupNotice:
    'Grup ini terkunci pada hasil asli turnamen — klasemennya tetap menentukan bagan babak gugur.',
  filterAllMatches: count => `Semua (${count})`,
  filterEditedMatches: count => `Diubah (${count})`,
  noMatchesInFilter: 'Belum ada pertandingan yang diubah pada filter ini.',
  matchdayLabel: md => `Matchday ${md}`,
  resetMatchTooltip: 'Kembalikan ke skor asli (0 Cost)',
  costOriginal: 'Asli · 0',
  costUpset: cost => `+${cost} UPSET`,
  costAnomaly: cost => `+${cost} EKSTREM`,
  costDraw: cost => `+${cost} SERI`,
  costEdit: cost => `+${cost} UBAH`,
  costPenalty: cost => `+${cost} PEN`,
  costZero: '0 Cost',
  waitingTeam: 'Menunggu',
  penaltyLabel: 'Penalti:',
  allRounds: 'Semua Babak',
  championLabel: 'Juara:',
  matchesCount: count => `${count} Laga`,
  roundTitles: {
    R16: '16 Besar',
    QF: 'Perempat Final',
    SF: 'Semi Final',
    FINAL: 'Final',
  },

  tutorialStep1:
    'Langkah 1/3: Cari laga MD3 JPN vs ESP (asli 2-1) di bawah, lalu kurangi skor JPN dengan tombol − agar menjadi 1-1.',
  tutorialStep2:
    'Langkah 2/3: Keren! Lihat tabel Klasemen dan syarat hijau — sekarang cek Reality Cost kamu agar tetap rendah untuk meraih 3★.',
  tutorialStep3:
    'Langkah 3/3: Semua syarat hijau & masih di dalam budget! Klik tombol "Rewrite" di pojok kanan bawah untuk menamatkan tutorial.',
  tutorialStepDone:
    'Tips: Coba ubah JPN vs ESP menjadi 1-1 untuk Reality Cost paling hemat (3★), lalu klik Rewrite!',

  surrenderModalTitle: 'Menyerah & Lihat Kunci Jawaban?',
  surrenderModalDesc:
    'Kunci jawaban optimal akan langsung diterapkan ke seluruh pertandingan agar kamu bisa mempelajari polanya.',
  surrenderModalWarning:
    'Sesi ini tidak akan memberikan Koin Rescore maupun bintang progres. Kamu tetap bisa klik Reset untuk mencoba sendiri nanti.',
  surrenderCancel: 'Lanjut Berpikir',
  surrenderConfirm: 'Ya, Reveal Jawaban',

  resultBannerSuccess: 'Skrip Berhasil Di-Rewrite!',
  resultBannerSurrendered: 'Kunci Jawaban Terbuka (Menyerah)',
  ratingLabels: {
    0: 'Belum Lolos',
    1: 'Tercapai Tipis',
    2: 'Strategi Solid',
    3: 'Sutradara Skrip Sempurna',
  },
  surrenderedSubtitle: 'Mode Menyerah · Tanpa hadiah koin & progres bintang',
  newRecordBadge: 'REKOR',
  coinsEarnedBadge: coins => `+${coins} Koin`,
  noCoinsSurrendered: '0 Koin (Menyerah)',
  threeStarHint: threshold => `3★ pada ≤ ${threshold} Cost`,
  tabFinalStandings: 'Klasemen Akhir',
  tabMatchdayResults: 'Hasil Matchday',
  tabKnockout: 'Knockout',
  originalScoreTag: (home, away) => `asli ${home}-${away}`,
  colWdlCompact: 'W-D-L',
  shareButton: 'Bagikan Hasil',
  copiedButton: 'Tersalin!',
  nextScenarioPrefix: 'Lanjut:',
  optimizeAgain: 'Optimasi Lagi',
  tryWithoutSurrender: 'Coba Sendiri (Reset)',
  scenarioListButton: 'Daftar Skenario',
  shareFooterText: 'Bisa lebih hemat Reality Cost dariku?',

  htpTitle: 'Cara Bermain Rescore',
  htpSubtitle: 'Rewrite the score, reshape the script',
  htpStep1Title: '1. Mulai dari Skor Asli',
  htpStep1Body:
    'Setiap skenario dimulai dari hasil nyata turnamen (0 Cost). Gunakan tombol − dan + untuk mengubah skor pertandingan hingga semua Objektif bercentang hijau.',
  htpStep2Title: '2. Kelola Reality Cost',
  htpStep2Body:
    'Makin jauh skor diubah dari hasil asli dan makin besar upset peringkat FIFA, makin tinggi Reality Cost. Jaga agar tidak melebihi Max Budget dan kejar 3★ dengan perubahan paling efisien.',
  htpStep3Title: '3. Koin Progres, Auto-Resolve & Menyerah',
  htpStep3Body:
    'Setiap peningkatan bintang pada level memberi hadiah Koin Rescore (sekali per tingkat bintang). Koin dapat dipakai untuk Auto-Resolve, atau klik Menyerah secara gratis untuk melihat kunci jawaban tanpa hadiah koin/bintang.',
  htpStep4Title: '4. Aturan Tie-Breaker FIFA',
  htpStep4Body:
    'Jika poin sama, klasemen ditentukan berurutan oleh: Selisih Gol (GD) → Gol Masuk (GF) → Head-to-Head → Ranking FIFA. Gunakan Undo (Ctrl+Z) kapan saja.',
  htpPlayTutorial: 'Mainkan Tutorial (1 Menit)',
  htpClose: 'Mengerti, Ayo Main!',

  difficultySummaries: {
    BEGINNER: '1 Grup · Tantangan Dasar',
    ROOKIE: '1–2 Grup · Duel & Margin Gol',
    SKILLED: '2–4 Grup · Multi-Grup Satu Budget',
    PRO: 'Full Turnamen (3–5 Grup Aktif + Terkunci) + KO',
    EXPERT: 'Full Turnamen (8 Grup Aktif) + KO',
    REALITY_CHANGER: 'Full Turnamen · 54 Syarat Ekstrem',
  },
};

const enTranslations: Translations = {
  genreBadge: 'Football Strategy · Logic Puzzle',
  heroSubtitlePrefix:
    'Rewrite the score, reshape the script — edit real-life match scores to pull off wild football scenarios without blowing your',
  heroSubtitleSuffix: '.',
  howToPlay: 'How to Play',
  tutorialCta: 'Tutorial',
  tutorialTitle: 'New to Rescore? Try the 1-Minute Tutorial',
  tutorialSubtitle:
    'Edit 1 World Cup 2022 Group E match to learn Reality Cost, Objectives, and Rewrite (+15 Coins).',
  tutorialCompletedBadge: 'Completed',
  tutorialPlayNow: 'Start Tutorial',
  tutorialReplay: 'Replay',
  coinLabel: 'Rescore Coins',
  coinShort: 'Coins',
  filterAll: 'All',
  draftBadge: 'In Progress',
  objectivesUnit: 'Objectives',
  maxCostLabel: max => `Max ${max} Cost`,
  footerTieBreaker:
    'Official FIFA tie-breakers: Points → Goal Diff → Goals For → Head-to-Head → FIFA Rank',
  toggleSoundOn: 'Unmute audio',
  toggleSoundOff: 'Mute audio',
  toggleLightMode: 'Switch to Light Mode',
  toggleDarkMode: 'Switch to Dark Mode',
  switchLanguageLabel: 'Switch language to Bahasa Indonesia',

  backToScenarios: 'Back to scenario list',
  viewFullDescription: 'View full scenario description',
  resolveButton: 'Resolve',
  resolveTooltip: (price, coinName) =>
    `Auto-Resolve 3★ solution (${price} ${coinName})`,
  resolveInsufficientCoins: (price, coinName) =>
    `Requires ${price} ${coinName} for Auto-Resolve (earn coins by completing levels!)`,
  surrenderButton: 'Surrender',
  surrenderTooltip: 'Reveal the solution for free (no coins & no stars awarded)',
  undoTooltip: 'Undo (Ctrl+Z)',
  redoTooltip: 'Redo (Ctrl+Y)',
  resetTooltip: 'Reset to real-life scores',
  resetDisabledAutoResolveTooltip: 'Score reset is disabled after Auto-Resolve',
  realityCostLabel: 'Reality Cost',
  overBudgetLabel: over => `OVER BUDGET (+${over})`,
  starThresholdsTooltip: (s3, s2, s1) =>
    `Star Thresholds — 3★: ≤ ${s3} Cost · 2★: ≤ ${s2} Cost · 1★: ≤ ${s1} Cost`,
  allObjectivesButton: (passed, total) => `All Objectives (${passed}/${total})`,
  tierTooltip: tierLabel => `${tierLabel} Tier`,
  knockoutTab: 'Knockout',
  groupPrefix: groupId => `Group ${groupId}`,

  rewriteButton: 'Rewrite',
  viewSolutionButton: 'View Summary',
  ctaReady: stars => `Ready to Rewrite · Projected ${stars}★`,
  ctaObjectivesProgress: (passed, total) => `${passed}/${total} objectives met`,
  ctaOverBudget: over => `Over budget by +${over} Cost`,
  ctaSurrenderedBanner: 'Surrender mode active · Solution revealed (0 Coins)',
  ctaHintDesktop: 'Starts from real-life scores · Tap − / + to rewrite history',

  standingsHeading: groupLabel => `Standings · ${groupLabel}`,
  lockedBadge: 'Locked',
  goalsCount: count => `${count} Goals`,
  colTeam: 'Team',
  colPlayed: 'P',
  colWon: 'W',
  colDrawn: 'D',
  colLost: 'L',
  colGd: 'GD',
  colPts: 'Pts',
  zoneQualified: 'Qualified',
  zonePlayoff: 'Playoff',
  zoneEliminated: 'Eliminated',

  lockedGroupNotice:
    'This group is locked to real-life tournament scores — its standings still feed the knockout bracket.',
  filterAllMatches: count => `All (${count})`,
  filterEditedMatches: count => `Edited (${count})`,
  noMatchesInFilter: 'No edited matches in this filter yet.',
  matchdayLabel: md => `Matchday ${md}`,
  resetMatchTooltip: 'Restore real-life score (0 Cost)',
  costOriginal: 'Real · 0',
  costUpset: cost => `+${cost} UPSET`,
  costAnomaly: cost => `+${cost} EXTREME`,
  costDraw: cost => `+${cost} DRAW`,
  costEdit: cost => `+${cost} EDIT`,
  costPenalty: cost => `+${cost} PEN`,
  costZero: '0 Cost',
  waitingTeam: 'TBD',
  penaltyLabel: 'Penalties:',
  allRounds: 'All Rounds',
  championLabel: 'Champion:',
  matchesCount: count => `${count} Matches`,
  roundTitles: {
    R16: 'Round of 16',
    QF: 'Quarter-Finals',
    SF: 'Semi-Finals',
    FINAL: 'Final',
  },

  tutorialStep1:
    'Step 1/3: Find MD3 JPN vs ESP (real score 2-1) below, then tap − on JPN to change it to 1-1.',
  tutorialStep2:
    'Step 2/3: Nice! Watch the live Standings and green objectives — keep Reality Cost low to lock in 3★.',
  tutorialStep3:
    'Step 3/3: All objectives met within budget! Hit the "Rewrite" button at the bottom-right to finish.',
  tutorialStepDone:
    'Tip: Try setting JPN vs ESP to 1-1 for the lowest Reality Cost (3★), then press Rewrite!',

  surrenderModalTitle: 'Surrender & Reveal Solution?',
  surrenderModalDesc:
    'The optimal solution will be applied to all matches so you can inspect how the puzzle is solved.',
  surrenderModalWarning:
    'This run will grant 0 Rescore Coins and will not save star progress. You can always hit Reset to try on your own later.',
  surrenderCancel: 'Keep Trying',
  surrenderConfirm: 'Yes, Reveal Solution',

  resultBannerSuccess: 'Script Rewritten!',
  resultBannerSurrendered: 'Solution Revealed (Surrender)',
  ratingLabels: {
    0: 'Not Cleared',
    1: 'Barely Pulled It Off',
    2: 'Solid Rewrite',
    3: 'Master Scriptwriter',
  },
  surrenderedSubtitle: 'Surrender Mode · No coins or star progress awarded',
  newRecordBadge: 'BEST',
  coinsEarnedBadge: coins => `+${coins} Coins`,
  noCoinsSurrendered: '0 Coins (Surrender)',
  threeStarHint: threshold => `3★ at ≤ ${threshold} Cost`,
  tabFinalStandings: 'Final Standings',
  tabMatchdayResults: 'Matchday Results',
  tabKnockout: 'Knockout',
  originalScoreTag: (home, away) => `real ${home}-${away}`,
  colWdlCompact: 'W-D-L',
  shareButton: 'Share Result',
  copiedButton: 'Copied!',
  nextScenarioPrefix: 'Next:',
  optimizeAgain: 'Optimize Again',
  tryWithoutSurrender: 'Try Solo (Reset)',
  scenarioListButton: 'All Scenarios',
  shareFooterText: 'Can you beat my Reality Cost?',

  htpTitle: 'How to Play Rescore',
  htpSubtitle: 'Rewrite the score, reshape the script',
  htpStep1Title: '1. Start From Real-Life Scores',
  htpStep1Body:
    'Every scenario begins with actual historical results (0 Cost). Use − and + to edit match scores until every Objective turns green.',
  htpStep2Title: '2. Manage Reality Cost',
  htpStep2Body:
    'Bigger score swings and FIFA-rank upsets cost more. Stay under the Max Budget and aim for 3★ with the cleanest, lowest-cost script.',
  htpStep3Title: '3. Progress Coins, Auto-Resolve & Surrender',
  htpStep3Body:
    'Earn Rescore Coins every time you clear a level or upgrade your star rating. Spend coins on Auto-Resolve, or Surrender for free to reveal the answer (0 coins & no star progress).',
  htpStep4Title: '4. Official FIFA Tie-Breakers',
  htpStep4Body:
    'Tied points break in order: Goal Difference (GD) → Goals For (GF) → Head-to-Head → FIFA Rank. Use Undo (Ctrl+Z) anytime.',
  htpPlayTutorial: 'Play 1-Minute Tutorial',
  htpClose: 'Got It, Let’s Play!',

  difficultySummaries: {
    BEGINNER: '1 Group · Core Objectives',
    ROOKIE: '1–2 Groups · Matchups & Margins',
    SKILLED: '2–4 Groups · Shared Budget',
    PRO: 'Full Tournament (3–5 Playable Groups + Locked) + KO',
    EXPERT: 'Full Tournament (All 8 Groups Playable) + KO',
    REALITY_CHANGER: 'Full Tournament · 54 Extreme Objectives',
  },
};

export const translationsByLang: Record<Language, Translations> = {
  id: idTranslations,
  en: enTranslations,
};

export interface ScenarioLocalizedText {
  title: string;
  description: string;
  groupLabels?: Record<string, string>;
}

const scenarioEnMap: Record<string, ScenarioLocalizedText> = {
  'tutorial-00-basics': {
    title: 'Tutorial: Your First Rewrite',
    description:
      'Learn Rescore in 1 minute! Five WC 2022 Group E matches are locked — edit the final match (JPN vs ESP) so Spain tops the group and Germany finishes top 2 with minimal Reality Cost.',
    groupLabels: { E: 'Group E (Tutorial)' },
  },
  'beginner-01-garuda-group-c': {
    title: 'Miracle of Group C',
    description:
      'WC 2026 Asian Qualifiers Round 3 (6 teams, 30 home-and-away matches). Starts from real standings (JPN 23, AUS 19, KSA 13, IDN 12) — rewrite key results so Indonesia finishes top 2 directly!',
    groupLabels: { C: 'Group C (AFC R3)' },
  },
  'beginner-02-cameroon-fortress': {
    title: 'The Unbreakable Fortress',
    description:
      'WC 2022 Group G. Turn Cameroon into a defensive wall — concede at most 2 goals across the group and qualify for the Round of 16.',
    groupLabels: { G: 'Group G' },
  },
  'beginner-03-group-e-redemption': {
    title: 'Group E Redemption',
    description:
      'WC 2022 Group E. Prevent Spain’s stumble while keeping Japan in the top two, and keep Spain’s goals-against under control.',
    groupLabels: { E: 'Group E' },
  },
  'beginner-04-euro2024-albania-shock': {
    title: 'Euro 2024 Group of Death',
    description:
      'Euro 2024 Group B (Spain, Italy, Croatia, Albania). Rewrite history so Albania shocks Europe by finishing 2nd with an exact 0 goal difference while limiting Italy’s attack.',
    groupLabels: { B: 'Group B (Euro 2024)' },
  },
  'rookie-01-perfect-balance': {
    title: 'Perfect Balance',
    description:
      'WC 2022 Group D. Send Denmark through while keeping Tunisia competitive and locking in a tight goal margin on a key clash.',
    groupLabels: { D: 'Group D' },
  },
  'rookie-02-dual-front': {
    title: 'Two Fronts, One Budget',
    description:
      'WC 2022 Groups A & B. Juggle two groups at once with a shared Reality Cost budget — rewrite both group standings and specific head-to-head margins.',
    groupLabels: { A: 'Group A', B: 'Group B' },
  },
  'rookie-03-afc2023-garuda-rise': {
    title: '2023 Asian Cup Drama',
    description:
      'AFC Asian Cup 2023 Group D (Japan, Iraq, Indonesia, Vietnam). Lift Indonesia to 2nd place unbeaten while beating higher-ranked rivals in a dramatic group campaign.',
    groupLabels: { D: 'Group D (AFC 2023)' },
  },
  'rookie-04-copa2024-panama-jamaica': {
    title: 'Copa America 2024 Shake-Up',
    description:
      'Copa America 2024 Groups B & C. Push CONCACAF underdogs Jamaica and Panama through against South American giants on a shared budget.',
    groupLabels: { B: 'Group B (Copa 2024)', C: 'Group C (Copa 2024)' },
  },
  'skilled-01-underdog-wave': {
    title: 'Underdog Wave',
    description:
      'WC 2022 Groups C, F & H. Orchestrate three simultaneous underdog runs across three groups under a single shared Reality Cost budget.',
    groupLabels: { C: 'Group C', F: 'Group F', H: 'Group H' },
  },
  'skilled-02-afcon2023-giant-killers': {
    title: 'African Giant Killers',
    description:
      'AFCON 2023 Groups A & B. Rewrite Ivory Coast and Egypt’s struggles so Equatorial Guinea and Cape Verde dominate their groups with wild goal-scoring clashes.',
    groupLabels: { A: 'Group A (AFCON 2023)', B: 'Group B (AFCON 2023)' },
  },
  'skilled-03-concacaf2023-gold-rush': {
    title: 'CONCACAF 2023 Gold Rush',
    description:
      'CONCACAF Gold Cup 2023 (Groups A–D). Control all four groups at once — topple the USA and Mexico while lifting Caribbean and Central American underdogs.',
    groupLabels: {
      A: 'Group A',
      B: 'Group B',
      C: 'Group C',
      D: 'Group D',
    },
  },
  'pro-01-wc2022-four-unlocked': {
    title: 'WC 2022: Four Open Fronts',
    description:
      'Full World Cup 2022! Groups A, B, D & F are locked to real results while you rewrite Groups C, E, G & H and guide the 15-match Knockout bracket to a historic finale.',
  },
  'pro-02-wc2018-russia-rewrite': {
    title: 'WC 2018: Breaking the Curse',
    description:
      'Full World Cup 2018 Russia! Five groups are locked to history — rewrite Groups D, F & H (break Germany’s champions curse!) and steer the Knockout bracket.',
  },
  'expert-01-wc2022-masterplan': {
    title: 'WC 2022: Full Masterplan',
    description:
      'Full World Cup 2022 with all 8 groups unlocked plus the 15-match Knockout stage (36 total objectives). Juggle standings, upsets, and FIFA-rank twists across the entire tournament.',
  },
  'expert-02-wc2018-total-chaos': {
    title: 'WC 2018: Russian Anomaly',
    description:
      'Full World Cup 2018 Russia with all 8 groups & Knockout unlocked (37 objectives). Master FIFA rank parity, confederation rules, and knockout upsets all the way to Belgium’s coronation.',
  },
  'reality-changer-01-wc2022-apex': {
    title: 'WC 2022: Architect of Reality',
    description:
      'The ultimate test — all 8 World Cup 2022 groups plus Knockout with 54 simultaneous objectives. Rewrite football history on a razor-thin budget.',
  },
};

export function getScenarioLocalizedText(
  scenario: Scenario,
  lang: Language,
): { title: string; description: string } {
  if (lang === 'en' && scenarioEnMap[scenario.id]) {
    return {
      title: scenarioEnMap[scenario.id].title,
      description: scenarioEnMap[scenario.id].description,
    };
  }
  return {
    title: scenario.title,
    description: scenario.description,
  };
}

export function getGroupLocalizedLabel(
  scenario: Scenario,
  groupId: string,
  fallbackLabel: string | undefined,
  lang: Language,
): string {
  if (lang === 'en') {
    const custom = scenarioEnMap[scenario.id]?.groupLabels?.[groupId];
    if (custom) return custom;
    if (fallbackLabel) {
      return fallbackLabel.replace(/^Grup\b/i, 'Group');
    }
    return `Group ${groupId}`;
  }
  return fallbackLabel ?? `Grup ${groupId}`;
}

export function getTranslations(lang: Language): Translations {
  return translationsByLang[lang];
}
