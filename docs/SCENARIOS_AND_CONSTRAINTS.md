# Katalog Skenario & Constraint — Rescore

> **Rewrite the score, reshape the script**

Dokumen ini merangkum seluruh **6 tingkat kesulitan**, **kamus lengkap 54+ tipe *constraint***, **katalog 61 tim nasional**, **1 level tutorial interaktif**, serta **seluruh 16 level skenario kampanye terimplementasi** (4 Beginner, 4 Rookie, 3 Skilled, 2 Pro, 2 Expert, 1 Reality-Changer) beserta *budget cap* hasil kalibrasi *Auto-Resolver*.

---

## 1. Tingkat Kesulitan & Pool Constraint

| Kesulitan | Tipe Turnamen | Pool Grup (`G`) | Pool Knockout (`KO`) | Jumlah |
| :--- | :--- | :--- | :--- | :---: |
| **Beginner** | 1 Grup | `1G+2B`, `1G+3B` | — | **4** |
| **Rookie** | 1–2 Grup | `1G+2B+1I`, `1G+3B+1I`, `2G+1B+1I`, `2G+2B+1I` | — | **4** |
| **Skilled** | 2–4 Grup | `2G+2B+2I`, `2G+3B+2I`, `3G+2B+1I`, `3G+2B+2I`, `4G+2B+1I` | — | **3** |
| **Pro** | Full 8 Grup (**3–5 Grup Aktif**, sisanya `isLocked: true`) + KO | `3G+2B+2I+1A`, `3G+3B+2I`, `4G+2B+2I`, `4G+3B+2I`, `4G+2B+1I+1A`, `5G+2B+2I`, `5G+2B+1I+1A` | `3B+1I`, `2B+2I`, `2B+1I+1A` | **2** |
| **Expert** | Full 8 Grup (Semua Aktif) + KO | `8G` × (`2B+1I+1A`, `1B+2I+1A`, `2B+2I+1A`, `3B+2I+1A`, `1B+3I+1A`) | `3B+1I`, `2B+1I+1A`, `2B+2I+1A` | **2** |
| **Reality-Changer** | Full 8 Grup (Semua Aktif) + KO | `8G` × (`1B+3I+2A`) | `1B+3I+2A` | **1** |

---

## 2. Daftar 16 Skenario Terimplementasi & Kalibrasi Cap

| # | ID & Judul | Kesulitan | Turnamen | Resep | Cap (`3★ / 2★ / 1★`) |
| :---: | :--- | :--- | :--- | :--- | :---: |
| 1 | `beginner-01-garuda-group-c` — **Keajaiban Grup C** | Beginner | Kualifikasi PD 2026 (6 tim, 30 laga) | `1G+2B` | `105 / 145 / 190` |
| 2 | `beginner-02-cameroon-fortress` — **Benteng Tanpa Cela** | Beginner | PD 2022 Grup G | `1G+2B` | `48 / 72 / 100` |
| 3 | `beginner-03-group-e-redemption` — **Kebangkitan Grup E** | Beginner | PD 2022 Grup E | `1G+3B` | `28 / 50 / 75` |
| 4 | `beginner-04-euro2024-albania-shock` — **Neraka Grup B Euro 2024** | Beginner | Euro 2024 Grup B | `1G+3B` | `58 / 82 / 110` |
| 5 | `rookie-01-perfect-balance` — **Keseimbangan Sempurna** | Rookie | PD 2022 Grup D | `1G+2B+1I` | `26 / 48 / 75` |
| 6 | `rookie-02-dual-front` — **Dua Front, Satu Budget** | Rookie | PD 2022 Grup A & B | `2G+2B+1I` | `55 / 85 / 120` |
| 7 | `rookie-03-afc2023-garuda-rise` — **Drama Piala Asia 2023** | Rookie | AFC Asian Cup 2023 Grup D | `1G+3B+1I` | `165 / 208 / 250` |
| 8 | `rookie-04-copa2024-panama-jamaica` — **Gejolak Copa America 2024** | Rookie | Copa America 2024 Grup B & C | `2G+1B+1I` | `105 / 140 / 175` |
| 9 | `skilled-01-underdog-wave` — **Gelombang Kuda Hitam** | Skilled | PD 2022 Grup C, F, H | `3G+2B+1I` | `98 / 145 / 190` |
| 10 | `skilled-02-afcon2023-giant-killers` — **Pembunuh Raksasa Afrika** | Skilled | AFCON 2023 Grup A & B | `2G+2B+2I` | `168 / 215 / 265` |
| 11 | `skilled-03-concacaf2023-gold-rush` — **Demam Emas CONCACAF 2023** | Skilled | CONCACAF Gold Cup 2023 (A–D) | `4G+2B+1I` | `252 / 315 / 380` |
| 12 | `pro-01-wc2022-four-unlocked` — **PD 2022: Empat Grup Terbuka** | Pro | Full PD 2022 (4G aktif + 4G *locked* + KO) | `4G+2B+1I+1A` · KO `2B+1I+1A` | `120 / 180 / 240` |
| 13 | `pro-02-wc2018-russia-rewrite` — **PD 2018: Melawan Kutukan Juara** | Pro | Full PD 2018 (3G aktif + 5G *locked* + KO) | `3G+2B+2I+1A` · KO `2B+2I` | `195 / 250 / 310` |
| 14 | `expert-01-wc2022-masterplan` — **PD 2022: Masterplan Penuh** | Expert | Full PD 2022 (8G aktif + KO, 36 syarat) | `8G+2B+1I+1A` · KO `2B+1I+1A` | `168 / 235 / 300` |
| 15 | `expert-02-wc2018-total-chaos` — **PD 2018: Anomali Rusia** | Expert | Full PD 2018 (8G aktif + KO, 37 syarat) | `8G+1B+2I+1A` · KO `2B+2I+1A` | `315 / 390 / 460` |
| 16 | `reality-changer-01-wc2022-apex` — **PD 2022: Sutradara Semesta** | Reality-Changer | Full PD 2022 (8G aktif + KO, 54 syarat) | `8G+1B+3I+2A` · KO `1B+3I+2A` | `170 / 245 / 320` |

---

## 3. Kamus Tipe Constraint Terimplementasi (`ObjectiveType`)

- **Basic (`22` tipe):** `TEAM_RANK_AT_LEAST`, `TEAM_EXACT_RANK`, `TEAM_EXACT_POINTS`, `TEAM_MIN_POINTS`, `TEAM_MAX_GOALS_FOR`, `TEAM_MIN_GOALS_FOR`, `TEAM_MAX_GOALS_AGAINST`, `TEAM_CLEAN_SHEET_ALL`, `TEAMS_EQUAL_GOALS_AGAINST`, `TEAM_MIN_WINS`, `TEAM_MIN_DRAWS`, `TEAM_UNBEATEN`, `TEAM_EXACT_GOAL_DIFF`, `GROUP_MAX_GOALS`, `GROUP_MIN_GOALS`, `GROUP_MAX_DRAWS`, `GROUP_MIN_DRAWS`, `GROUP_NO_ZERO_POINTS`, `GROUP_ALL_TIED_POINTS`, `KNOCKOUT_TEAM_REACHES`, `KNOCKOUT_TEAM_ELIMINATED_IN`, `KNOCKOUT_CHAMPION`.
- **Intermediate (`16` tipe):** `MATCH_RESULT_VS_TEAM`, `MATCH_GOAL_DIFFERENCE`, `MATCH_EXACT_SCORE`, `BOTH_TEAMS_SCORE_IN_MATCH`, `MATCH_MIN_TOTAL_GOALS`, `TEAM_POINTS_DIFF_VS_TEAM`, `TEAM_UNBEATEN_VS_HIGHER_RANK`, `TEAM_BEAT_GROUP_WINNER`, `GROUP_TOP_TWO_TIED_POINTS`, `NO_GOALLESS_DRAW`, `KNOCKOUT_MATCHUP`, `KNOCKOUT_MATCH_MIN_GOAL_DIFF`, `KNOCKOUT_PENALTY_REQUIRED`, `KNOCKOUT_NO_PENALTIES_IN_ROUND`, `KNOCKOUT_CLEAN_SHEET_WINNER`, `KNOCKOUT_ROUND_MIN_GOALS`.
- **Advanced (`21` tipe):** `LOWEST_FIFA_RANK_GROUP_WINNER`, `LOWEST_FIFA_RANK_NOT_LAST`, `HIGHEST_FIFA_RANK_ELIMINATED`, `GROUP_EXACT_FIFA_ORDER`, `GROUP_REVERSE_FIFA_ORDER`, `ODD_FIFA_RANK_IN_EVEN_POSITION`, `EVEN_FIFA_RANK_IN_ODD_POSITION`, `FIFA_RANK_PARITY_MATCHES_POSITION`, `FIFA_RANK_PARITY_OPPOSITE_POSITION`, `TOP_TWO_SAME_RANK_PARITY`, `TOP_TWO_COMBINED_RANK_MIN`, `CONFEDERATION_GROUP_QUALIFIES`, `CONFEDERATION_TOP_GROUP`, `CONFEDERATION_MAX_ROUND`, `CONFEDERATION_MATCHUP_IN_ROUND`, `KNOCKOUT_FINAL_CONFEDERATION_EXCLUDE`, `KNOCKOUT_MIN_CONFEDERATION_IN_ROUND`, `KNOCKOUT_REMATCH_FROM_GROUP`, `KNOCKOUT_UNDERDOG_UPSETS_MIN`, `KNOCKOUT_RUNNER_UP_CHAMPION`, `KNOCKOUT_MIN_UNIQUE_CONFEDERATIONS`.
- **Insane & Extreme (*Future Update* — `6` tipe *stub*):** `TRIVIA_FLAG_COLOR_QUALIFIES`, `TRIVIA_POPULATION_ORDER`, `TRIVIA_AREA_LARGEST_WINNER`, `TRIVIA_GDP_LOWEST_QUALIFIES`, `TRIVIA_CURRENCY_STRONGER_WINS`, `TRIVIA_SUBDIVISION_COUNT_QUALIFIES`.
