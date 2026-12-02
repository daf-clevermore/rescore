<p align="center">
  <img src="./public/og-image.jpg" alt="Rescore — Rewrite the score, reshape the script" width="100%" />
</p>

# Rescore

> **Rewrite the score, reshape the script.**

**Rescore** adalah game strategi & *logic puzzle* sepak bola berbasis web (100% *client-side*, tanpa *backend*). Setiap skenario dimulai dari **skor asli *real-life*** sebuah turnamen internasional. Tugasmu adalah memanipulasi skor fase grup hingga babak gugur untuk memenuhi seluruh objektif tanpa membuat **Reality Cost** melebihi *budget*.

---

## Fitur Utama

- **16 Skenario Internasional + Tutorial Interaktif (1 Menit):** Meliputi 6 tingkat kesulitan (*Beginner*, *Rookie*, *Skilled*, *Pro*, *Expert*, dan *Reality-Changer*) dari Kualifikasi Piala Dunia 2026 (6 tim, 30 laga), Piala Dunia 2022, Piala Dunia 2018, Euro 2024, AFC Asian Cup 2023, Copa America 2024, AFCON 2023, dan CONCACAF Gold Cup 2023.
- **Sistem Reality Cost Dinamis:** Skor asli *real-life* bernilai `0` Cost. Perubahan skor dihitung dari:
  - **Upset / Draw Cost** berdasarkan selisih peringkat FIFA (termasuk adu penalti babak gugur).
  - **Margin Tax** untuk skor ekstrem (> 3 gol) dan pengali margin *underdog*.
  - **History Shift Cost** berdasarkan deviasi gol dari skor asli ($\Delta\text{Gol} \times 3$).
- **5-Tier Constraint Engine (65 Tipe):** Mendukung *constraint* tingkat **Basic**, **Intermediate**, dan **Advanced** (plus *stub* **Insane** & **Extreme** untuk *update* mendatang) dengan konsistensi resep `(B, I, A)` di seluruh grup aktif.
- **Standar Tie-Breaker Resmi FIFA:** `Points → Goal Difference (GD) → Goals For (GF) → Head-to-Head (2 & 3+ tim) → FIFA Rank`.
- **Ekonomi Koin Progres, Auto-Resolve & Surrender:**
  - Raih **Rescore Coins** saat menuntaskan level atau meningkatkan bintang (`1★ → 2★ → 3★`).
  - Gunakan koin untuk **Auto-Resolve** (tombol reset skor terkunci setelah dipakai).
  - Tersedia tombol **Surrender** gratis untuk langsung melihat kunci jawaban tanpa hadiah koin maupun bintang progres.
- **Fitur Bagikan Hasil & Deep-Link (`?s=<scenarioId>`):** Bagikan kartu hasil anti-*spoiler* ala Wordle via *Web Share API* / *Clipboard* yang langsung mengarahkan teman ke skenario yang sama.
- **Bilingual (`EN` / `ID`) & Dual Theme (*Dark Pitch* & *Light Mode*):** Ditenagai palet khusus Rescore (`#101615` Dark Pitch, `#c5f65c` Electric Lime, `#ffc36b` Upset Amber, `#ff8e83` Danger Red) dengan penyimpanan progres otomatis di `localStorage`.

---

## Tingkat Kesulitan & Skenario

| Kesulitan | Format Turnamen | Jumlah Level |
| :--- | :--- | :---: |
| **Tutorial** | 1 Grup · 1 Laga Terbuka (Panduan 1 Menit) | `1` |
| **Beginner** | 1 Grup (`2–3 Basic`) | `4` |
| **Rookie** | 1–2 Grup (`Basic + Intermediate`) | `4` |
| **Skilled** | 2–4 Grup (`Multi Basic + Intermediate`) | `3` |
| **Pro** | Full Turnamen 8 Grup (`3–5 Aktif + Terkunci`) + Knockout | `2` |
| **Expert** | Full Turnamen 8 Grup (Semua Aktif) + Knockout | `2` |
| **Reality-Changer** | Full Turnamen 8 Grup (`1B+3I+2A` per Grup & KO, 54 Syarat) | `1` |

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling & Animasi:** Tailwind CSS v4 + Framer Motion + Lucide React + `flag-icons`
- **State & Audio:** Zustand + Immer + Howler.js
- **Testing & Linting:** Vitest + Oxlint

---

## Struktur Proyek

```text
src/
├── components/        # UI layar utama, standings, match cards, knockout, modals
├── config/            # Konfigurasi 6 difficulty pools & ekonomi koin
├── data/              # Katalog 61 negara, data PD 2018 & 2022, 16 skenario + tutorial
├── engine/            # Standings FIFA, Knockout, Reality Cost, Objective Engine, Resolver
├── i18n/              # Kamus EN/ID & generator label objektif dinamis
├── store/             # Zustand + Immer store + persistensi localStorage
├── types/             # Definisi tipe TypeScript (camelCase)
└── utils/             # Audio SFX manager
```

---

## Menjalankan Secara Lokal

```bash
# 1. Install dependensi
npm install

# 2. Jalankan server development
npm run dev
```

## Pengujian, Linting & Build Produksi

```bash
npm test        # Menjalankan 22 unit & integration tests (Vitest)
npm run lint    # Cek kualitas kode (Oxlint)
npm run build   # Type-check + bundle produksi ke folder dist/
npm run preview # Pratinjau hasil build produksi secara lokal
```

---

## Deploy

Proyek ini adalah **static SPA** tanpa *backend* maupun *environment variables*. Sudah dilengkapi [`vercel.json`](./vercel.json) untuk *deployment* instan di Vercel (atau Cloudflare Pages / Netlify):

- **Build Command:** `npm run build`
- **Output Directory:** `dist`

---

## Roadmap Pasca-MVP

- [ ] Autentikasi akun & sinkronisasi progres lintas perangkat
- [ ] Mode **Daily Rescore** + *Daily Login Streak*
- [ ] **Leaderboard** (*Lowest Reality Cost* & *Speedrun Timer Mode*)
- [ ] Aktivasi *constraint* tier **Insane** & **Extreme** (trivia populasi, luas wilayah, bendera, PDB, dll.)

---

## Dokumentasi Tambahan

- [Game Design Document (GDD)](./docs/GDD.md)
- [Katalog Lengkap Skenario & Constraint](./docs/SCENARIOS_AND_CONSTRAINTS.md)
